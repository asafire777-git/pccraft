import livePricesData from './live-prices.json';

export interface GamePreset {
  id: string;
  title: string;
  badge: string;
  targetGames: string[];
  performanceDescription: string;
  budgetRange: string;
  iconName: string;
  defaultComponentIds: {
    cpu: string;
    cooler: string;
    motherboard: string;
    ram: string;
    gpu: string;
    ssd: string;
    power: string;
    case: string;
  };
  recommendedPrebuilt: {
    title: string;
    brand: string;
    price: number;
    affiliateUrl: string;
    imageUrl: string;
    pros: string[];
    specsSummary: string;
    danawaPcode?: string;
  };
  aiAnalysis: {
    resolution: string;
    averageFps: Record<string, string>;
    pros: string[];
    cons: string[];
    upgradeAdvice: string;
  };
}

export const GAME_PRESETS: GamePreset[] = [
  {
    id: 'office-home',
    title: '사무·가정용 & 인강·롤',
    badge: '무소음 · 초저전력',
    targetGames: ['엑셀·오피스', '4K 유튜브/넷플릭스', '주식 HTS', '리그오브레전드', '메이플스토리'],
    performanceDescription: '전압 이슈 없는 i3-14100 내장그래픽 + 1군 실버 ATX3.1 파워 + 정숙 메쉬 케이스의 깔끔한 정석 사무용',
    budgetRange: '약 70만 ~ 78만원',
    iconName: 'Briefcase',
    defaultComponentIds: {
      cpu: 'cpu-intel-14100',
      cooler: 'cooler-basic-air',
      motherboard: 'mb-h610m-intel',
      ram: 'ram-ddr4-16gb',
      gpu: 'gpu-igpu-integrated',
      ssd: 'ssd-crucial-p310-500gb',
      power: 'power-500w-std',
      case: 'case-3rsys-r200'
    },
    recommendedPrebuilt: {
      title: '모맨 겜덕피시 사무용 5600GT 어항 (16GB, M.2 512GB)',
      brand: '모맨',
      price: 799000,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=%EC%82%AC%EB%AC%B4%EC%9A%A9+%EC%A1%B0%EB%A6%BDPC+16GB+512GB&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '외장 GPU 거품 없는 정직한 내장그래픽 완본체', '1년 무상 A/S 및 출고 전 테스트 완료'],
      specsSummary: '내장그래픽 6코어 / 16GB RAM / 512GB NVMe SSD / 정격 500W',
      danawaPcode: '94084862'
    },
    aiAnalysis: {
      resolution: 'FHD (1920x1080) 듀얼모니터 · 4K 영상 가속',
      averageFps: {
        '오피스·크롬 다중탭·HTS': '초고속 쾌적 반응',
        '유튜브·넷플릭스 4K HDR': '60 FPS 하드웨어 가속',
        '리그오브레전드 (중옵)': '80~110 FPS',
        '메이플스토리·서든어택': '60+ FPS 원활'
      },
      pros: [
        '가성비 떨어지는 구형 보급 그래픽카드(RTX 3050 6GB 등)를 배제하고 정직하게 내장그래픽으로 구성',
        '60W 초저전력 CPU + 사제 싱글타워 공랭 + 3RSYS 논LED 메쉬 케이스로 도서관급 정숙성',
        '정격 500W 80PLUS 실버 ATX 3.1 파워 탑재로 향후 외장 그래픽카드 추가도 안전'
      ],
      cons: ['배틀그라운드·스팀 3D 고사양 게임은 외장 그래픽카드 추가가 필요'],
      upgradeAdvice: '향후 게이밍 용도로 확장하고 싶을 때 RX 7600 또는 RTX 5060 그래픽카드만 장착하면 즉시 게이밍 PC로 변신합니다.'
    }
  },
  {
    id: 'casual-esports',
    title: '입문 e스포츠 & FHD 게이밍',
    badge: '1군 가성비 추천',
    targetGames: ['발로란트', '리그오브레전드', 'FC온라인', '오버워치2', '배틀그라운드(중옵)'],
    performanceDescription: 'RTX 3050 함정 완전 퇴출! B550M 어로스 + 사파이어 RX 7600 PULSE(1군)로 FHD 144Hz 완벽 방어',
    budgetRange: '약 125만 ~ 135만원',
    iconName: 'Gamepad2',
    defaultComponentIds: {
      cpu: 'cpu-amd-5600',
      cooler: 'cooler-basic-air',
      motherboard: 'mb-b550m-aorus',
      ram: 'ram-ddr4-16gb',
      gpu: 'gpu-rx-7600',
      ssd: 'ssd-wd-sn5000-1tb',
      power: 'power-micronics-600w',
      case: 'case-darkflash-drx70'
    },
    recommendedPrebuilt: {
      title: 'STCOM STAI-V7 (16GB, M.2 512GB)',
      brand: 'STCOM',
      price: 1105440,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=%EB%9D%BC%EC%9D%B4%EC%A0%A0+5600+RX7600+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '라이젠 5600 + RX 7600 8GB 검증 게이밍 조합', 'STCOM 공식 유통사 정품 조립 및 A/S'],
      specsSummary: '라이젠 5600 / RX 7600 8G / 16GB DDR4 / 512GB NVMe / 600W',
      danawaPcode: '75856337'
    },
    aiAnalysis: {
      resolution: 'FHD (1920x1080) 144~180Hz 최적화',
      averageFps: {
        '발로란트 (경쟁전)': '240+ FPS',
        '리그오브레전드 (최상옵)': '240+ FPS',
        '오버워치 2 (높음)': '160+ FPS',
        '배틀그라운드 (국민옵션)': '120~140 FPS'
      },
      pros: [
        '성능 대비 가격이 무너진 RTX 3050 6GB 대신 라데온 1군 사파이어 RX 7600 PULSE(이엠텍 3년 AS) 탑재로 실성능 약 2배 확보',
        'A520 저가 보드 대신 PCIe 4.0·대형 방열판을 갖춘 GIGABYTE B550M AORUS ELITE 1군 보드 채택',
        '전면 USB-C·GPU 지지대 기본 내장 DRX70 메쉬 케이스와 600W 실버 ATX 3.1 파워로 빈틈없는 밸런스'
      ],
      cons: ['AM4 플랫폼 특성상 추후 최신 CPU 업그레이드 시 보드·메모리 동시 교체 필요'],
      upgradeAdvice: '지포스(DLSS 4) 생태계와 향후 업그레이드 확장성까지 고려한다면 바로 옆 [국민 게이밍 & 배틀그라운드] AM5 프리셋을 추천합니다.'
    }
  },
  {
    id: 'mainstream-gaming',
    title: '국민 게이밍 & 배틀그라운드',
    badge: '1군 정석 (BEST)',
    targetGames: ['배틀그라운드(국민옵션)', '오버워치2', '로스트아크', '디아블로4', '팰월드'],
    performanceDescription: '하급기·삼성DDR5 완전 배제! 7500F + B650M 어로스 + 하이닉스 KLEVV + RTX 5060 GAMING OC 3팬 정석',
    budgetRange: '약 220만 ~ 230만원',
    iconName: 'Flame',
    defaultComponentIds: {
      cpu: 'cpu-amd-7500f',
      cooler: 'cooler-dual-air',
      motherboard: 'mb-b650m-aorus',
      ram: 'ram-ddr5-hynix-32gb',
      gpu: 'gpu-rtx-5060-gigabyte',
      ssd: 'ssd-wd-black-sn850x-1tb',
      power: 'power-micronics-750w-gold',
      case: 'case-zalman-p30-black'
    },
    recommendedPrebuilt: {
      title: '마이피씨샵 DIY 게이밍 마스터 7500F RTX5060 (16GB, M.2 500GB)',
      brand: '마이피씨샵',
      price: 1538050,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=%EB%9D%BC%EC%9D%B4%EC%A0%A0+7500F+5060+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '정품 바이오스 세팅 및 번인 테스트 완료', '1년 전국 무상 출장 A/S 기본 포함'],
      specsSummary: '라이젠 7500F / RTX 5060 8G / 16GB DDR5 / 500GB NVMe / 600W',
      danawaPcode: '62160278'
    },
    aiAnalysis: {
      resolution: 'FHD (1920x1080) 풀옵션 180Hz / QHD 입문',
      averageFps: {
        '배틀그라운드 (국민 3트라)': '190~230 FPS',
        '오버워치 2 (최상옵)': '240+ FPS',
        '로스트아크 (카제로스 레이드)': '140+ FPS',
        '디아블로 4 (DLSS 4 품질)': '160+ FPS'
      },
      pros: [
        '하급 2팬(벤투스·윈드포스) 대신 중상급 3팬 GIGABYTE RTX 5060 GAMING OC 탑재로 온도와 팬 소음을 획기적으로 절감',
        '삼성 DDR5 대신 SK하이닉스 계열 ESSENCORE KLEVV 32GB(16GB×2) + DRAM 탑재 WD BLACK SN850X 1TB 1군 조합',
        '12+2+1페이즈 Dr.MOS GIGABYTE B650M AORUS ELITE + 750W 80PLUS 골드 ATX 3.1 + 잘만 P30 원터치 파노라마 완벽 체급 매칭'
      ],
      cons: ['QHD 풀옵션 AAA 대작을 노린다면 12GB 이상 VRAM의 RTX 5070 체급이 더 여유로움'],
      upgradeAdvice: 'AM5 1군 보드(어로스 엘리트)와 750W 골드 파워가 이미 깔려 있어, 향후 7800X3D/9800X3D 및 RTX 5070으로 CPU·GPU만 손쉽게 업그레이드 가능합니다.'
    }
  },
  {
    id: 'high-end-aaa',
    title: '스팀 AAA 대작 & QHD 종결',
    badge: '1군 상급 게이머',
    targetGames: ['몬스터헌터 와일즈', '사이버펑크 2077', '검은신화: 오공', '배그 QHD 240Hz', 'GTA / AAA'],
    performanceDescription: '7800X3D + 박격포 WIFI + MSI RTX 5070 게이밍 트리오(트라이프로져4) + 슈플 850W 골드 풀모듈러 1군 정석',
    budgetRange: '약 330만 ~ 340만원',
    iconName: 'Zap',
    defaultComponentIds: {
      cpu: 'cpu-amd-7800x3d',
      cooler: 'cooler-thermalright-ps120se',
      motherboard: 'mb-b650m-mortar-amd',
      ram: 'ram-ddr5-hynix-32gb',
      gpu: 'gpu-rtx-5070-msi',
      ssd: 'ssd-wd-black-sn850x-1tb',
      power: 'power-superflower-850w-gold',
      case: 'case-darkflash-dlx21'
    },
    recommendedPrebuilt: {
      title: '포유컴퓨터 퍼포먼스PC 30 R7 7800X3D RTX5070 (16GB, M.2 1TB)',
      brand: '포유컴퓨터',
      price: 2523200,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=7800X3D+5070+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '7800X3D + 차세대 RTX 5070 + B850 최신 조합', '1년 전국 무상 출장 A/S 및 정밀 번인 테스트'],
      specsSummary: '라이젠 7800X3D / RTX 5070 12G / B850 / 16GB DDR5 / 1TB NVMe / 800W',
      danawaPcode: '19534361'
    },
    aiAnalysis: {
      resolution: 'QHD (2560x1440) 180~240Hz 풀옵션 종결',
      averageFps: {
        '사이버펑크 2077 (QHD RT울트라 DLSS4)': '130+ FPS',
        '검은신화: 오공 (QHD 시네마틱)': '115+ FPS',
        '몬스터헌터 와일즈 (QHD 높음)': '110+ FPS',
        '배틀그라운드 (QHD 국민옵)': '240+ FPS'
      },
      pros: [
        '3D V-캐시 7800X3D + 80A SPS 전원부 MSI MAG B650M 박격포 WIFI + 7히트파이프 Phantom Spirit 120 SE 공랭 끝판왕 조합',
        '슬림 하급기 대신 MSI 1군 상급기 RTX 5070 게이밍 트리오(트라이프로져4) 채택으로 고부하 시에도 정숙한 온도 유지',
        '브론즈 파워를 배제하고 10년 보증 SuperFlower LEADEX VII 850W 골드 풀모듈러 + 140mm 팬 4개 DLX21 빅미들로 완성'
      ],
      cons: ['4K 네이티브 울트라옵 및 로컬 AI 대형 모델은 16GB VRAM의 RTX 5070 Ti 이상 권장'],
      upgradeAdvice: '850W Cybenetics 플래티넘급 풀모듈러 파워와 빅미들 케이스를 탑재해 추후 RTX 5080·9800X3D로 확장해도 전원·공간이 넉넉합니다.'
    }
  },
  {
    id: 'creator-flagship',
    title: '크리에이터 · AI · 4K 플래그십',
    badge: '1군 최상급 종결',
    targetGames: ['4K UHD 144Hz 풀옵', '프리미어 4K 편집', '블렌더 3D 렌더링', '로컬 AI · LLM'],
    performanceDescription: '9800X3D + ASUS TUF X870 ATX + 6000 CL30 + RTX 5070 Ti GAMING OC 16GB + 시소닉 GX-850 + Antec FLUX',
    budgetRange: '약 485만 ~ 500만원',
    iconName: 'Crown',
    defaultComponentIds: {
      cpu: 'cpu-amd-9800x3d',
      cooler: 'cooler-valkyrie-gl360-black',
      motherboard: 'mb-x870-tuf',
      ram: 'ram-ddr5-tcreate-6000',
      gpu: 'gpu-rtx-5070ti',
      ssd: 'ssd-samsung-990pro-1tb',
      power: 'power-850w-gold',
      case: 'case-antec-flux'
    },
    recommendedPrebuilt: {
      title: '영웅컴퓨터 영웅 울트라게이밍 9800TS R7 9800X3D RTX5070Ti (32GB, M.2 1TB)',
      brand: '영웅컴퓨터',
      price: 3999590,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=9800X3D+5070Ti+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '현존 최강 9800X3D + RTX 5070 Ti 16GB + 32GB DDR5', '정밀 번인 테스트 및 1년 무상 A/S 포함'],
      specsSummary: '라이젠 9800X3D / RTX 5070 Ti 16G / 32GB DDR5 / 1TB NVMe / 850W',
      danawaPcode: '74999351'
    },
    aiAnalysis: {
      resolution: '4K UHD (3840x2160) 144Hz 풀옵션 · 전문 작업',
      averageFps: {
        '사이버펑크 2077 (4K RT울트라 DLSS4)': '100+ FPS',
        '검은신화: 오공 (4K 울트라)': '90+ FPS',
        '프리미어 프로 4K 멀티캠 편집': '실시간 무인코딩 프리뷰',
        '로컬 AI 이미지·LLM 가속': '16GB GDDR7 고속 추론'
      },
      pros: [
        '전압·발열 논란의 14세대 인텔 K를 배제하고 2세대 3D V-캐시 9800X3D + 발키리 GL360 블랙 1군 수냉으로 완벽 냉각',
        '풀사이즈 ATX 보드(ASUS TUF X870-PLUS WIFI · USB4) + 6000MHz CL30 황금스펙 램 + 990 PRO DRAM 탑재 1군 최상급 통일',
        '기가바이트 RTX 5070 Ti GAMING OC 16GB + 시소닉 NEW FOCUS V4 GX-850 + 글로벌 쿨링 1위 Antec FLUX 메쉬 케이스'
      ],
      cons: ['최상급 1군 부품 풀세팅 특성상 400만 원 후반대 프리미엄 예산 필요'],
      upgradeAdvice: '영상 렌더링·3D 작업 비중이 게임보다 높다면 CPU를 [라이젠9 9900X (12코어)]로, 메모리를 [KLEVV 64GB]로 1클릭 교체해 워크스테이션으로 전환할 수 있습니다.'
    }
  }
];

// 다나와 실시간 완본체 제품명·최저가 자동 오버레이 (live-prices.json 기반 매일 1회 동기화)
const livePresets = (livePricesData as { presets?: Record<string, { price?: number; name?: string; lastUpdated?: string }> }).presets;
if (livePresets) {
  GAME_PRESETS.forEach((preset) => {
    const live = livePresets[preset.id];
    if (live) {
      if (typeof live.price === 'number' && live.price > 0) {
        preset.recommendedPrebuilt.price = live.price;
      }
      if (live.name && live.name.trim()) {
        preset.recommendedPrebuilt.title = live.name.trim();
      }
    }
  });
}
