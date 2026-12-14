/**
 * PC-Craft 다나와 pcode 기반 매일 1회 제품명·최저가 1:1 정밀 동기화 엔진 (v2)
 *
 * - 백엔드 수집 전용(화면에는 다나와 이동 버튼 미노출 → 수익 누수 0%)
 * - 단일 진실 원천(SSOT) 자동 로드:
 *   1) lib/affiliate.ts (CUSTOM_DANAWA_PCODES & DANAWA_PCODE_MULTIPLIERS) -> 부품 93종 1:1 연동
 *   2) data/presets.ts (recommendedPrebuilt.danawaPcode) -> 메인 완본체 4종 1:1 연동
 *   3) data/laptops.ts (danawaPcode) -> 노트북·브랜드 완본체 8종 1:1 연동
 * - 공식 제품명(<title>)과 오픈마켓 최저가(1원 단위)를 그대로 추출
 * - 듀얼 채널 RAM(8GBx2, 16GBx2, 32GBx2)은 단품 최저가 x 2 합산 + ' ×2 (듀얼채널)' 표기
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

function getKSTTimestamp() {
  const now = new Date();
  const kstOffset = 9 * 60;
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
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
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

async function fetchDanawaQuote(pcode) {
  try {
    const url = `https://prod.danawa.com/info/?pcode=${pcode}`;
    const res = await fetch(url, { headers: FETCH_HEADERS, redirect: 'follow' });
    if (!res.ok) return { ok: false, status: res.status };
    const html = await res.text();
    const { name, price } = parseDanawaHtml(html);
    if (!price) return { ok: false, status: res.status, emptyPrice: true };
    return { ok: true, name, price };
  } catch (err) {
    return { ok: false, error: err?.message || 'network' };
  }
}

async function runSync() {
  console.log('🔄 PC-Craft 일일 1회 국내 최저가·제품명 1:1 정밀 동기화 엔진 시작...');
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

  // 시작 전 1건 사전 점검 (클라우드/데이터센터 IP 403 차단 여부 빠른 감지)
  const probePcode = compPcodes['cpu-amd-7500f'] || Object.values(compPcodes)[0];
  const probe = await fetchDanawaQuote(probePcode);
  if (!probe.ok && probe.status === 403) {
    console.warn('⚠️ 클라우드 IP 403 감지 -> 기존 시세를 안전하게 유지하고 종료합니다.');
    process.exit(process.env.ALLOW_CLOUD_403 === '1' ? 0 : 2);
  }

  const pcodeCache = new Map();
  pcodeCache.set(probePcode, probe);
  let totalUniqueFetched = 1;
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

  // 1단계: 조립 PC 부품 (93종)
  const compIds = Object.keys(compPcodes);
  console.log(`\n📡 [1/3] 조립 PC 부품 1:1 동기화 대상: ${compIds.length}개`);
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

      // 단종 가격 왜곡 경고 (1일 +40% 이상 급등 시 로그 경고)
      if (prevPrice > 0 && finalPrice >= prevPrice * 1.4) {
        console.warn(
          `  ⚠️ [가격 급등/단종 의심] ${id} (${pcode}): ${prevPrice.toLocaleString()}원 -> ${finalPrice.toLocaleString()}원 (+${Math.round(((finalPrice - prevPrice) / prevPrice) * 100)}%)`
        );
      }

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
          `  [부품 변동] ${id} (${pcode}${mult > 1 ? ` x${mult}` : ''}): ${prevPrice.toLocaleString()}원 -> ${finalPrice.toLocaleString()}원 (${priceChange > 0 ? '+' : ''}${priceChange.toLocaleString()}원)`
        );
        priceChangedCount++;
      }
      if (nameChanged) nameChangedCount++;
      totalSuccess++;
    } else {
      console.warn(`  [부품 보류] ${id} (pcode=${pcode}): 조회 실패 -> 기존 시세 유지`);
      totalFail++;
    }
  }

  // 2단계: 메인 추천 완본체 프리셋 (4종)
  const presetIds = Object.keys(presetPcodes);
  console.log(`\n📡 [2/3] 메인 추천 완본체 1:1 동기화 대상: ${presetIds.length}개`);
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

      console.log(`  [완본체] ${id} (${pcode}): ${res.price.toLocaleString()}원`);
      if (priceChange !== 0) priceChangedCount++;
      if (nameChanged) nameChangedCount++;
      totalSuccess++;
    } else {
      totalFail++;
    }
  }

  // 3단계: 노트북 & 브랜드 완본체 (8종)
  const laptopIds = Object.keys(laptopPcodes);
  console.log(`\n📡 [3/3] 노트북/브랜드 완본체 1:1 동기화 대상: ${laptopIds.length}개`);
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

      console.log(`  [노트북/완본체] ${id} (${pcode}): ${res.price.toLocaleString()}원`);
      if (priceChange !== 0) priceChangedCount++;
      if (nameChanged) nameChangedCount++;
      totalSuccess++;
    } else {
      totalFail++;
    }
  }

  const totalTargets = compIds.length + presetIds.length + laptopIds.length;
  const successRatio = totalTargets > 0 ? totalSuccess / totalTargets : 0;

  console.log('\n======================================================');
  console.log(`📊 동기화 요약 [${timestamp}]`);
  console.log(`   - 고유 항목 조회: ${totalUniqueFetched}건`);
  console.log(`   - 전체 성공/보류: ${totalSuccess}/${totalTargets} (${Math.round(successRatio * 100)}%) | 보류: ${totalFail}건`);
  console.log(`   - 가격 변동: ${priceChangedCount}건 | 제품명 동기화: ${nameChangedCount}건`);
  console.log('======================================================');

  if (totalSuccess === 0 || successRatio < 0.5) {
    console.error('❌ 시세 조회 성공률이 50% 미만입니다.');
    process.exit(1);
  }

  // 활성 카탈로그(SSOT)에 없는 구형/퇴출 부품 키 정리
  const activeCompSet = new Set(compIds);
  for (const existingKey of Object.keys(currentPrices)) {
    if (!activeCompSet.has(existingKey)) delete currentPrices[existingKey];
  }
  const activePresetSet = new Set(presetIds);
  for (const existingKey of Object.keys(currentPresets)) {
    if (!activePresetSet.has(existingKey)) delete currentPresets[existingKey];
  }

  liveData.source = 'openmarket-pcode-sync';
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
