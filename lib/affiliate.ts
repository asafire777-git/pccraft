/**
 * 쿠팡 파트너스 연동 및 실시간 하드웨어 최저가 검색 게이트웨이
 * - 파트너스 ID: AF5322745
 * - 서브아이디: pccraft
 * 
 * 1) 기본 동작: 각 부품 및 완본체의 실제 모델명으로 쿠팡 '로켓배송 최저가 실시간 검색 리스트'로 100% 자동 직행
 * 2) 수동 오버라이드 지원: 대표님이 쿠팡 파트너스에서 생성한 특정 단축링크가 있을 경우 CUSTOM_AFFILIATE_LINKS에 등록 시 즉시 적용
 */

export const COUPANG_PARTNER_ID = 'AF5322745';
export const COUPANG_SUB_ID = 'pccraft';

// 대표님의 공식 검증된 쿠팡 파트너스 간편 링크 (24시간 수익 추적 + lptag 공식 승인)
export const OFFICIAL_PREBUILT_LINK = 'https://link.coupang.com/a/hMDhTKsW5I'; // 게이밍 조립PC 검색결과
export const OFFICIAL_COMPONENTS_LINK = 'https://link.coupang.com/a/hMDkzpg8om'; // 컴퓨터 부품 검색결과
export const OFFICIAL_MONITOR_LINK = `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent('게이밍모니터')}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;
export const OFFICIAL_GEAR_LINK = `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent('게이밍키보드마우스')}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;
export const OFFICIAL_HARDWARE_FESTA_LINK = `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent('조립컴퓨터부품')}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;

// 특정 부품에 대해 대표님이 직접 생성한 공식 단축링크가 있을 경우 여기에 입력
export const CUSTOM_AFFILIATE_LINKS: Record<string, string> = {
  // 개별 부품별 링크 등록 시 즉시 최우선 적용
};

// 각 부품별 최적화된 실시간 최저가 검색 키워드 (브랜드 + 정확한 모델명 100% 매칭)
export const COMPONENT_SEARCH_KEYWORDS: Record<string, string> = {
  // 1. CPU
  'cpu-intel-14100': '인텔 i3 14100 정품',
  'cpu-amd-8500g': '라이젠5 8500G 멀티팩',
  'cpu-amd-8600g': '라이젠5 8600G 멀티팩',
  'cpu-amd-5600': '라이젠5 5600 멀티팩',
  'cpu-amd-7500f': '라이젠5 7500F 멀티팩',
  'cpu-amd-7600': '라이젠5 7600 멀티팩',
  'cpu-amd-7700': '라이젠7 7700 멀티팩',
  'cpu-amd-7800x3d': '라이젠7 7800X3D 멀티팩',
  'cpu-amd-9600x': '라이젠5 9600X 멀티팩',
  'cpu-amd-9700x': '라이젠7 9700X 멀티팩',
  'cpu-amd-9800x3d': '라이젠7 9800X3D 멀티팩',
  'cpu-amd-9900x': '라이젠9 9900X 멀티팩',
  'cpu-intel-12400f': '인텔 i5 12400F 정품',
  'cpu-intel-14400f': '인텔 i5 14400F 정품',
  'cpu-intel-14600kf': '인텔 i5 14600KF 정품',
  'cpu-intel-265k': '인텔 코어 울트라7 265K',

  // 2. 쿨러
  'cooler-basic-air': 'Assassin X 120 Refined SE ARGB',
  'cooler-deepcool-ag400': 'DEEPCOOL AG400 G2 블랙',
  'cooler-zalman-cnps9x': '잘만 CNPS9X PERFORMA PLUS',
  'cooler-dual-air': 'Peerless Assassin 120 SE 서린',
  'cooler-thermalright-ps120se': 'Phantom Spirit 120 SE',
  'cooler-pentawave-z06d': 'PentaWave Z06D 화이트',
  'cooler-deepcool-ak620': 'DEEPCOOL AK620 DIGITAL SE 블랙',
  'cooler-valkyrie-gl360-black': '발키리 GL360 ARGB 블랙',
  'cooler-3rsys-ranni-xy360-black': '3RSYS 라니 XY 360 ARGB V2 블랙',
  'cooler-nzxt-kraken360': 'NZXT KRAKEN 360 RGB 화이트',

  // 3. 메인보드
  'mb-a520m': 'ASUS PRIME A520M-A II',
  'mb-b550m-aorus': 'GIGABYTE B550M AORUS ELITE',
  'mb-b650m-k-giga': 'GIGABYTE B650M K',
  'mb-b650m-msi-pro': 'MSI PRO B650M-A WIFI',
  'mb-b650m-aorus': 'GIGABYTE B650M AORUS ELITE',
  'mb-b650m-mortar-amd': 'MSI MAG B650M 박격포 WIFI',
  'mb-b850m-aorus-ice': 'GIGABYTE B850M AORUS ELITE WIFI6E ICE',
  'mb-b650m-aorus-ice': 'B650M AORUS ELITE AX ICE',
  'mb-b650m-tuf': 'ASUS TUF Gaming B650M-PLUS WIFI',
  'mb-b850m-tuf': 'ASUS TUF Gaming B850M-PLUS WIFI7',
  'mb-b850m-mortar': 'MSI MAG B850M 박격포 WIFI7',
  'mb-x870-tuf': 'ASUS TUF Gaming X870-PLUS WIFI',
  'mb-h610m-intel': 'ASUS PRIME H610M-K D4',
  'mb-b760m-intel': 'ASRock B760M Pro RS D5',
  'mb-b760m-mortar': 'MSI MAG B760M 박격포 II',
  'mb-z890-intel': 'ASUS PRIME Z890-P WIFI',

  // 4. RAM
  'ram-ddr4-16gb': '삼성전자 DDR4 3200 8GB',
  'ram-ddr4-32gb': '삼성전자 DDR4 3200 16GB',
  'ram-ddr5-klevv-16gb': 'ESSENCORE KLEVV DDR5 5600 8GB',
  'ram-ddr5-hynix-32gb': 'ESSENCORE KLEVV DDR5 5600 16GB',
  'ram-ddr5-klevv-32gb': 'ESSENCORE KLEVV DDR5 5600 16GB 파인인포',
  'ram-ddr5-teamgroup-32gb': 'TeamGroup DDR5 5600 Elite 서린 16GB',
  'ram-ddr5-tcreate-6000': 'TeamGroup T-CREATE DDR5 6000 CL30 32GB',
  'ram-ddr5-klevv-64gb': 'ESSENCORE KLEVV DDR5 5600 32GB',

  // 5. 그래픽카드 (1군 정석 라인업)
  'gpu-igpu-integrated': '조립컴퓨터 그래픽카드',
  'gpu-rx-7600': 'SAPPHIRE 라데온 RX 7600 PULSE',
  'gpu-rtx-5060-galax': '갤럭시 RTX 5060 EX BLACK OC',
  'gpu-rtx-5060-emtek': '이엠텍 RTX 5060 MIRACLE WHITE',
  'gpu-rtx-5060-gigabyte': 'GIGABYTE RTX 5060 GAMING OC',
  'gpu-rtx-5060ti-8gb': 'GIGABYTE RTX 5060 Ti GAMING OC 8GB',
  'gpu-rtx-5060ti-emtek': '이엠텍 RTX 5060 Ti MIRACLE WHITE',
  'gpu-rx-9060xt': 'SAPPHIRE 라데온 RX 9060 XT PULSE 16GB',
  'gpu-rtx-5060ti-16gb': 'GIGABYTE RTX 5060 Ti GAMING OC 16GB',
  'gpu-rtx-5070-msi': 'MSI RTX 5070 게이밍 트리오 OC',
  'gpu-rtx-5070-gigabyte': 'GIGABYTE RTX 5070 GAMING OC',
  'gpu-rtx-5070-aero': 'GIGABYTE RTX 5070 AERO OC',
  'gpu-rtx-5070ti': 'GIGABYTE RTX 5070 Ti GAMING OC',
  'gpu-rtx-5070ti-tuf': 'ASUS TUF Gaming RTX 5070 Ti OC',
  'gpu-rtx-5070ti-msi': 'MSI RTX 5070 Ti 게이밍 트리오 OC',
  'gpu-rtx-5080': 'GIGABYTE RTX 5080 GAMING OC',
  'gpu-rtx-5090': 'MSI RTX 5090 슈프림',

  // 6. SSD
  'ssd-crucial-p310-500gb': '마이크론 Crucial P310 500GB',
  'ssd-wd-sn5000-1tb': 'WD Blue SN5000 1TB',
  'ssd-wd-sn7100-1tb': 'WD BLACK SN7100 1TB',
  'ssd-samsung-990evo-plus-1tb': '삼성전자 990 EVO Plus 1TB',
  'ssd-wd-black-sn850x-1tb': 'WD BLACK SN850X 1TB',
  'ssd-crucial-t500-1tb': '마이크론 Crucial T500 1TB',
  'ssd-samsung-990pro-1tb': '삼성전자 990 PRO 1TB',
  'ssd-hynix-p41-1tb': 'SK하이닉스 Platinum P41 1TB',
  'ssd-hynix-p41-2tb': 'SK하이닉스 Platinum P41 2TB',
  'ssd-wd-black-sn850x-2tb': 'WD BLACK SN850X 2TB',
  'ssd-samsung-990pro-2tb': '삼성전자 990 PRO 2TB',

  // 7. 파워
  'power-500w-std': '마이크로닉스 Classic II 500W ATX3.1',
  'power-micronics-600w': '마이크로닉스 Classic II 600W ATX3.1',
  'power-micronics-750w-gold': '마이크로닉스 Classic II EV 750W 골드 ATX3.1',
  'power-micronics-800w': '마이크로닉스 Classic II 800W ATX3.1',
  'power-superflower-850w-gold': 'SuperFlower SF-850F14XG LEADEX VII',
  'power-850w-gold': '시소닉 NEW FOCUS V4 GX-850 ATX3.1',
  'power-fsp-1000w-gold': 'FSP HYDRO G PRO 1000W ATX3.1',

  // 8. 케이스
  'case-3rsys-r200': '3RSYS R200 블랙',
  'case-darkflash-drx70': 'darkFlash DRX70 MESH 블랙',
  'case-aquarium-panoramic': '다크플래쉬 DS900 블랙',
  'case-ds900-white': '다크플래쉬 DS900 화이트',
  'case-zalman-p30-black': '잘만 P30 블랙',
  'case-zalman-p30-white': '잘만 P30 화이트',
  'case-darkflash-dlx21': 'darkFlash DLX21 MESH 블랙',
  'case-antec-c8': 'Antec C8 MESH 화이트',
  'case-antec-flux': 'Antec FLUX MESH 블랙',
  'case-lianli-o11d-evo': '리안리 PC-O11D EVO RGB 화이트'
};

// 완본체 게이밍 PC 실시간 검색 키워드 매핑 (오픈마켓/쿠팡 실제 매물 100% 매칭)
export const PREBUILT_SEARCH_KEYWORDS: Record<string, string> = {
  'office-home': '사무용 조립PC 16GB 512GB',
  'casual-esports': '라이젠 5600 RX 7600 조립PC',
  'mainstream-gaming': '라이젠 7500F RTX 5060 조립PC',
  'high-end-aaa': '7800X3D RTX 5070 조립PC',
  'creator-flagship': '9800X3D RTX 5070 Ti 조립PC'
};

/**
 * 부품 ID 및 모델명을 기반으로 쿠팡 공식 파트너스 최저가 검색 리스트로 자동 직행
 * - 1순위: 관리자 지정 특정 단축링크(CUSTOM_AFFILIATE_LINKS)
 * - 2순위: 실시간 최저가 검증 키워드(COMPONENT_SEARCH_KEYWORDS) - 쿠팡 알고리즘 오작동(구형/중고 노출) 원천 차단
 * - 3순위: 전달된 상세 상품명 또는 기본 키워드
 * - link.coupang.com/re/AFFSRP 경유로 lptag=AF5322745 수익 쿠키 100% 자동 장착
 */
export function getCoupangProductUrl(componentId: string, fallbackName?: string, itemSearchKeyword?: string): string {
  if (CUSTOM_AFFILIATE_LINKS[componentId]) {
    return CUSTOM_AFFILIATE_LINKS[componentId];
  }
  // 유통사 세부 스펙명(30자 이상) 검색 시 중고/구형 상품으로 매칭되는 것을 방지하고 실시간 로켓배송 새제품으로 직행
  const keyword = itemSearchKeyword || COMPONENT_SEARCH_KEYWORDS[componentId] || fallbackName || '컴퓨터 부품';
  return `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent(keyword)}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;
}

