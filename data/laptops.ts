import livePricesData from './live-prices.json';

export type LaptopCategory = 
  | 'budget-gaming' 
  | 'flagship-gaming' 
  | 'slim-creator' 
  | 'brand-desktop';

export type AvailableMall = 'danawa' | 'coupang' | 'gmarket' | '11st' | 'himart' | 'lotteon';

export interface LaptopProduct {
  id: string;
  category: LaptopCategory;
  categoryLabel: string;
  brand: 'Lenovo' | 'ASUS' | 'HP' | '삼성전자' | 'LG전자' | '한성컴퓨터' | '프리플로우' | '포유컴퓨터';
  modelName: string;
  title: string;
  badge: string;
  badgeColor: 'rose' | 'cyan' | 'amber' | 'emerald' | 'purple';
  regularPrice: number;
  discountPrice: number;
  effectivePrice: number; // 다나와 실시간 최저가 (1:1 자동 동기화)
  prevPrice?: number;
  priceChange?: number;
  lastUpdated?: string;
  cardBenefit: string;
  cpu: string;
  gpu: string;
  tgp: string;
  ram: string;
  storage: string;
  display: string;
  weight: string;
  battery: string;
  os: string;
  warranty: string;
  gameBenchmarks: { game: string; fps: string }[];
  highlights: string[];
  searchKeyword: string;
  danawaPcode?: string;
  danawaUrl?: string;
  availableMalls: AvailableMall[];
  mallKeywords?: Partial<Record<AvailableMall, string>>;
  recommendedReason: string;
}

/**
 * 2026 대한민국 시장 100% 다나와 실존 pcode 1:1 연동 큐레이션 라인업
 * - 모든 제품의 제품명과 최저가는 다나와 상품 상세 페이지(prod.danawa.com/info/?pcode=...)와 매일 1회 자동 동기화됩니다.
 * - 다나와 최저가 그대로 투명하게 표기하여 사이트 신뢰도를 유지합니다.
 */
