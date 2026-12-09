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
    id: 'casual-esports',
    title: '가성비 e스포츠 게이밍',
    badge: '입문/가성비 추천',
    targetGames: ['리그오브레전드', '발로란트', 'FC온라인(피파)', '메이플스토리', '서든어택'],
    performanceDescription: 'FHD 해상도에서 144Hz 고주사율 완벽 방어. 2026 실속 세팅',
    budgetRange: '약 79만 ~ 85만원',
    iconName: 'Gamepad2',
    defaultComponentIds: {
      cpu: 'cpu-amd-5600',
      cooler: 'cooler-basic-air',
      motherboard: 'mb-a520m',
      ram: 'ram-ddr4-16gb',
      gpu: 'gpu-rtx-3050-6gb',
      ssd: 'ssd-samsung-990evo-plus-1tb',
      power: 'power-500w-std',
      case: 'case-darkflash-dk200'
    },
    recommendedPrebuilt: {
      title: '포유컴퓨터 퍼포먼스PC 49 R5 5600 RTX3050 (16GB, M.2 500GB)',
      brand: '포유컴퓨터',
      price: 988000,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=%EB%9D%BC%EC%9D%B4%EC%A0%A0+5600+3050+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '1년 전국 무상 출장 방문 AS', 'FHD e스포츠 완벽 방어'],
      specsSummary: '라이젠 5600 / RTX 3050 6G / 16GB DDR4 / 500GB NVMe / 600W',
      danawaPcode: '27674522'
    },
    aiAnalysis: {
      resolution: 'FHD (1920x1080) 최적화',
      averageFps: {
        '리그오브레전드 (최상옵)': '200+ FPS',
        '발로란트 (경쟁전)': '180+ FPS',
        'FC 온라인 (피파)': '120 FPS 방어',
        '오버워치 2 (중옵)': '100 FPS'
      },
      pros: ['전력 소모가 적어 전기세 부담 없음', '초보자도 무난하게 시작할 수 있는 저렴한 진입 장벽'],
      cons: ['스팀 AAA 대작(사이버펑크, 팰월드 등) 구동 시 옵션 타협 필요'],
      upgradeAdvice: '향후 배그나 고사양 게임으로 넘어가고 싶을 때 그래픽카드만 RTX 4060으로 교체하면 전원 교체 없이 즉시 업그레이드 가능합니다.'
    }
  },
  {
    id: 'mainstream-gaming',
    title: '국민 게이밍 & 배틀그라운드',
    badge: '가장 많은 선택 (BEST)',
    targetGames: ['배틀그라운드(국민옵션)', '오버워치2', '로스트아크', '디아블로4', '팰월드'],
    performanceDescription: 'FHD 풀옵션 & QHD 100Hz 진입. 2026 차세대 DDR5 플랫폼과 최신 지포스 RTX 5060 구성',
    budgetRange: '약 170만 ~ 185만원',
    iconName: 'Flame',
    defaultComponentIds: {
      cpu: 'cpu-amd-7500f',
      cooler: 'cooler-basic-air',
      motherboard: 'mb-b650m-k',
      ram: 'ram-ddr5-32gb',
      gpu: 'gpu-rtx-5060-gigabyte',
      ssd: 'ssd-samsung-990evo-plus-1tb',
      power: 'power-700w-bronze',
      case: 'case-darkflash-dk200'
    },
    recommendedPrebuilt: {
      title: '마이피씨샵 DIY 게이밍 마스터 7500F RTX5060 (16GB, M.2 500GB)',
      brand: '마이피씨샵',
      price: 1538560,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=%EB%9D%BC%EC%9D%B4%EC%A0%A0+7500F+5060+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', '정품 바이오스 세팅 및 번인 테스트 완료', '1년 전국 무상 출장 A/S 기본 포함'],
      specsSummary: '라이젠 7500F / RTX 5060 8G / 16GB DDR5 / 500GB NVMe / 600W',
      danawaPcode: '62160278'
    },
    aiAnalysis: {
      resolution: 'FHD (1920x1080) 풀옵션 / QHD 타협 가능',
      averageFps: {
        '배틀그라운드 (국민 3트라)': '180~220 FPS',
        '오버워치 2 (최상옵)': '200+ FPS',
        '로스트아크 (카제로스 레이드)': '130+ FPS',
        '디아블로 4 (DLSS3 품질)': '140+ FPS'
      },
      pros: ['에이다 러브레이스 아키텍처 및 DLSS 3 탑재로 FHD 전 게임 압도적 프레임', 'AM5 소켓 지원으로 2027년까지 CPU만 교체 가능'],
      cons: ['4K 해상도 모니터 유저에게는 VRAM(8GB) 대역폭 한계'],
      upgradeAdvice: '모니터를 QHD 144Hz~240Hz로 변경할 예정이라면 그래픽카드를 RTX 4070 SUPER로 한 체급 올리는 것을 추천합니다.'
    }
  },
  {
    id: 'high-end-aaa',
    title: '스팀 AAA 대작 & QHD 종결',
    badge: '하드코어 게이머',
    targetGames: ['사이버펑크 2077', '검은신화: 오공', '몬스터헌터 와일즈', '엘든링', '호그와트 레거시'],
    performanceDescription: 'QHD 144Hz 풀옵션 & 레이트레이싱 완벽 지원. 현존 게이밍 최강 CPU 7800X3D + 차세대 RTX 5070',
    budgetRange: '약 275만 ~ 300만원',
    iconName: 'Zap',
    defaultComponentIds: {
      cpu: 'cpu-amd-7800x3d',
      cooler: 'cooler-dual-air',
      motherboard: 'mb-b650m-k',
      ram: 'ram-ddr5-32gb',
      gpu: 'gpu-rtx-5070-emtek',
      ssd: 'ssd-samsung-990evo-plus-1tb',
      power: 'power-700w-bronze',
      case: 'case-aquarium-panoramic'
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
      resolution: 'QHD (2560x1440) 풀옵션 종결 / 4K 고화질',
      averageFps: {
        '사이버펑크 2077 (QHD RT울트라)': '110+ FPS (DLSS3)',
        '검은신화: 오공 (QHD 시네마틱)': '105+ FPS',
        '배틀그라운드 (QHD 올울트라)': '240+ FPS',
        '엘든링 (풀옵션)': '60 FPS 완전방어 (락 해제 시 130+)'
      },
      pros: ['3D V-Cache와 4070 SUPER 조합으로 대규모 교전 시 최저 프레임 드랍 전무', '어항케이스로 인테리어 효과 극대화'],
      cons: ['초기 투자 비용이 200만원 중후반대 형성'],
      upgradeAdvice: '정격 파워를 700~850W로 넉넉하게 탑재하여 향후 추가 업그레이드도 여유롭습니다.'
    }
  },
  {
    id: 'creator-flagship',
    title: '크리에이터 & 4K 플래그십',
    badge: '전문가 / 4K 풀옵션',
    targetGames: ['4K UHD 전 게임', 'AI 스테이블디퓨전', '프리미어 4K 컷편집', '블렌더 3D 렌더링'],
    performanceDescription: '4K 모니터 풀옵션 + 영상편집/원컴 4K 방송을 위한 끝판왕 워크스테이션 (RTX 5070 Ti 16GB)',
    budgetRange: '약 450만 ~ 480만원',
    iconName: 'Crown',
    defaultComponentIds: {
      cpu: 'cpu-intel-14700k',
      cooler: 'cooler-liquid-360',
      motherboard: 'mb-b760m-mortar',
      ram: 'ram-ddr5-32gb',
      gpu: 'gpu-rtx-5070ti',
      ssd: 'ssd-hynix-p41-1tb',
      power: 'power-850w-gold',
      case: 'case-aquarium-panoramic'
    },
    recommendedPrebuilt: {
      title: '리메이드컴퓨터 P47K5T (16GB, M.2 1TB)',
      brand: '리메이드컴퓨터',
      price: 3608390,
      affiliateUrl: 'https://link.coupang.com/re/AFFSRP?pageKey=14700KF+5070Ti+%EC%A1%B0%EB%A6%BDPC&lptag=AF5322745&subid=pccraft',
      imageUrl: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop&q=60',
      pros: ['다나와 정식 등록 실매물 1:1 가격 연동', 'i7-14700KF + RTX 5070 Ti 16GB VRAM + Z790 보드', '800W 정격 파워 & 1년 출장 A/S 지원'],
      specsSummary: '인텔 i7-14700KF / RTX 5070 Ti 16G / Z790 / 16GB DDR5 / 1TB NVMe / 800W',
      danawaPcode: '90697793'
    },
    aiAnalysis: {
      resolution: '4K UHD (3840x2160) 및 듀얼/트리플 모니터',
      averageFps: {
        '사이버펑크 2077 (4K 풀옵션)': '85+ FPS',
        '검은신화: 오공 (4K 울트라)': '80+ FPS',
        '프리미어 프로 4K 타임라인': '무인코딩 실시간 렌더링',
        '스테이블 디퓨전 이미지 생성': '이미지 1장당 1.5초'
      },
      pros: ['16GB VRAM으로 4K 고화질 텍스처 및 로컬 LLM, 이미지 생성 AI 구동 최적', '10년 보증 골드 파워 탑재'],
      cons: ['시스템 무게와 부피가 크며 고전력 소비'],
      upgradeAdvice: '영상 작업을 장시간 한다면 RAM을 추후 64GB로 확장하면 더욱 쾌적해집니다.'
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