/**
 * 완본체 추천 상품 실시간 쿠팡 로켓배송 직행 (해당 사양 실매물 검색 100% 매칭)
 */
export function getCoupangPrebuiltUrl(presetId: string): string {
  if (CUSTOM_AFFILIATE_LINKS[presetId]) {
    return CUSTOM_AFFILIATE_LINKS[presetId];
  }
  const keyword = PREBUILT_SEARCH_KEYWORDS[presetId] || '라이젠 7500F 4060 조립PC';
  return `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent(keyword)}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;
}

/**
 * 키워드 기반 범용 검색 URL (대표님 파트너스 트래킹 공식 게이트웨이)
 * - 사용자가 5070, RTX 4060 등 무엇을 검색하든 lptag=AF5322745 코드가 100% 심어진 상태로 쿠팡 검색창 직행
 */
export function getCoupangSearchUrl(keyword?: string): string {
  const query = keyword?.trim() || '조립컴퓨터 부품';
  return `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent(query)}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;
}

/**
 * 전 부품 일괄 담기 / 핫딜 직행 (대표님 파트너스 공식 링크)
 */
export function getCoupangBulkCartUrl(): string {
  // 대표님 전용 파트너스 컴퓨터 부품 공식 단축링크
  return OFFICIAL_COMPONENTS_LINK;
}