export const CURATED_LAPTOPS: LaptopProduct[] = [
  // 1. 레노버 LOQ 15IRX10 (RTX 5060 실속형 게이밍)
  {
    id: 'lenovo-loq-15',
    category: 'budget-gaming',
    categoryLabel: 'RTX 5060 가성비 1위',
    brand: 'Lenovo',
    modelName: 'LOQ 15IRX10',
    title: '레노버 LOQ 15IRX10 i7 5060 Edition (SSD 512GB)',
    badge: '👑 차세대 RTX 5060 국민 게이밍',
    badgeColor: 'cyan',
    regularPrice: 1698990,
    discountPrice: 1698990,
    effectivePrice: 1698990,
    cardBenefit: '다나와 최저가 기준 · 쿠팡 로켓/G마켓 카드할인 별도 확인',
    cpu: '인텔 코어 i7-13645HX (최대 4.9GHz)',
    gpu: 'GeForce RTX 5060 Laptop (VRAM 8GB)',
    tgp: '최대 TGP 100W',
    ram: '16GB DDR5 (램 교체·확장 가능)',
    storage: '512GB M.2 NVMe SSD',
    display: '15.6인치 FHD (1920x1080) 144Hz 300nits 100% sRGB',
    weight: '2.4kg',
    battery: '60Wh (USB-PD + DC 지원)',
    os: 'OS 미포함 (FreeDOS)',
    warranty: '1년 레노버 공식 보증 서비스',
    gameBenchmarks: [
      { game: '배틀그라운드 FHD 국민옵션', fps: '평균 180+ FPS' },
      { game: '발로란트 144Hz 풀옵션', fps: '평균 300+ FPS' },
      { game: '로스트아크 FHD 최상옵', fps: '평균 140+ FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 109599161) 100% 실존 RTX 5060 노트북',
      'i7-13645HX 프로세서와 차세대 RTX 5060 8GB 조합',
      '100% sRGB 색역 144Hz 디스플레이 및 램 확장 슬롯 지원'
    ],
    searchKeyword: '레노버 LOQ 15IRX10 5060',
    danawaPcode: '109599161',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st', 'himart', 'lotteon'],
    mallKeywords: {
      danawa: '레노버 LOQ 15IRX10 i7 5060',
      coupang: '레노버 LOQ 15IRX10 5060',
      gmarket: '레노버 LOQ 15 5060',
      '11st': '레노버 LOQ 15 5060',
      himart: '레노버 LOQ 15',
      lotteon: '레노버 LOQ 15'
    },
    recommendedReason: '차세대 RTX 5060 8GB와 인텔 i7-13645HX를 합리적인 가격대에 탑재해 FHD 144Hz 주류 게임을 쾌적하게 즐길 수 있는 실속형 게이밍 노트북입니다.'
  },

  // 2. HP 빅터스 15 (윈도우 11 기본 포함 입문용 베스트셀러)
  {
    id: 'hp-victus-16',
    category: 'budget-gaming',
    categoryLabel: '윈도우11 포함 입문용',
    brand: 'HP',
    modelName: 'Victus 15-fb3420AX',
    title: 'HP 빅터스 15-fb3420AX WIN11 16GB램 (SSD 512GB)',
    badge: '⚡ 윈도우11 기본탑재 · 대학생 추천',
    badgeColor: 'emerald',
    regularPrice: 1441970,
    discountPrice: 1441970,
    effectivePrice: 1441970,
    cardBenefit: '다나와 최저가 기준 · 쿠팡 와우/11번가 즉시할인 별도 확인',
    cpu: 'AMD 라이젠 7 7445HS (Zen4, 3.55GHz)',
    gpu: 'GeForce RTX 4050 Laptop (VRAM 6GB)',
    tgp: '외장 그래픽 게이밍 최적화',
    ram: '16GB DDR5 (램 교체·확장 가능)',
    storage: '512GB NVMe SSD',
    display: '15.6인치 FHD (1920x1080) 144Hz 300nits',
    weight: '2.29kg',
    battery: '70Wh 고용량 배터리 (USB-PD 지원)',
    os: 'Windows 11 기본 설치',
    warranty: '1년 HP 공식 전국 서비스망 무상 보증',
    gameBenchmarks: [
      { game: '리그 오브 레전드 풀옵션', fps: '평균 240+ FPS' },
      { game: '발로란트 144Hz 방어', fps: '평균 220+ FPS' },
      { game: '오버워치 2 높음', fps: '평균 144+ FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 124274100) 윈도우 11 기본 설치 실매물',
      '박스 개봉 후 별도 OS 설치 없이 전원만 켜면 즉시 사용 가능',
      'HP 공식 전국 서비스센터망과 70Wh 대용량 배터리 탑재'
    ],
    searchKeyword: 'HP 빅터스 15-fb3420AX',
    danawaPcode: '124274100',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st', 'himart', 'lotteon'],
    mallKeywords: {
      danawa: 'HP 빅터스 15-fb3420AX',
      coupang: 'HP 빅터스 15 게이밍 노트북',
      gmarket: 'HP 빅터스 15 RTX',
      '11st': 'HP 빅터스 15 RTX',
      himart: 'HP 빅터스 노트북',
      lotteon: 'HP 빅터스 노트북'
    },
    recommendedReason: '윈도우 11과 16GB 램이 기본 탑재되어 별도 설치 번거로움 없이 학업·사무·e스포츠 게임을 바로 시작할 수 있는 입문용 베스트셀러입니다.'
  },

  // 3. ASUS TUF Gaming A16 (밀스펙 내구성 & 240Hz WQXGA)
  {
    id: 'asus-tuf-a16',
    category: 'budget-gaming',
    categoryLabel: 'WQXGA 240Hz · 90Wh',
    brand: 'ASUS',
    modelName: 'TUF Gaming A16 FA617NS-N4096',
    title: 'ASUS TUF Gaming A16 FA617NS-N4096 (SSD 512GB)',
    badge: '🛡️ WQXGA 240Hz · 90Wh 대용량',
    badgeColor: 'amber',
    regularPrice: 1760000,
    discountPrice: 1760000,
    effectivePrice: 1760000,
    cardBenefit: '다나와 최저가 기준 · 오픈마켓 카드 즉시할인 별도 확인',
    cpu: 'AMD 라이젠 7 7735HS (Zen3+, 8코어 16스레드)',
    gpu: 'AMD 라데온 RX 7600S (VRAM 8GB)',
    tgp: '최대 TGP 95W',
    ram: '8GB DDR5 (램 슬롯 교체·확장 지원)',
    storage: '512GB NVMe SSD',
    display: '16인치 WQXGA (2560x1600) 240Hz 500nits DCI-P3 100%',
    weight: '2.2kg',
    battery: '90Wh 초대용량 배터리 (USB-PD + DC)',
    os: 'OS 미포함 (FreeDOS)',
    warranty: '1년 ASUS 공식 보증 서비스',
    gameBenchmarks: [
      { game: '발로란트 240Hz 경쟁전', fps: '평균 240+ FPS' },
      { game: '배틀그라운드 FHD 국민옵션', fps: '평균 140+ FPS' },
      { game: 'FC 온라인 풀옵션', fps: '평균 165+ FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 19230977) 100% 실존 정식 모델',
      '500nits 밝기 · DCI-P3 100% · 240Hz WQXGA 프리미엄 패널',
      '90Wh 초대용량 배터리와 2.2kg 균형 잡힌 휴대성'
    ],
    searchKeyword: 'ASUS TUF Gaming A16 FA617NS',
    danawaPcode: '19230977',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st'],
    mallKeywords: {
      danawa: 'ASUS TUF Gaming A16 FA617NS-N4096',
      coupang: 'ASUS TUF Gaming A16',
      gmarket: 'ASUS TUF Gaming A16',
      '11st': 'ASUS TUF Gaming A16'
    },
    recommendedReason: '500nits WQXGA 240Hz 광색역 디스플레이와 90Wh 초대용량 배터리를 갖춰 게임은 물론 영상·그래픽 작업 겸용으로 활용도가 뛰어난 모델입니다.'
  },

  // 4. HP 오멘 16 (WQXGA 240Hz + RTX 5060 + 32GB + WIN11)
  {
    id: 'hp-omen-16',
    category: 'flagship-gaming',
    categoryLabel: 'WQXGA 240Hz · 32GB',
    brand: 'HP',
    modelName: 'OMEN 16-am0261TX',
    title: 'HP 오멘 16-am0261TX WIN11 32GB램 (SSD 512GB)',
    badge: '🔥 WQXGA 240Hz · 32GB · WIN11',
    badgeColor: 'rose',
    regularPrice: 2488000,
    discountPrice: 2488000,
    effectivePrice: 2488000,
    cardBenefit: '다나와 최저가 기준 · 하이마트/롯데ON 카드할인 별도 확인',
    cpu: '인텔 14세대 코어 i7-14650HX (최대 5.2GHz)',
    gpu: 'GeForce RTX 5060 Laptop (VRAM 8GB)',
    tgp: 'OMEN 풀파워 쿨링 시스템',
    ram: '32GB DDR5 기본 탑재 (확장 가능)',
    storage: '512GB M.2 NVMe SSD',
    display: '16인치 WQXGA (2560x1600) 240Hz 500nits sRGB 100%',
    weight: '2.43kg',
    battery: '83Wh 대용량 배터리 (USB-PD + DC)',
    os: 'Windows 11 기본 설치',
    warranty: '1년 HP 공식 전국 보증 서비스',
    gameBenchmarks: [
      { game: '배틀그라운드 QHD 국민옵션', fps: '평균 165+ FPS' },
      { game: '발로란트 240Hz 풀옵션', fps: '평균 300+ FPS' },
      { game: '로스트아크 QHD 최상옵', fps: '평균 135+ FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 98782838) 32GB 램 + 윈도우 11 완전체 모델',
      '500nits 밝기의 WQXGA 240Hz 고주사율 디스플레이 탑재',
      'i7-14650HX + RTX 5060 조합으로 고사양 게임과 멀티태스킹 완벽 대응'
    ],
    searchKeyword: 'HP 오멘 16-am0261TX',
    danawaPcode: '98782838',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st', 'himart', 'lotteon'],
    mallKeywords: {
      danawa: 'HP 오멘 16-am0261TX',
      coupang: 'HP 오멘 16 RTX 5060',
      gmarket: 'HP 오멘 16 5060',
      '11st': 'HP 오멘 16 5060',
      himart: 'HP 오멘 16',
      lotteon: 'HP 오멘 16'
    },
    recommendedReason: '32GB 램과 윈도우 11, 500nits WQXGA 240Hz 패널까지 추가 업그레이드 없이 한 번에 갖춘 밸런스 완성형 프리미엄 게이밍 노트북입니다.'
  },

  // 5. 레노버 LEGION Pro 5 16 (라이젠 9 9955HX + RTX 5070 플래그십)
  {
    id: 'legion-pro-5-16',
    category: 'flagship-gaming',
    categoryLabel: '플래그십 종결 게이밍',
    brand: 'Lenovo',
    modelName: 'LEGION Pro 5 16AFR10',
    title: '레노버 LEGION Pro 5 16AFR10 83F2000UKR (SSD 1TB)',
    badge: '🏆 라이젠 9 9955HX + RTX 5070 원탑',
    badgeColor: 'rose',
    regularPrice: 3359000,
    discountPrice: 3359000,
    effectivePrice: 3359000,
    cardBenefit: '다나와 최저가 기준 · 하이마트/롯데ON 카드할인 별도 확인',
    cpu: 'AMD 라이젠 9 9955HX (Zen5, 최대 5.4GHz)',
    gpu: 'GeForce RTX 5070 Laptop (VRAM 8GB)',
    tgp: '최대 TGP 115W 풀파워 쿨링',
    ram: '32GB DDR5 기본 탑재 (교체·확장 가능)',
    storage: '1TB M.2 NVMe PCIe 4.0 SSD',
    display: '16인치 WQXGA (2560x1600) 165Hz 500nits DCI-P3 100%',
    weight: '2.3kg',
    battery: '80Wh (USB-PD + DC 지원)',
    os: 'OS 미포함 (FreeDOS)',
    warranty: '레노버 공식 보증 서비스',
    gameBenchmarks: [
      { game: '배틀그라운드 QHD 울트라', fps: '평균 200+ FPS' },
      { game: '사이버펑크 2077 QHD DLSS 4', fps: '평균 110+ FPS' },
      { game: '몬스터헌터 와일즈 QHD 높음', fps: '평균 95+ FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 98484680) Zen5 라이젠 9 9955HX 플래그십 모델',
      'RTX 5070 + 32GB 램 + 1TB SSD 기본 구성으로 AAA 게임·4K 편집 종결',
      '500nits DCI-P3 100% 16:10 WQXGA 고화질 디스플레이'
    ],
    searchKeyword: '레노버 LEGION Pro 5 16AFR10',
    danawaPcode: '98484680',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st', 'himart', 'lotteon'],
    mallKeywords: {
      danawa: '레노버 LEGION Pro 5 16AFR10',
      coupang: '레노버 리전 Pro 5 5070',
      gmarket: '레노버 리전 Pro 5 16',
      '11st': '레노버 리전 Pro 5 16',
      himart: '레노버 리전 Pro 5',
      lotteon: '레노버 리전 Pro 5'
    },
    recommendedReason: '데스크톱급 Zen5 라이젠 9 9955HX와 RTX 5070, 32GB 램, 1TB SSD를 모두 품은 스팀 AAA 및 전문 크리에이터용 플래그십 노트북입니다.'
  },

  // 6. 삼성전자 데스크탑 Tower (대기업 정품 출장 A/S)
  {
    id: 'samsung-odyssey-desktop',
    category: 'brand-desktop',
    categoryLabel: '대기업 완본체',
    brand: '삼성전자',
    modelName: '삼성 데스크탑 Tower DM500TGZ-AD7A',
    title: '삼성전자 데스크탑 Tower DM500TGZ-AD7A Win11Pro (8GB, M.2 256GB)',
    badge: '🏢 전국 삼성 서비스센터 1년 무상 출장',
    badgeColor: 'cyan',
    regularPrice: 1535550,
    discountPrice: 1535550,
    effectivePrice: 1535550,
    cardBenefit: '다나와 최저가 기준 · 하이마트/롯데ON 카드할인 별도 확인',
    cpu: '인텔 14세대 코어 i7-14700 (랩터레이크-R)',
    gpu: '인텔 UHD 770 내장 그래픽 (외장 확장 지원)',
    tgp: '정격 500W 파워서플라이 탑재',
    ram: '8GB DDR5',
    storage: '256GB M.2 NVMe SSD',
    display: '데스크톱 완본체 타워 (모니터 별매)',
    weight: '본체 무게 약 8.5kg',
    battery: 'AC 220V 전원',
    os: 'Windows 11 Pro 정품 기본 탑재',
    warranty: '1년 전국 삼성전자 공식 무상 출장 A/S',
    gameBenchmarks: [
      { game: '사무·문서·멀티태스킹', fps: '최상급 쾌적' },
      { game: '4K 영상 재생 및 화상회의', fps: '완벽 지원' },
      { game: '리그오브레전드 캐주얼 옵션', fps: '원활 구동' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 60308063) 100% 실존 삼성 정품 완본체',
      '전국 삼성전자 공식 서비스센터 1년 무상 방문 A/S 보증',
      '윈도우 11 Pro 정품 기본 탑재로 기업·사무·가족용 즉시 사용'
    ],
    searchKeyword: '삼성 데스크탑 DM500TGZ-AD7A',
    danawaPcode: '60308063',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st', 'himart', 'lotteon'],
    mallKeywords: {
      danawa: '삼성 데스크탑 DM500TGZ-AD7A',
      coupang: '삼성전자 데스크탑 DM500',
      gmarket: '삼성 데스크탑 DM500',
      '11st': '삼성 데스크탑 DM500',
      himart: '삼성 데스크탑 DM500',
      lotteon: '삼성 데스크탑 DM500'
    },
    recommendedReason: '부모님·자녀 선물용이나 조립·고장 관리가 번거로운 분들을 위해 전국 삼성 공식 출장 A/S와 윈도우 11 Pro를 기본 제공하는 브랜드 데스크톱입니다.'
  },

  // 7. 프리플로우 게이밍 완본체 데스크톱 (라이젠 7500F + RTX 4060 실존 모델)
  {
    id: 'hansung-tfg-7500f-4060',
    category: 'brand-desktop',
    categoryLabel: '전문 완본체 가성비 1위',
    brand: '프리플로우',
    modelName: 'ULTRA GAMING R5 F6',
    title: '프리플로우 ULTRA GAMING R5 F6 (16GB, M.2 512GB)',
    badge: '⚡ 다나와 정식 등록 7500F + 4060',
    badgeColor: 'emerald',
    regularPrice: 1587000,
    discountPrice: 1587000,
    effectivePrice: 1587000,
    cardBenefit: '다나와 최저가 기준 · 쿠팡 로켓/오픈마켓 혜택 별도 확인',
    cpu: 'AMD 라이젠 5 7500F (6코어 12스레드 5.0GHz)',
    gpu: 'GeForce RTX 4060 8GB GDDR6',
    tgp: '정격 600W 파워서플라이',
    ram: '16GB DDR5',
    storage: '512GB M.2 NVMe SSD',
    display: '미들타워 게이밍 케이스 (A620 보드)',
    weight: '약 8.2kg',
    battery: 'AC 220V',
    os: 'OS 미포함 (FreeDOS)',
    warranty: '1년 전국 출장 방문 A/S 무상 보증',
    gameBenchmarks: [
      { game: '배틀그라운드 국민옵션 144Hz', fps: '평균 175 FPS' },
      { game: '오버워치 2 최상옵', fps: '평균 210 FPS' },
      { game: '로스트아크 카멘 레이드', fps: '평균 135 FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 22075448) 100% 실존 게이밍 완본체 모델',
      '라이젠 7500F와 RTX 4060 탑재로 FHD 144Hz 완벽 방어',
      '전문 엔지니어의 정밀 조립 및 배선 정리, 1년 전국 무상 출장 방문 AS'
    ],
    searchKeyword: '프리플로우 ULTRA GAMING R5 F6',
    danawaPcode: '22075448',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st'],
    mallKeywords: {
      danawa: '프리플로우 ULTRA GAMING R5 F6',
      coupang: '프리플로우 7500F 4060 조립PC',
      gmarket: '프리플로우 7500F 4060',
      '11st': '프리플로우 7500F 4060'
    },
    recommendedReason: '다나와에 실제 등록된 정품 완본체로, 부품을 따로 사서 조립하는 번거로움 없이 배그·오버워치 144Hz 환경을 즉시 즐길 수 있습니다.'
  },

  // 8. 포유컴퓨터 하이엔드 게이밍 완본체 (라이젠 7800X3D + RTX 5070 실존 모델)
  {
    id: 'hansung-bossmonster-7800x3d',
    category: 'brand-desktop',
    categoryLabel: '하이엔드 게이밍 완본체',
    brand: '포유컴퓨터',
    modelName: '퍼포먼스PC 30 R7 7800X3D RTX5070',
    title: '포유컴퓨터 퍼포먼스PC 30 R7 7800X3D RTX5070 (16GB, M.2 1TB)',
    badge: '👑 7800X3D + RTX 5070 하이엔드 완제품',
    badgeColor: 'amber',
    regularPrice: 2523200,
    discountPrice: 2523200,
    effectivePrice: 2523200,
    cardBenefit: '다나와 최저가 기준 · 11번가/G마켓 제휴 할인 별도 확인',
    cpu: 'AMD 라이젠 7 7800X3D (8코어 16스레드 96MB 3D V-Cache)',
    gpu: 'GeForce RTX 5070 12GB 차세대 그래픽',
    tgp: '정격 800W 파워서플라이 · B850 메인보드',
    ram: '16GB DDR5',
    storage: '1TB M.2 NVMe SSD',
    display: '미들타워 게이밍 케이스',
    weight: '약 10.5kg',
    battery: 'AC 220V',
    os: 'OS 미포함 (FreeDOS)',
    warranty: '1년 전국 출장 방문 A/S 무상 보증',
    gameBenchmarks: [
      { game: '배틀그라운드 240Hz 칼방어', fps: '평균 265 FPS' },
      { game: '몬스터헌터 와일즈 QHD 풀옵', fps: '평균 95 FPS' },
      { game: '로스트아크 카제로스 레이드', fps: '평균 195 FPS' }
    ],
    highlights: [
      '다나와 등록번호(pcode: 19534361) 100% 실존 하이엔드 완본체 모델',
      '현존 최강 7800X3D와 차세대 RTX 5070 + B850 + 800W 최신 조합',
      '전 부품 조립·테스트·1년 출장 A/S까지 일괄 보장'
    ],
    searchKeyword: '포유컴퓨터 퍼포먼스PC 30 7800X3D',
    danawaPcode: '19534361',
    availableMalls: ['danawa', 'coupang', 'gmarket', '11st'],
    mallKeywords: {
      danawa: '포유컴퓨터 퍼포먼스PC 30 R7 7800X3D RTX5070',
      coupang: '7800X3D 5070 조립PC 완본체',
      gmarket: '7800X3D 5070 조립PC 완본체',
      '11st': '7800X3D 5070 조립PC 완본체'
    },
    recommendedReason: '다나와에 실제 등록된 실매물로, 7800X3D와 차세대 RTX 5070, B850 보드, 800W 파워 조합을 일괄 보장받는 하이엔드 종결 완본체입니다.'
  }
];

// 다나와 실시간 제품명·최저가 자동 오버레이 (live-prices.json 기반 매일 1회 동기화)
const liveLaptops = (livePricesData as {
  laptops?: Record<string, { price?: number; prevPrice?: number; priceChange?: number; name?: string; lastUpdated?: string }>;
}).laptops;

if (liveLaptops) {
  CURATED_LAPTOPS.forEach((item) => {
    const live = liveLaptops[item.id];
    if (live) {
      if (typeof live.price === 'number' && live.price > 0) {
        item.effectivePrice = live.price;
        item.discountPrice = live.price;
        item.regularPrice = live.price;
      }
      if (typeof live.prevPrice === 'number') item.prevPrice = live.prevPrice;
      if (typeof live.priceChange === 'number') item.priceChange = live.priceChange;
      if (live.name && live.name.trim()) item.title = live.name.trim();
      if (live.lastUpdated) item.lastUpdated = live.lastUpdated;
    }
  });
}
