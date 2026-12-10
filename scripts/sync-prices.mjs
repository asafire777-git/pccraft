/**
 * PC-Craft 네이버 쇼핑 공식 Open API 기반 24시간 클라우드 매일 1회 시세·제품명 동기화 엔진 (v3)
 *
 * 특징:
 * 1. 네이버 개발자센터 공식 쇼핑 검색 Open API(openapi.naver.com/v1/search/shop.json) 사용
 *    - 일 25,000건 무료 / GitHub Actions 클라우드 IP에서 403 차단 없이 365일 안정 실행
 *    - 사용자 PC가 꺼져 있어도 매일 KST 07:00에 자동 갱신 및 Vercel 자동 배포
 * 2. 전 페이지 3대 데이터셋 자동 커버:
 *    - 조립 PC 부품 전체 (data/components.ts, 113종 + 듀얼채널 RAM x2 배수 자동 적용)
 *    - 메인 추천 완본체 4종 (data/presets.ts)
 *    - 노트북 & 브랜드 완본체 8종 (data/laptops.ts)
 * 3. 오매칭·중고·스팸 원천 차단 3중 필터:
 *    - 신품 일반상품(productType 1~3)만 허용 (중고·단종·예정 상품 제외)
 *    - 단품 검색 시 조립PC/완본체/중고/리퍼/렌탈/액세서리 키워드 자동 배제
 *    - 직전 검증 시세 대비 0.45배~2.0배 유효 구간(Sanity Guard) 적용
 *    - 네이버 공식 가격비교 카탈로그(productType=1) 우선 채택 및 깔끔한 공식 제품명만 반영
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const livePricesPath = path.join(rootDir, 'data', 'live-prices.json');
const componentsPath = path.join(rootDir, 'data', 'components.ts');
const affiliatePath = path.join(rootDir, 'lib', 'affiliate.ts');
const presetsPath = path.join(rootDir, 'data', 'presets.ts');
const laptopsPath = path.join(rootDir, 'data', 'laptops.ts');
const envLocalPath = path.join(rootDir, '.env.local');

// 로컬 실행 시 .env.local 자동 로드 (GitHub Actions에서는 Secrets 환경변수 사용)
function loadLocalEnv() {
  if (!fs.existsSync(envLocalPath)) return;
  const lines = fs.readFileSync(envLocalPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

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

function stripHtml(str) {
  return (str || '')
    .replace(/<\/?b>/gi, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function loadMultipliers() {
  const code = fs.readFileSync(affiliatePath, 'utf8');
  const multipliers = {};
  const multBlock = code.match(/export const DANAWA_PCODE_MULTIPLIERS[\s\S]*?=\s*\{([\s\S]*?)\};/);
  if (multBlock) {
    for (const m of multBlock[1].matchAll(/'([^']+)'\s*:\s*([0-9]+)/g)) {
      multipliers[m[1]] = parseInt(m[2], 10);
    }
  }
  return multipliers;
}

function loadComponents() {
  const code = fs.readFileSync(componentsPath, 'utf8');
  const items = [];
  const chunks = code.split(/\n\s*\{\s*\n\s*id:\s*'/);
  for (let i = 1; i < chunks.length; i++) {
    const c = chunks[i];
    const id = c.slice(0, c.indexOf("'"));
    const category = c.match(/category:\s*'([^']+)'/)?.[1] || '';
    const name = c.match(/name:\s*'([^']+)'/)?.[1] || '';
    const searchKeyword = c.match(/searchKeyword:\s*'([^']+)'/)?.[1] || name;
    const price = parseInt(c.match(/price:\s*([0-9]+)/)?.[1] || '0', 10);
    if (id && searchKeyword) {
      items.push({ id, category, name, query: searchKeyword, fallbackPrice: price });
    }
  }
  return items;
}

function loadPresets() {
  const code = fs.readFileSync(presetsPath, 'utf8');
  const items = [];
  const chunks = code.split(/\n\s*\{\s*\n\s*id:\s*'/);
  for (let i = 1; i < chunks.length; i++) {
    const c = chunks[i];
    const id = c.slice(0, c.indexOf("'"));
    const prebuiltBlock = c.match(/recommendedPrebuilt:\s*\{([\s\S]*?)\}/);
    if (!prebuiltBlock) continue;
    const title = prebuiltBlock[1].match(/title:\s*'([^']+)'/)?.[1] || '';
    const price = parseInt(prebuiltBlock[1].match(/price:\s*([0-9]+)/)?.[1] || '0', 10);
    if (id && title) {
      // 괄호 안 세부 옵션 제거 후 깔끔한 검색어 생성
      const query = title.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
      items.push({ id, name: title, query, fallbackPrice: price });
    }
  }
  return items;
}

function loadLaptops() {
  const code = fs.readFileSync(laptopsPath, 'utf8');
  const items = [];
  const chunks = code.split(/\n\s*\{\s*\n\s*id:\s*'/);
  for (let i = 1; i < chunks.length; i++) {
    const c = chunks[i];
    const id = c.slice(0, c.indexOf("'"));
    const title = c.match(/title:\s*'([^']+)'/)?.[1] || '';
    const searchKeyword = c.match(/searchKeyword:\s*'([^']+)'/)?.[1] || title;
    const price = parseInt(c.match(/effectivePrice:\s*([0-9]+)/)?.[1] || '0', 10);
    if (id && searchKeyword) {
      items.push({ id, name: title, query: searchKeyword, fallbackPrice: price });
    }
  }
  return items;
}

const GLOBAL_REJECT_REGEX = /중고|리퍼|반품|전시|렌탈|대여|공박스|박스만|매입|수리|파손|고장|단품케이블|전원선|어댑터|파우치|보호필름|가방|거치대|스티커/i;
const COMPONENT_REJECT_PC_REGEX = /조립PC|조립컴퓨터|완본체|게이밍PC|컴퓨터본체|데스크탑|데스크톱|노트북|랩탑/i;

function isCleanCatalogName(title) {
  if (!title || title.length < 6 || title.length > 95) return false;
  // 판매자 홍보성 스팸 문구가 포함된 제목은 제외
  if (/오늘출발|당일발송|무료배송|사은품|증정|특가|할인|최저가|정품보장|★|☆|■|●|\[.*\]/.test(title)) {
    return false;
  }
  return true;
}

async function queryNaverShopping(query, clientId, clientSecret, opts) {
  const { isSingleComponent = false, baselinePrice = 0, multiplier = 1 } = opts;
  try {
    const url = `https://openapi.naver.com/v1/search/shop.json?query=${encodeURIComponent(query)}&display=20&sort=sim`;
    const res = await fetch(url, {
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
        Accept: 'application/json',
      },
    });

    if (!res.ok) {
      return { ok: false, status: res.status };
    }

    const data = await res.json();
    const rawItems = Array.isArray(data?.items) ? data.items : [];
    if (rawItems.length === 0) return { ok: false, empty: true };

    const minAllowed = baselinePrice > 0 ? Math.max(5000, Math.floor(baselinePrice * 0.45)) : 5000;
    const maxAllowed = baselinePrice > 0 ? Math.ceil(baselinePrice * 2.0) : 20000000;

    const validCatalog = [];
    const validGeneral = [];

    for (const item of rawItems) {
      // productType: 1(가격비교 일반), 2(비매칭 일반), 3(가격비교 매칭 일반)만 허용 — 4~9(중고/단종/예정) 제외
      const pType = String(item.productType || '');
      if (!['1', '2', '3'].includes(pType)) continue;

      const cleanTitle = stripHtml(item.title);
      if (GLOBAL_REJECT_REGEX.test(cleanTitle)) continue;
      if (isSingleComponent && COMPONENT_REJECT_PC_REGEX.test(cleanTitle)) continue;

      const unitPrice = parseInt(item.lprice, 10);
      if (isNaN(unitPrice) || unitPrice < 5000) continue;

      const totalPrice = unitPrice * multiplier;
      if (totalPrice < minAllowed || totalPrice > maxAllowed) continue;

      const entry = {
        price: totalPrice,
        unitPrice,
        title: cleanTitle,
        productType: pType,
        mallName: item.mallName || '',
      };

      if (pType === '1') {
        validCatalog.push(entry);
      } else {
        validGeneral.push(entry);
      }
    }

    const pool = validCatalog.length > 0 ? validCatalog : validGeneral;
    if (pool.length === 0) return { ok: false, filteredOut: true };

    pool.sort((a, b) => a.price - b.price);
    const best = pool[0];

    return {
      ok: true,
      price: best.price,
      name: best.productType === '1' && isCleanCatalogName(best.title) ? best.title : null,
      productType: best.productType,
    };
  } catch (err) {
    return { ok: false, error: err?.message || 'network' };
  }
}

async function runSync() {
  loadLocalEnv();
  const clientId = process.env.NAVER_CLIENT_ID?.trim();
  const clientSecret = process.env.NAVER_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    console.warn('⚠️ NAVER_CLIENT_ID 또는 NAVER_CLIENT_SECRET 환경변수가 설정되지 않았습니다.');
    console.warn('💡 네이버 개발자센터(https://developers.naver.com)에서 무료 "검색(쇼핑)" API 키를 발급받아');
    console.warn('   GitHub 저장소 Settings > Secrets and variables > Actions 에 아래 2개를 등록해 주세요:');
    console.warn('   - NAVER_CLIENT_ID');
    console.warn('   - NAVER_CLIENT_SECRET');
    process.exit(process.env.SKIP_IF_NO_NAVER_KEY === '1' ? 0 : 1);
  }

  console.log('🔄 PC-Craft 네이버 쇼핑 공식 Open API 매일 1회 시세·제품명 동기화 엔진(v3) 시작...');
  const timestamp = getKSTTimestamp();

  if (!fs.existsSync(livePricesPath)) {
    console.error('❌ data/live-prices.json 파일을 찾을 수 없습니다.');
    process.exit(1);
  }

  const liveData = JSON.parse(fs.readFileSync(livePricesPath, 'utf8'));
  const currentPrices = liveData.prices || {};
  const currentPresets = liveData.presets || {};
  const currentLaptops = liveData.laptops || {};

  const multipliers = loadMultipliers();
  const components = loadComponents();
  const presets = loadPresets();
  const laptops = loadLaptops();

  let totalSuccess = 0;
  let totalFail = 0;
  let priceChangedCount = 0;
  let nameUpdatedCount = 0;

  // 1단계: 조립 PC 부품 전체 (113종)
  console.log(`\n📡 [1/3] 조립 PC 부품 네이버 쇼핑 API 동기화 대상: ${components.length}개`);
  for (const comp of components) {
    const prevEntry = currentPrices[comp.id] || { price: comp.fallbackPrice, name: comp.name };
    const baselinePrice = prevEntry.price || comp.fallbackPrice;
    const mult = multipliers[comp.id] || 1;

    const res = await queryNaverShopping(comp.query, clientId, clientSecret, {
      isSingleComponent: true,
      baselinePrice,
      multiplier: mult,
    });

    if (res.ok && res.price) {
      const prevPrice = prevEntry.price || res.price;
      const priceChange = res.price - prevPrice;
      const finalName = res.name
        ? mult > 1
          ? `${res.name} ×${mult} (듀얼채널)`
          : res.name
        : prevEntry.name;

      currentPrices[comp.id] = {
        ...prevEntry,
        price: res.price,
        prevPrice: priceChange !== 0 ? prevPrice : prevEntry.prevPrice ?? res.price,
        priceChange: priceChange !== 0 ? priceChange : 0,
        inStock: true,
        lastUpdated: timestamp,
        ...(finalName ? { name: finalName } : {}),
      };

      if (priceChange !== 0) {
        console.log(
          `  [부품 변동] ${comp.id}: ${prevPrice.toLocaleString()}원 -> ${res.price.toLocaleString()}원 (${priceChange > 0 ? '+' : ''}${priceChange.toLocaleString()}원)`
        );
        priceChangedCount++;
      }
      if (res.name && finalName !== prevEntry.name) nameUpdatedCount++;
      totalSuccess++;
    } else {
      totalFail++;
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  // 2단계: 메인 추천 완본체 4종
  console.log(`\n📡 [2/3] 메인 추천 완본체 네이버 쇼핑 API 동기화 대상: ${presets.length}개`);
  for (const preset of presets) {
    const prevEntry = currentPresets[preset.id] || { price: preset.fallbackPrice, name: preset.name };
    const baselinePrice = prevEntry.price || preset.fallbackPrice;

    const res = await queryNaverShopping(preset.query, clientId, clientSecret, {
      isSingleComponent: false,
      baselinePrice,
      multiplier: 1,
    });

    if (res.ok && res.price) {
      const prevPrice = prevEntry.price || res.price;
      const priceChange = res.price - prevPrice;

      currentPresets[preset.id] = {
        ...prevEntry,
        price: res.price,
        prevPrice: priceChange !== 0 ? prevPrice : prevEntry.prevPrice ?? res.price,
        priceChange: priceChange !== 0 ? priceChange : 0,
        lastUpdated: timestamp,
        ...(res.name ? { name: res.name } : prevEntry.name ? { name: prevEntry.name } : {}),
      };

      console.log(`  [완본체] ${preset.id}: ${res.price.toLocaleString()}원`);
      if (priceChange !== 0) priceChangedCount++;
      totalSuccess++;
    } else {
      totalFail++;
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  // 3단계: 노트북 & 브랜드 완본체 8종
  console.log(`\n📡 [3/3] 노트북·브랜드 완본체 네이버 쇼핑 API 동기화 대상: ${laptops.length}개`);
  for (const laptop of laptops) {
    const prevEntry = currentLaptops[laptop.id] || { price: laptop.fallbackPrice, name: laptop.name };
    const baselinePrice = prevEntry.price || laptop.fallbackPrice;

    const res = await queryNaverShopping(laptop.query, clientId, clientSecret, {
      isSingleComponent: false,
      baselinePrice,
      multiplier: 1,
    });

    if (res.ok && res.price) {
      const prevPrice = prevEntry.price || res.price;
      const priceChange = res.price - prevPrice;

      currentLaptops[laptop.id] = {
        ...prevEntry,
        price: res.price,
        prevPrice: priceChange !== 0 ? prevPrice : prevEntry.prevPrice ?? res.price,
        priceChange: priceChange !== 0 ? priceChange : 0,
        lastUpdated: timestamp,
        ...(res.name ? { name: res.name } : prevEntry.name ? { name: prevEntry.name } : {}),
      };

      console.log(`  [노트북/완본체] ${laptop.id}: ${res.price.toLocaleString()}원`);
      if (priceChange !== 0) priceChangedCount++;
      totalSuccess++;
    } else {
      totalFail++;
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  const totalTargets = components.length + presets.length + laptops.length;
  const ratio = totalTargets > 0 ? totalSuccess / totalTargets : 0;

  console.log('\n======================================================');
  console.log(`📊 네이버 쇼핑 API 동기화 요약 [${timestamp}]`);
  console.log(`   - 전체 성공/보류: ${totalSuccess}/${totalTargets} (${Math.round(ratio * 100)}%) | 보류: ${totalFail}건`);
  console.log(`   - 가격 변동: ${priceChangedCount}건 | 카탈로그 제품명 갱신: ${nameUpdatedCount}건`);
  console.log('======================================================');

  if (totalSuccess === 0 || ratio < 0.3) {
    console.error('❌ 네이버 쇼핑 API 조회 성공률이 너무 낮습니다. 키 설정 또는 응답 상태를 확인해 주세요.');
    process.exit(1);
  }

  liveData.source = 'naver-shopping-api';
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