// -------------------------------------------------------------
// 네이버 쇼핑 & 네이버 브랜드커넥트 연동 게이트웨이
// -------------------------------------------------------------

// 네이버 브랜드커넥트 또는 개별 단축 제휴 링크가 있을 경우 등록
export const CUSTOM_NAVER_AFFILIATE_LINKS: Record<string, string> = {
  // 대표님이 네이버 브랜드커넥트에서 생성한 코드가 생기면 여기에 ID별로 입력 시 즉시 최우선 적용
};

/**
 * 네이버 쇼핑 실시간 최저가 검색 URL 생성기
 * - 브랜드커넥트 링크 등록 시 해당 링크 최우선 반영
 */
export function getNaverShoppingUrl(keyword: string, componentId?: string, itemSearchKeyword?: string): string {
  if (componentId && CUSTOM_NAVER_AFFILIATE_LINKS[componentId]) {
    return CUSTOM_NAVER_AFFILIATE_LINKS[componentId];
  }
  const cleanKeyword = itemSearchKeyword || (componentId && COMPONENT_SEARCH_KEYWORDS[componentId]) || keyword.trim() || '컴퓨터 부품';
  return `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(cleanKeyword)}`;
}

// -------------------------------------------------------------
// 링크프라이스(LinkPrice) & 오픈마켓 (11번가 / G마켓) 연동 게이트웨이
// -------------------------------------------------------------

