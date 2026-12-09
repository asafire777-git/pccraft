/**
 * PC-Craft 다나와 pcode 기반 매일 1회 제품명·최저가 정밀 동기화 엔진 (v2)
 *
 * 주요 기능:
 * 1. 단일 진실 원천(SSOT) 자동 로드:
 *    - lib/affiliate.ts (CUSTOM_DANAWA_PCODES & DANAWA_PCODE_MULTIPLIERS) -> 부품 1:1 연동
 *    - data/presets.ts (recommendedPrebuilt.danawaPcode) -> 메인 완본체 비교 1:1 연동
 *    - data/laptops.ts (danawaPcode) -> 노트북·브랜드 완본체 관 1:1 연동
 * 2. 다나와 버튼과 100% 동일한 상품 상세 페이지(prod.danawa.com/info/?pcode=...)에서
 *    공식 제품명(<title>)과 오픈마켓 최저가(1원 단위)를 그대로 추출
 * 3. 듀얼 채널 RAM(8GBx2, 16GBx2, 32GBx2)은 단품 최저가 x 수량 배수(2) 합산 + ' ×2 (듀얼채널)' 표기
 * 4. 해외 IP(GitHub Actions)에서 다나와 직접 조회가 차단될 경우, 서울 리전(icn1) Vercel API
 *    (https://pccraft.kr/api/danawa-quote?pcode=...)로 자동 폴백
 * 5. 매일 1회 실행 시 과반 이상 정상 조회되면 lastSyncedAt을 오늘 날짜(KST)로 갱신
 *    (전체 실패 시 침묵 성공 방지: exit code 1로 장애 즉시 감지)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const livePricesPath = path.join(rootDir, 'data', 'live-prices.json');
const affiliatePath = path.join(rootDir, 'lib', 'affiliate.ts');
const presetsPath = path.join(rootDir, 'data', 'presets.ts');
const laptopsPath = path.join(rootDir, 'data', 'laptops.ts');

const RELAY_BASE_URL = process.env.DANAWA_RELAY_URL || 'https://pccraft.kr/api/danawa-quote';

// 한국 표준시 (KST) 타임스탬프
function getKSTTimestamp() {
  const now = new Date();
  const kstOffset = 9 * 60; // UTC+9
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const kst = new Date(utc + kstOffset * 60000);

  const yyyy = kst.getFullYear();
  const mm = String(kst.getMonth() + 1).padStart(2, '0');
  const dd = String(kst.getDate()).padStart(2, '0');
  const hh = String(kst.getHours()).padStart(2, '0');
  const min = String(kst.getMinutes()).padStart(2, '0');

  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

function loadDanawaPcodeConfig() {
  const code = fs.readFileSync(affiliatePath, 'utf8');
  const pcodes = {};
  const multipliers = {};

  const pcodeBlock = code.match(/export const CUSTOM_DANAWA_PCODES[\s\S]*?=\s*\{([\s\S]*?)\};/);
  if (pcodeBlock) {
    for (const m of pcodeBlock[1].matchAll(/'([^']+)'\s*:\s*'([0-9]+)'/g)) {
      pcodes[m[1]] = m[2];
    }
  }

  const multBlock = code.match(/export const DANAWA_PCODE_MULTIPLIERS[\s\S]*?=\s*\{([\s\S]*?)\};/);
  if (multBlock) {
    for (const m of multBlock[1].matchAll(/'([^']+)'\s*:\s*([0-9]+)/g)) {
      multipliers[m[1]] = parseInt(m[2], 10);
    }
  }

  return { pcodes, multipliers };
}

function loadEntityPcodes(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const map = {};
  const chunks = code.split(/\n\s*\{\s*\n\s*id:\s*'/);
  for (let i = 1; i < chunks.length; i++) {
    const chunk = chunks[i];
    const id = chunk.slice(0, chunk.indexOf("'"));
    const pcodeMatch = chunk.match(/danawaPcode:\s*'([0-9]+)'/);
    if (id && pcodeMatch?.[1]) {
      map[id] = pcodeMatch[1];
    }
  }
  return map;
}

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  Referer: 'https://search.danawa.com/',
};

function parseDanawaHtml(html) {
  let name = null;
  const titleMatch = html.match(/<title>(.*?)<\/title>/s);
  if (titleMatch?.[1]) {
    const cleaned = titleMatch[1]
      .replace(/\s*:\s*다나와 가격비교\s*$/i, '')
      .replace(/^\[다나와\]\s*/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (cleaned && cleaned !== '다나와 가격비교' && cleaned.length >= 4) {
      name = cleaned;
    }
  }

  let price = null;
  const candidates = [
    html.match(/["\\]*lowestPrice["\\]*:\s*([0-9]+)/)?.[1],
    html.match(/["\\]*minPrice["\\]*:\s*([0-9]+)/)?.[1],
    html.match(/\\?"isLowest\\?":true[^}]*\\?"price\\?":\\?"([0-9,]+)\\?"/)?.[1]?.replace(/,/g, ''),
    html.match(/"lowPrice"\s*:\s*"?([0-9]+)"?/)?.[1],
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    const val = parseInt(raw, 10);
    if (!isNaN(val) && val >= 5000 && val <= 20000000) {
      price = val;
      break;
    }
  }

  return { name, price };
}

let preferRelay = false;
let directConsecutiveFailures = 0;

async function fetchDirectByPcode(pcode) {
  try {
    const url = `https://prod.danawa.com/info/?pcode=${pcode}`;
    const res = await fetch(url, { headers: FETCH_HEADERS, redirect: 'follow' });
    if (!res.ok) return { ok: false, status: res.status };
    const html = await res.text();
    const { name, price } = parseDanawaHtml(html);
    if (!price) return { ok: false, status: res.status, emptyPrice: true };
    return { ok: true, name, price, source: 'direct' };
  } catch (err) {
    return { ok: false, error: err?.message || 'network' };
  }
}

async function fetchViaSeoulRelay(pcode) {
  try {
    const url = `${RELAY_BASE_URL}?pcode=${encodeURIComponent(pcode)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'PC-Craft-Daily-Sync/2.0', Accept: 'application/json' },
    });
    if (!res.ok) return { ok: false, status: res.status };
    const data = await res.json();
    if (data?.ok && typeof data.price === 'number') {
      return { ok: true, name: data.name || null, price: data.price, source: 'seoul-relay' };
    }
    return { ok: false, status: res.status };
  } catch (err) {
    return { ok: false, error: err?.message || 'relay-error' };
  }
}

async function fetchDanawaQuote(pcode) {
  if (!preferRelay) {
    const direct = await fetchDirectByPcode(pcode);
    if (direct.ok) {
      directConsecutiveFailures = 0;
      return direct;
    }
    directConsecutiveFailures++;
    if (directConsecutiveFailures >= 3) {
      console.warn(
        `⚠️ 다나와 직접 조회 연속 실패(${directConsecutiveFailures}회, status=${direct.status || direct.error}) -> 서울 리전 릴레이(${RELAY_BASE_URL})로 자동 전환합니다.`
      );
      preferRelay = true;
    }
    const relay = await fetchViaSeoulRelay(pcode);
    if (relay.ok) return relay;
    return direct;
  }

  return await fetchViaSeoulRelay(pcode);
}

async function runSync() {
  console.log('🔄 PC-Craft 다나와 매일 1회 제품명·최저가 1:1 정밀 동기화 엔진(v2) 시작...');
  const timestamp = getKSTTimestamp();

  if (!fs.existsSync(livePricesPath)) {
    console.error('❌ data/live-prices.json 파일을 찾을 수 없습니다.');
    process.exit(1);
  }

  const liveData = JSON.parse(fs.readFileSync(livePricesPath, 'utf8'));
  const currentPrices = liveData.prices || {};
  const currentPresets = liveData.presets || {};
  const currentLaptops = liveData.laptops || {};

  const { pcodes: compPcodes, multipliers } = loadDanawaPcodeConfig();
  const presetPcodes = loadEntityPcodes(presetsPath);
  const laptopPcodes = loadEntityPcodes(laptopsPath);

  // 중복 pcode 1회 조회 캐시
  const pcodeCache = new Map();
  let totalUniqueFetched = 0;
  let totalSuccess = 0;
  let totalFail = 0;
  let priceChangedCount = 0;
  let nameChangedCount = 0;

  async function resolvePcode(pcode) {
    if (pcodeCache.has(pcode)) return pcodeCache.get(pcode);
    const result = await fetchDanawaQuote(pcode);
    pcodeCache.set(pcode, result);
    totalUniqueFetched++;
    await new Promise((resolve) => setTimeout(resolve, 350));
    return result;
  }

  // 1단계: 조립 PC 부품 (data/components.ts)
  const compIds = Object.keys(compPcodes);
  console.log(`\n📡 [1/3] 조립 PC 부품 다나와 1:1 동기화 대상: ${compIds.length}개`);
  for (const id of compIds) {
    const pcode = compPcodes[id];
    const mult = multipliers[id] || 1;
    const res = await resolvePcode(pcode);

    if (res?.ok && res.price) {
      const finalPrice = res.price * mult;
      const finalName = res.name
        ? mult > 1
          ? `${res.name} ×${mult} (듀얼채널)`
          : res.name
        : currentPrices[id]?.name;

      const prevEntry = currentPrices[id] || { price: finalPrice, prevPrice: finalPrice, priceChange: 0 };
      const prevPrice = prevEntry.price || finalPrice;
      const priceChange = finalPrice - prevPrice;
      const nameChanged = Boolean(finalName && finalName !== prevEntry.name);

      currentPrices[id] = {
        price: finalPrice,
        prevPrice: priceChange !== 0 ? prevPrice : prevEntry.prevPrice ?? finalPrice,
        priceChange: priceChange !== 0 ? priceChange : 0,
        inStock: true,
        lastUpdated: timestamp,
        pcode,
        ...(finalName ? { name: finalName } : {}),
      };

      if (priceChange !== 0) {
        console.log(
          `  [부품 가격변동] ${id} (${pcode}${mult > 1 ? ` x${mult}` : ''}): ${prevPrice.toLocaleString()}원 -> ${finalPrice.toLocaleString()}원 (${priceChange > 0 ? '+' : ''}${priceChange.toLocaleString()}원)`
        );
        priceChangedCount++;
      }
      if (nameChanged) nameChangedCount++;
      totalSuccess++;
    } else {
      console.warn(
        `  [부품 보류] ${id} (pcode=${pcode}): 조회 실패(${res?.status || res?.error || 'empty'}) -> 기존 시세 유지`
      );
      totalFail++;
    }
  }

  // 2단계: 메인 추천 완본체 프리셋 (data/presets.ts)
  const presetIds = Object.keys(presetPcodes);
  console.log(`\n📡 [2/3] 메인 추천 완본체 다나와 1:1 동기화 대상: ${presetIds.length}개`);
  for (const id of presetIds) {
    const pcode = presetPcodes[id];
    const res = await resolvePcode(pcode);

    if (res?.ok && res.price) {
      const prevEntry = currentPresets[id] || { price: res.price };
      const prevPrice = prevEntry.price || res.price;
      const priceChange = res.price - prevPrice;
      const nameChanged = Boolean(res.name && res.name !== prevEntry.name);

      currentPresets[id] = {
        price: res.price,
        prevPrice: priceChange !== 0 ? prevPrice : prevEntry.prevPrice ?? res.price,
        priceChange: priceChange !== 0 ? priceChange : 0,
        lastUpdated: timestamp,
        pcode,
        ...(res.name ? { name: res.name } : {}),
      };

      console.log(
        `  [완본체 동기화] ${id} (${pcode}): ${res.price.toLocaleString()}원 | ${res.name || '(제품명 유지)'}`
      );
      if (priceChange !== 0) priceChangedCount++;
      if (nameChanged) nameChangedCount++;
      totalSuccess++;
    } else {
      console.warn(`  [완본체 보류] ${id} (pcode=${pcode}): 조회 실패`);
      totalFail++;
    }
  }

  // 3단계: 노트북 & 브랜드 완본체 관 (data/laptops.ts)
  const laptopIds = Object.keys(laptopPcodes);
  console.log(`\n📡 [3/3] 노트북/브랜드 완본체 다나와 1:1 동기화 대상: ${laptopIds.length}개`);
  for (const id of laptopIds) {
    const pcode = laptopPcodes[id];
    const res = await resolvePcode(pcode);

    if (res?.ok && res.price) {
      const prevEntry = currentLaptops[id] || { price: res.price };
      const prevPrice = prevEntry.price || res.price;
      const priceChange = res.price - prevPrice;
      const nameChanged = Boolean(res.name && res.name !== prevEntry.name);

      currentLaptops[id] = {
        price: res.price,
        prevPrice: priceChange !== 0 ? prevPrice : prevEntry.prevPrice ?? res.price,
        priceChange: priceChange !== 0 ? priceChange : 0,
        lastUpdated: timestamp,
        pcode,
        ...(res.name ? { name: res.name } : {}),
      };

      console.log(
        `  [노트북/완본체] ${id} (${pcode}): ${res.price.toLocaleString()}원 | ${res.name || '(제품명 유지)'}`
      );
      if (priceChange !== 0) priceChangedCount++;
      if (nameChanged) nameChangedCount++;
      totalSuccess++;
    } else {
      console.warn(`  [노트북/완본체 보류] ${id} (pcode=${pcode}): 조회 실패`);
      totalFail++;
    }
  }

  const totalTargets = compIds.length + presetIds.length + laptopIds.length;
  const successRatio = totalTargets > 0 ? totalSuccess / totalTargets : 0;

  console.log('\n======================================================');
  console.log(`📊 동기화 요약 [${timestamp}]`);
  console.log(`   - 고유 pcode 조회: ${totalUniqueFetched}건 (방식: ${preferRelay ? '서울 릴레이 폴백' : '다나와 직접 조회'})`);
  console.log(`   - 전체 성공/보류: ${totalSuccess}/${totalTargets} (${Math.round(successRatio * 100)}%) | 보류: ${totalFail}건`);
  console.log(`   - 가격 변동: ${priceChangedCount}건 | 제품명 동기화: ${nameChangedCount}건`);
  console.log('======================================================');

  if (totalSuccess === 0 || successRatio < 0.5) {
    console.error('❌ 다나와 시세 조회 성공률이 50% 미만입니다. 침묵 성공을 방지하기 위해 오류로 종료합니다.');
    process.exit(1);
  }

  liveData.lastSyncedAt = timestamp;
  liveData.totalItems = Object.keys(currentPrices).length;
  liveData.prices = currentPrices;
  liveData.presets = currentPresets;
  liveData.laptops = currentLaptops;

  fs.writeFileSync(livePricesPath, JSON.stringify(liveData, null, 2) + '\n', 'utf8');
  console.log(`\n✅ [${timestamp}] data/live-prices.json 저장 완료!`);
}

runSync().catch((err) => {
  console.error('❌ 동기화 엔진 에러:', err);
  process.exit(1);
});