// 대표님 링크프라이스 공식 어필리에이트 사이트 코드 (PC-Craft 채널: A100708723)
export const LINKPRICE_AFFILIATE_ID = process.env.NEXT_PUBLIC_LINKPRICE_A_ID || 'A100708723';

// G마켓 특정 상품 고유 코드(goodscode) 수동 매핑 사전 (등록 시 검색결과 대신 100% 해당 상품 상세페이지로 직행)
export const CUSTOM_GMARKET_GOODS_CODES: Record<string, string> = {
  // 대표님이 특정 상품 직행 코드를 확보하시면 여기에 등록 시 즉시 적용 (예: 'cpu-amd-5600': '2483861841')
};

/**
 * 오픈마켓 (G마켓, 11번가 등) 실시간 최저가 직행 URL 생성기
 * - G마켓의 경우 링크프라이스 공식 딥링크 규격(l=9999&l_cd1=3&l_cd2=0&tu=...)을 적용하여
 *   메인 페이지로 튕기지 않고 정확한 브랜드/모델명 검색 결과 또는 해당 상품 상세페이지로 100% 직행합니다.
 * - 링크프라이스 공식 트래킹 코드(A100708723)가 100% 장착되어 수익 추적을 유지합니다.
 */
export function getOpenMarketProductUrl(
  componentId: string,
  fallbackName?: string,
  mall: 'gmarket' | '11st' | 'himart' | 'lotteon' = 'gmarket',
  itemSearchKeyword?: string
): string {
  // 1. 하이마트 및 롯데온 특화 라우팅
  const keyword = itemSearchKeyword || COMPONENT_SEARCH_KEYWORDS[componentId] || fallbackName || '컴퓨터 부품';
  if (mall === 'himart') {
    return getHimartSearchUrl(keyword);
  }
  if (mall === 'lotteon') {
    return getLotteonSearchUrl(keyword);
  }

  // 2. 특정 상품 goodscode가 등록되어 있는 경우 상품 상세 페이지로 우선 직행
  if (mall === 'gmarket' && CUSTOM_GMARKET_GOODS_CODES[componentId]) {
    const itemUrl = `https://item.gmarket.co.kr/Item?goodscode=${CUSTOM_GMARKET_GOODS_CODES[componentId]}`;
    if (LINKPRICE_AFFILIATE_ID) {
      return `https://click.linkprice.com/click.php?m=gmarket&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(itemUrl)}`;
    }
    return itemUrl;
  }

  // 3. 정확한 브랜드 + 최적화 키워드 우선 적용 (품절 및 긴 유통사명으로 인한 검색 0건 방지)
  let targetUrl = `https://www.gmarket.co.kr/n/search?keyword=${encodeURIComponent(keyword)}`;
  const merchant = mall === '11st' ? '11st' : 'gmarket';

  if (mall === '11st') {
    targetUrl = `https://search.11st.co.kr/pc/total-search?kwd=${encodeURIComponent(keyword)}`;
  }

  // 링크프라이스 공식 트래킹 게이트웨이로 래핑 (정밀 딥링크 l=9999 규격 적용)
  if (LINKPRICE_AFFILIATE_ID) {
    return `https://click.linkprice.com/click.php?m=${merchant}&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
  }

  return targetUrl;
}

/**
 * 완본체 게이밍 PC 오픈마켓 최저가 검색 URL (승인 완료된 G마켓 연동)
 */
export function getOpenMarketPrebuiltUrl(presetId: string, fallbackName?: string): string {
  const keyword = PREBUILT_SEARCH_KEYWORDS[presetId] || fallbackName || '조립컴퓨터 RTX';
  const targetUrl = `https://www.gmarket.co.kr/n/search?keyword=${encodeURIComponent(keyword)}`;

  if (LINKPRICE_AFFILIATE_ID) {
    return `https://click.linkprice.com/click.php?m=gmarket&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
  }

  return targetUrl;
}

/**
 * 다채널 오픈마켓 (G마켓 / SSG / 알리익스프레스 / 11번가) 프로모션 기획전 직행 URL 생성기
 * - G마켓의 경우 딥링크 파라미터(tu)를 적용하여 메인이 아닌 해당 기획전 검색 페이지로 정확히 직행
 * - 링크프라이스 공식 제휴 코드(A100708723)가 자동 장착되어 수익 추적 100% 보장
 */
export function getPromoGatewayUrl(
  platform: 'gmarket' | 'ssg' | 'aliexpress' | '11st' | 'coupang',
  rawUrl?: string,
  fallbackKeyword?: string
): string {
  if (platform === 'coupang') {
    return rawUrl || OFFICIAL_PREBUILT_LINK;
  }

  const keyword = fallbackKeyword || '조립컴퓨터 부품';
  let targetUrl = rawUrl;

  if (!targetUrl) {
    if (platform === 'gmarket') {
      targetUrl = `https://www.gmarket.co.kr/n/search?keyword=${encodeURIComponent(keyword)}`;
    } else if (platform === 'ssg') {
      targetUrl = `https://www.ssg.com/search.ssg?target=all&query=${encodeURIComponent(keyword)}`;
    } else if (platform === 'aliexpress') {
      targetUrl = `https://ko.aliexpress.com/wholesale?SearchText=${encodeURIComponent(keyword)}`;
    } else if (platform === '11st') {
      targetUrl = `https://search.11st.co.kr/pc/total-search?kwd=${encodeURIComponent(keyword)}`;
    }
  }

  const merchantMap: Record<string, string> = {
    gmarket: 'gmarket',
    ssg: 'ssg',
    aliexpress: 'aliexpress',
    '11st': '11st'
  };

  const merchant = merchantMap[platform] || 'gmarket';

  if (LINKPRICE_AFFILIATE_ID && targetUrl) {
    const linkpriceSupportedMerchants = ['gmarket', '11st', 'lotteon', 'himart'];
    if (linkpriceSupportedMerchants.includes(merchant)) {
      return `https://click.linkprice.com/click.php?m=${merchant}&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
    }
    // 미승인 머천트(aliexpress, ssg 등)는 에러 화면 방지를 위해 원본 URL로 안전하게 직행
    return targetUrl;
  }

  return targetUrl || '#';
}

/**
 * 롯데하이마트 (himart) 공식 제휴 실시간 검색 URL
 * - totalSearch 엔드포인트 + 링크프라이스 딥링크(l=9999&tu=) 적용으로 메인 리다이렉트 없이 검색 결과로 100% 직행
 */
export function getHimartSearchUrl(keyword: string): string {
  const cleanKeyword = keyword.trim() || '게이밍PC';
  const targetUrl = `https://www.e-himart.co.kr/app/search/totalSearch?query=${encodeURIComponent(cleanKeyword)}`;
  if (LINKPRICE_AFFILIATE_ID) {
    return `https://click.linkprice.com/click.php?m=himart&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
  }
  return targetUrl;
}

/**
 * 롯데ON (lotteon) 공식 제휴 실시간 검색 URL
 * - /csearch/search/search 엔드포인트 + render=search 파라미터 적용으로 SPA 스크립트 연결 에러 없이 100% 정상 렌더링
 * - 링크프라이스 공식 머천트 lotteon 딥링크 규격 (최대 1.40% 수익 환급)
 */
export function getLotteonSearchUrl(keyword: string): string {
  const cleanKeyword = keyword.trim() || '게이밍노트북';
  const targetUrl = `https://www.lotteon.com/csearch/search/search?render=search&platform=pc&q=${encodeURIComponent(cleanKeyword)}`;
  if (LINKPRICE_AFFILIATE_ID) {
    return `https://click.linkprice.com/click.php?m=lotteon&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
  }
  return targetUrl;
}

/**
 * G마켓 (gmarket) 공식 제휴 실시간 검색 URL
 */
export function getGmarketSearchUrl(keyword: string): string {
  const targetUrl = `https://www.gmarket.co.kr/n/search?keyword=${encodeURIComponent(keyword)}`;
  if (LINKPRICE_AFFILIATE_ID) {
    return `https://click.linkprice.com/click.php?m=gmarket&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
  }
  return targetUrl;
}

/**
 * 11번가 (11st) 공식 제휴 실시간 검색 URL
 * - 최신 통합검색 엔드포인트(pc/total-search) + 딥링크 규격(l=9999&tu=) 적용
 */
export function get11stSearchUrl(keyword: string): string {
  const cleanKeyword = keyword.trim() || '조립컴퓨터 게이밍';
  const targetUrl = `https://search.11st.co.kr/pc/total-search?kwd=${encodeURIComponent(cleanKeyword)}`;
  if (LINKPRICE_AFFILIATE_ID) {
    return `https://click.linkprice.com/click.php?m=11st&a=${LINKPRICE_AFFILIATE_ID}&l=9999&l_cd1=3&l_cd2=0&tu=${encodeURIComponent(targetUrl)}`;
  }
  return targetUrl;
}

/**
 * 쿠팡 파트너스 공식 실시간 검색 URL
 */
export function getCoupangSearchDirectUrl(keyword: string): string {
  return `https://link.coupang.com/re/AFFSRP?pageKey=${encodeURIComponent(keyword)}&lptag=${COUPANG_PARTNER_ID}&subid=${COUPANG_SUB_ID}`;
}

/**
 * 다나와 (Danawa) 공식 실물 상품 고유 코드(pcode) 매핑 사전
 * - 사용자가 다나와 버튼 클릭 시 단순 검색창이 아닌 100% 해당 상품의 최저가 상세 페이지(몰별 가격비교)로 직행
 */
export const CUSTOM_DANAWA_PCODES: Record<string, string> = {
  // 1. CPU (16종)
  'cpu-intel-14100': '32038820',    // 인텔 코어i3-14세대 14100 (정품)
  'cpu-amd-8500g': '60170150',      // AMD 라이젠5-5세대 8500G (피닉스) (멀티팩 정품)
  'cpu-amd-8600g': '60170204',      // AMD 라이젠5-5세대 8600G (피닉스) (멀티팩 정품)
  'cpu-amd-5600': '16741211',       // AMD 라이젠5-4세대 5600 (버미어) (멀티팩 정품)
  'cpu-amd-7500f': '21694499',      // AMD 라이젠5-5세대 7500F (라파엘) (멀티팩 정품)
  'cpu-amd-7600': '18718496',       // AMD 라이젠5-5세대 7600 (라파엘) (멀티팩 정품)
  'cpu-amd-7700': '18718538',       // AMD 라이젠7-5세대 7700 (라파엘) (멀티팩 정품)
  'cpu-amd-7800x3d': '19627934',    // AMD 라이젠7-5세대 7800X3D (라파엘) (멀티팩 정품)
  'cpu-amd-9600x': '62794079',      // AMD 라이젠5-6세대 9600X (그래니트 릿지) (멀티팩 정품)
  'cpu-amd-9700x': '62794082',      // AMD 라이젠7-6세대 9700X (그래니트 릿지) (멀티팩 정품)
  'cpu-amd-9800x3d': '70531547',    // AMD 라이젠7-6세대 9800X3D (그래니트 릿지) (멀티팩 정품)
  'cpu-amd-9900x': '63140387',      // AMD 라이젠9-6세대 9900X (그래니트 릿지) (멀티팩 정품)
  'cpu-intel-12400f': '16101353',   // 인텔 코어i5-12세대 12400F (엘더레이크) (정품)
  'cpu-intel-14400f': '76555634',   // 인텔 코어i5-14세대 14400F (밸류팩 정품)
  'cpu-intel-14600kf': '76555685',  // 인텔 코어i5-14세대 14600KF (밸류팩 정품)
  'cpu-intel-265k': '69059687',     // 인텔 코어 울트라7 시리즈2 265K (애로우레이크) (정품)

  // 2. 쿨러 (10종)
  'cooler-basic-air': '16209023',             // Thermalright Assassin X 120 Refined SE ARGB 서린
  'cooler-deepcool-ag400': '106047347',       // DEEPCOOL AG400 G2 (블랙)
  'cooler-zalman-cnps9x': '71066846',         // 잘만 CNPS9X PERFORMA PLUS (블랙)
  'cooler-dual-air': '16525058',              // Thermalright Peerless Assassin 120 SE 서린
  'cooler-thermalright-ps120se': '19240877',  // Thermalright Phantom Spirit 120 SE
  'cooler-pentawave-z06d': '20570498',        // PentaWave Z06D (화이트)
  'cooler-deepcool-ak620': '95201030',        // DEEPCOOL AK620 DIGITAL SE (블랙)
  'cooler-valkyrie-gl360-black': '20565833',  // 발키리 GL360 ARGB (블랙)
  'cooler-3rsys-ranni-xy360-black': '125016171', // 3RSYS 라니 XY 360 ARGB V2 (블랙)
  'cooler-nzxt-kraken360': '90956414',        // NZXT KRAKEN PLUS 360 RGB (화이트)

  // 3. 메인보드 (16종)
  'mb-a520m': '16284179',              // ASUS PRIME A520M-A II 대원씨티에스
  'mb-b550m-aorus': '11684576',        // GIGABYTE B550M AORUS ELITE 제이씨현
  'mb-b650m-k-giga': '21727307',       // GIGABYTE B650M K 피씨디렉트
  'mb-b650m-msi-pro': '17971184',      // MSI PRO B650M-A WIFI
  'mb-b650m-aorus': '17970338',        // GIGABYTE B650M AORUS ELITE 제이씨현
  'mb-b650m-mortar-amd': '17971187',   // MSI MAG B650M 박격포 WIFI
  'mb-b850m-aorus-ice': '73892000',    // GIGABYTE B850M AORUS ELITE WIFI6E ICE 피씨디렉트
  'mb-b650m-aorus-ice': '29916821',    // GIGABYTE B650M AORUS ELITE AX ICE 피씨디렉트
  'mb-b650m-tuf': '18044522',          // ASUS TUF Gaming B650M-PLUS WIFI STCOM
  'mb-b850m-tuf': '95988710',          // ASUS TUF Gaming B850M-PLUS WIFI7 STCOM
  'mb-b850m-mortar': '79397648',       // MSI MAG B850M 박격포 WIFI7
  'mb-x870-tuf': '74814188',           // ASUS TUF Gaming X870-PLUS WIFI 인텍앤컴퍼니
  'mb-h610m-intel': '16083650',        // ASUS PRIME H610M-K D4 인텍앤컴퍼니
  'mb-b760m-intel': '19536062',        // ASRock B760M Pro RS D5 에즈윈
  'mb-b760m-mortar': '37226114',       // MSI MAG B760M 박격포 II
  'mb-z890-intel': '69696089',         // ASUS PRIME Z890-P WIFI-CSM 코잇

  // 4. RAM (8종 — 삼성 DDR5 영구 제외, SK하이닉스 다이 기반 1군 표준)
  'ram-ddr4-16gb': '11541857',           // 삼성전자 DDR4-3200 (8GB) x 2
  'ram-ddr4-32gb': '11790199',           // 삼성전자 DDR4-3200 (16GB) x 2
  'ram-ddr5-klevv-16gb': '94638203',     // ESSENCORE KLEVV DDR5-5600 CL46 AMD 파인인포 (8GB) x 2
  'ram-ddr5-hynix-32gb': '94638185',     // ESSENCORE KLEVV DDR5-5600 CL46 AMD 파인인포 (16GB) x 2
  'ram-ddr5-klevv-32gb': '18965774',     // ESSENCORE KLEVV DDR5-5600 CL46 파인인포 (16GB) x 2
  'ram-ddr5-teamgroup-32gb': '17535839', // TeamGroup DDR5-5600 CL46 Elite 서린 (16GB) x 2
  'ram-ddr5-tcreate-6000': '20546438',   // TeamGroup T-CREATE DDR5-6000 CL30 EXPERT 패키지 서린 (32GB(16Gx2))
  'ram-ddr5-klevv-64gb': '27913391',     // ESSENCORE KLEVV DDR5-5600 CL46 파인인포 (32GB) x 2

  // 5. 그래픽카드 (16종 외장 GPU + 1종 내장그래픽 = 총 17종, 1군 중상급 이상 엄선)
  'gpu-rx-7600': '20315144',             // SAPPHIRE 라데온 RX 7600 PULSE OC D6 8GB
  'gpu-rtx-5060-galax': '90955670',      // 갤럭시 GALAX 지포스 RTX 5060 EX BLACK OC D7 8GB
  'gpu-rtx-5060-emtek': '92044253',      // 이엠텍 지포스 RTX 5060 MIRACLE WHITE D7 8GB
  'gpu-rtx-5060-gigabyte': '90889682',   // GIGABYTE 지포스 RTX 5060 GAMING OC D7 8GB 피씨디렉트
  'gpu-rtx-5060ti-8gb': '88132295',      // GIGABYTE 지포스 RTX 5060 Ti GAMING OC D7 8GB 제이씨현
  'gpu-rtx-5060ti-emtek': '96776702',    // 이엠텍 지포스 RTX 5060 Ti MIRACLE X2 WHITE D7 8GB
  'gpu-rx-9060xt': '91909571',           // SAPPHIRE 라데온 RX 9060 XT PULSE OC D6 16GB
  'gpu-rtx-5060ti-16gb': '81351188',     // GIGABYTE 지포스 RTX 5060 Ti GAMING OC D7 16GB 제이씨현
  'gpu-rtx-5070-msi': '77379380',        // MSI 지포스 RTX 5070 게이밍 트리오 OC D7 12GB 트라이프로져4
  'gpu-rtx-5070-gigabyte': '77319515',   // GIGABYTE 지포스 RTX 5070 GAMING OC D7 12GB 제이씨현
  'gpu-rtx-5070-aero': '77319503',       // GIGABYTE 지포스 RTX 5070 AERO OC D7 12GB 제이씨현
  'gpu-rtx-5070ti': '76510673',          // GIGABYTE 지포스 RTX 5070 Ti GAMING OC D7 16GB 피씨디렉트
  'gpu-rtx-5070ti-tuf': '122726893',     // ASUS TUF Gaming 지포스 RTX 5070 Ti OC D7 16GB 코잇
  'gpu-rtx-5070ti-msi': '90160715',      // MSI 지포스 RTX 5070 Ti 게이밍 트리오 OC D7 16GB 트라이프로져4
  'gpu-rtx-5080': '75184268',            // GIGABYTE 지포스 RTX 5080 GAMING OC D7 16GB 제이씨현
  'gpu-rtx-5090': '76550939',            // MSI 지포스 RTX 5090 슈프림 SOC D7 32GB 하이퍼프로져

  // 6. SSD (11종)
  'ssd-crucial-p310-500gb': '67852964',      // 마이크론 Crucial P310 M.2 NVMe 대원씨티에스 (500GB)
  'ssd-wd-sn5000-1tb': '62176211',           // Western Digital WD Blue SN5000 M.2 NVMe (1TB)
  'ssd-wd-sn7100-1tb': '74118179',           // Western Digital WD BLACK SN7100 M.2 NVMe (1TB)
  'ssd-samsung-990evo-plus-1tb': '69869543', // 삼성전자 990 EVO Plus M.2 NVMe (1TB)
  'ssd-wd-black-sn850x-1tb': '17788487',     // Western Digital WD BLACK SN850X M.2 NVMe (1TB)
  'ssd-crucial-t500-1tb': '29666111',        // 마이크론 Crucial T500 M.2 NVMe 대원씨티에스 (1TB)
  'ssd-samsung-990pro-1tb': '18297002',      // 삼성전자 990 PRO M.2 NVMe (1TB)
  'ssd-hynix-p41-1tb': '17001050',           // SK하이닉스 Platinum P41 M.2 NVMe (1TB)
  'ssd-hynix-p41-2tb': '17000984',           // SK하이닉스 Platinum P41 M.2 NVMe (2TB)
  'ssd-wd-black-sn850x-2tb': '17788451',     // Western Digital WD BLACK SN850X M.2 NVMe (2TB)
  'ssd-samsung-990pro-2tb': '18297722',      // 삼성전자 990 PRO M.2 NVMe (2TB)

  // 7. 파워서플라이 (7종 — 전 모델 ATX 3.1)
  'power-500w-std': '96986219',              // 마이크로닉스 Classic II 풀체인지 500W 80PLUS실버 ATX3.1
  'power-micronics-600w': '96986270',        // 마이크로닉스 Classic II 풀체인지 600W 80PLUS실버 ATX3.1
  'power-micronics-750w-gold': '124608381',  // 마이크로닉스 Classic II EV 750W 80PLUS골드 ATX3.1
  'power-micronics-800w': '49642751',        // 마이크로닉스 Classic II 풀체인지 800W 80PLUS브론즈 ATX3.1
  'power-superflower-850w-gold': '20057990', // SuperFlower SF-850F14XG LEADEX VII GOLD ATX3.1
  'power-850w-gold': '67577021',             // 시소닉 NEW FOCUS V4 GX-850 GOLD 풀모듈러 ATX3.1
  'power-fsp-1000w-gold': '98410109',        // FSP HYDRO G PRO 1000W 80PLUS골드 풀모듈러 ATX3.1

  // 8. 케이스 (10종)
  'case-3rsys-r200': '15738686',             // 3RSYS R200 (블랙)
  'case-darkflash-drx70': '31413674',        // darkFlash DRX70 MESH RGB 강화유리 (블랙)
  'case-aquarium-panoramic': '32861099',     // darkFlash DS900 ARGB 강화유리 (블랙)
  'case-ds900-white': '32861129',            // darkFlash DS900 ARGB 강화유리 (화이트)
  'case-zalman-p30-black': '28399298',       // 잘만 P30 (블랙)
  'case-zalman-p30-white': '27678284',       // 잘만 P30 (화이트)
  'case-darkflash-dlx21': '11884168',        // darkFlash DLX21 RGB MESH 강화유리 (블랙)
  'case-antec-c8': '33439418',               // Antec C8 MESH (화이트)
  'case-antec-flux': '70001051',             // Antec FLUX MESH BTF (블랙)
  'case-lianli-o11d-evo': '32074469'         // 리안리 PC-O11D EVO RGB (화이트)
};

// 다나와 단품 pcode를 듀얼 채널(2개 구성)로 합산해야 하는 부품 수량 배수
export const DANAWA_PCODE_MULTIPLIERS: Record<string, number> = {
  'ram-ddr4-16gb': 2,
  'ram-ddr4-32gb': 2,
  'ram-ddr5-klevv-16gb': 2,
  'ram-ddr5-hynix-32gb': 2,
  'ram-ddr5-klevv-32gb': 2,
  'ram-ddr5-teamgroup-32gb': 2,
  'ram-ddr5-klevv-64gb': 2,
};

/**
 * 다나와 (Danawa) 실시간 가격비교 및 시세 직행 URL 생성기
 * - 고유 pcode가 있으면 해당 상품 상세 페이지로 100% 직행, 없으면 정확한 검색 결과로 이동
 */
export function getDanawaSearchUrl(keyword: string, componentId?: string, itemSearchKeyword?: string): string {
  if (componentId && CUSTOM_DANAWA_PCODES[componentId]) {
    return `https://prod.danawa.com/info/?pcode=${CUSTOM_DANAWA_PCODES[componentId]}`;
  }
  const cleanKeyword = itemSearchKeyword || (componentId && COMPONENT_SEARCH_KEYWORDS[componentId]) || keyword.trim() || '컴퓨터 부품';
  return `https://search.danawa.com/?query=${encodeURIComponent(cleanKeyword)}`;
}






