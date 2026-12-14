import { COMPONENTS_DATA, ComponentItem } from '@/data/components';

export interface CompatibilityPresetResult {
  targetCpu: ComponentItem;
  optimizedComponents: {
    cpu: ComponentItem;
    cooler: ComponentItem;
    motherboard: ComponentItem;
    ram: ComponentItem;
    gpu: ComponentItem;
    ssd: ComponentItem;
    power: ComponentItem;
    case: ComponentItem;
  };
  reasoning: {
    title: string;
    description: string;
    socketSummary: string;
    ramSummary: string;
    gpuSummary: string;
    powerSummary: string;
    coolerSummary: string;
  };
}

function findComponent(category: keyof typeof COMPONENTS_DATA, id: string): ComponentItem {
  const items = COMPONENTS_DATA[category] || [];
  const found = items.find((item) => item.id === id);
  if (found) return found;
  return items[0];
}

/**
 * CPU 선택 시 1군 정석 큐레이션 룰북을 적용하여
 * 소켓 일치 1군 보드 · SK하이닉스 계열 DDR5 · 중상급 1군 GPU · ATX 3.1 정격 파워 · 체급별 쿨러/케이스를 자동 매칭
 */
export function getOptimizedCompatibilityPreset(
  cpu: ComponentItem,
  currentComponents?: Partial<Record<string, ComponentItem>>
): CompatibilityPresetResult {
  const socket = cpu.socket || 'AM5';
  const cpuId = cpu.id;

  let mbId = 'mb-b650m-aorus';
  let ramId = 'ram-ddr5-hynix-32gb';
  let coolerId = 'cooler-dual-air';
  let gpuId = 'gpu-rtx-5060-gigabyte';
  let powerId = 'power-micronics-750w-gold';
  let ssdId = currentComponents?.ssd?.id || 'ssd-wd-black-sn850x-1tb';
  let caseId = currentComponents?.case?.id || 'case-zalman-p30-black';

  let socketSummary = '';
  let ramSummary = '';
  let gpuSummary = '';
  let powerSummary = '';
  let coolerSummary = '';

  // 1. AMD AM4 플랫폼 (5600)
  if (socket === 'AM4') {
    mbId = 'mb-b550m-aorus';
    ramId = 'ram-ddr4-16gb';
    coolerId = 'cooler-basic-air';
    gpuId = 'gpu-rx-7600';
    ssdId = 'ssd-wd-sn5000-1tb';
    powerId = 'power-micronics-600w';
    caseId = 'case-darkflash-drx70';
    socketSummary = 'AM4 1군 정석 GIGABYTE B550M AORUS ELITE (PCIe 4.0)';
    ramSummary = 'AM4 전용 DDR4-3200 16GB 듀얼채널 표준 구성';
    gpuSummary = 'RTX 3050 함정 배제! 사파이어 RX 7600 PULSE(이엠텍 A/S) 매칭';
    powerSummary = '마이크로닉스 600W 80PLUS 실버 ATX 3.1 정격 파워';
    coolerSummary = 'Thermalright Assassin X 120 국민 싱글타워 공랭';
  }
  // 2. AMD AM5 플랫폼 (8500G, 8600G, 7500F, 7600, 9600X, 7700, 9700X, 7800X3D, 9800X3D, 9900X)
  else if (socket === 'AM5') {
    if (cpuId === 'cpu-amd-8500g' || cpuId === 'cpu-amd-8600g') {
      mbId = 'mb-b650m-k-giga';
      ramId = 'ram-ddr5-klevv-16gb';
      coolerId = 'cooler-basic-air';
      gpuId = 'gpu-igpu-integrated';
      ssdId = 'ssd-crucial-p310-500gb';
      powerId = 'power-500w-std';
      caseId = 'case-3rsys-r200';
      socketSummary = 'AM5 실속 정석 GIGABYTE B650M K (4램슬롯)';
      ramSummary = '내장그래픽 대역폭 최적화 SK하이닉스 계열 KLEVV DDR5 16GB 듀얼채널';
      gpuSummary = 'RDNA3 내장그래픽 직결 활용 (외장 GPU 비용·전력 절감)';
      powerSummary = '마이크로닉스 500W 80PLUS 실버 ATX 3.1';
      coolerSummary = '65W 저발열 정숙 싱글타워 공랭 쿨러';
    } else if (cpuId === 'cpu-amd-9800x3d' || cpuId === 'cpu-amd-9900x') {
      mbId = 'mb-x870-tuf';
      ramId = 'ram-ddr5-tcreate-6000';
      coolerId = 'cooler-valkyrie-gl360-black';
      gpuId = 'gpu-rtx-5070ti';
      ssdId = 'ssd-samsung-990pro-1tb';
      powerId = 'power-850w-gold';
      caseId = 'case-antec-flux';
      socketSummary = '플래그십 풀사이즈 ATX ASUS TUF Gaming X870-PLUS WIFI (USB4)';
      ramSummary = '라이젠 황금스펙 TeamGroup T-CREATE 6000MHz CL30 32GB';
      gpuSummary = '1군 중상급 16GB GIGABYTE RTX 5070 Ti GAMING OC';
      powerSummary = '시소닉 NEW FOCUS V4 GX-850 골드 풀모듈러 (10년 보증)';
      coolerSummary = '벤치마크 1티어 발키리 GL360 ARGB 블랙 3열 수냉';
    } else if (cpuId === 'cpu-amd-7800x3d' || cpuId === 'cpu-amd-9700x') {
      mbId = 'mb-b650m-mortar-amd';
      ramId = 'ram-ddr5-hynix-32gb';
      coolerId = 'cooler-thermalright-ps120se';
      gpuId = 'gpu-rtx-5070-msi';
      ssdId = 'ssd-wd-black-sn850x-1tb';
      powerId = 'power-superflower-850w-gold';
      caseId = 'case-darkflash-dlx21';
      socketSummary = '80A SPS 최상급 전원부 MSI MAG B650M 박격포 WIFI';
      ramSummary = 'SK하이닉스 계열 1군 ESSENCORE KLEVV DDR5-5600 32GB';
      gpuSummary = '트라이프로져4 1군 상급기 MSI RTX 5070 게이밍 트리오 OC';
      powerSummary = 'SuperFlower LEADEX VII 850W 골드 풀모듈러 (10년 보증)';
      coolerSummary = '7히트파이프 공랭 끝판왕 Phantom Spirit 120 SE';
    } else if (cpuId === 'cpu-amd-7700' || cpuId === 'cpu-amd-9600x') {
      mbId = 'mb-b650m-aorus';
      ramId = 'ram-ddr5-hynix-32gb';
      coolerId = 'cooler-dual-air';
      gpuId = 'gpu-rtx-5060ti-8gb';
      ssdId = 'ssd-wd-black-sn850x-1tb';
      powerId = 'power-micronics-750w-gold';
      caseId = 'case-zalman-p30-black';
      socketSummary = '12+2+1페이즈 1군 GIGABYTE B650M AORUS ELITE';
      ramSummary = 'SK하이닉스 계열 ESSENCORE KLEVV DDR5-5600 32GB';
      gpuSummary = '3팬 중상급기 GIGABYTE RTX 5060 Ti GAMING OC';
      powerSummary = '마이크로닉스 750W 80PLUS 골드 ATX 3.1';
      coolerSummary = '국민 대장급 공랭 Peerless Assassin 120 SE';
    } else {
      // 7500F, 7600 국민 1군 정석
      mbId = 'mb-b650m-aorus';
      ramId = 'ram-ddr5-hynix-32gb';
      coolerId = 'cooler-dual-air';
      gpuId = 'gpu-rtx-5060-gigabyte';
      ssdId = 'ssd-wd-black-sn850x-1tb';
      powerId = 'power-micronics-750w-gold';
      caseId = 'case-zalman-p30-black';
      socketSummary = '12+2+1페이즈 Dr.MOS 1군 GIGABYTE B650M AORUS ELITE';
      ramSummary = 'SK하이닉스 계열 1군 ESSENCORE KLEVV DDR5-5600 32GB';
      gpuSummary = '3팬 중상급기 GIGABYTE RTX 5060 GAMING OC (하급기 배제)';
      powerSummary = '마이크로닉스 750W 80PLUS 골드 ATX 3.1';
      coolerSummary = 'Thermalright Peerless Assassin 120 SE 듀얼타워 공랭';
    }
  }
  // 3. Intel LGA1700 플랫폼 (14100, 12400F, 14400F, 14600KF)
  else if (socket === 'LGA1700') {
    if (cpuId === 'cpu-intel-14100') {
      mbId = 'mb-h610m-intel';
      ramId = 'ram-ddr4-16gb';
      coolerId = 'cooler-basic-air';
      gpuId = 'gpu-igpu-integrated';
      ssdId = 'ssd-crucial-p310-500gb';
      powerId = 'power-500w-std';
      caseId = 'case-3rsys-r200';
      socketSummary = '사무·가정 정석 ASUS PRIME H610M-K D4';
      ramSummary = 'DDR4-3200 16GB 듀얼채널 안정 표준 구성';
      gpuSummary = '인텔 UHD 730 내장그래픽 활용 (4K 퀵싱크 가속)';
      powerSummary = '마이크로닉스 500W 80PLUS 실버 ATX 3.1';
      coolerSummary = '무소음 수준 싱글타워 공랭 쿨러';
    } else if (cpuId === 'cpu-intel-14600kf') {
      mbId = 'mb-b760m-mortar';
      ramId = 'ram-ddr5-hynix-32gb';
      coolerId = 'cooler-thermalright-ps120se';
      gpuId = 'gpu-rtx-5060ti-8gb';
      ssdId = 'ssd-wd-black-sn850x-1tb';
      powerId = 'power-micronics-750w-gold';
      caseId = 'case-darkflash-dlx21';
      socketSummary = '75A Dr.MOS 전원부 MSI MAG B760M 박격포 II';
      ramSummary = 'SK하이닉스 계열 ESSENCORE KLEVV DDR5-5600 32GB';
      gpuSummary = '3팬 중상급기 GIGABYTE RTX 5060 Ti GAMING OC';
      powerSummary = '마이크로닉스 750W 80PLUS 골드 ATX 3.1';
      coolerSummary = '7히트파이프 공랭 끝판왕 Phantom Spirit 120 SE';
    } else if (cpuId === 'cpu-intel-12400f') {
      mbId = 'mb-h610m-intel';
      ramId = 'ram-ddr4-16gb';
      coolerId = 'cooler-basic-air';
      gpuId = 'gpu-rx-7600';
      ssdId = 'ssd-wd-sn5000-1tb';
      powerId = 'power-micronics-600w';
      caseId = 'case-darkflash-drx70';
      socketSummary = '실속 LGA1700 ASUS PRIME H610M-K D4';
      ramSummary = 'DDR4-3200 16GB 듀얼채널 가성비 구성';
      gpuSummary = '라데온 1군 사파이어 RX 7600 PULSE (이엠텍 A/S)';
      powerSummary = '마이크로닉스 600W 80PLUS 실버 ATX 3.1';
      coolerSummary = 'Thermalright Assassin X 120 국민 싱글타워';
    } else {
      // 14400F
      mbId = 'mb-b760m-intel';
      ramId = 'ram-ddr5-hynix-32gb';
      coolerId = 'cooler-basic-air';
      gpuId = 'gpu-rtx-5060-gigabyte';
      ssdId = 'ssd-wd-black-sn850x-1tb';
      powerId = 'power-micronics-750w-gold';
      caseId = 'case-zalman-p30-black';
      socketSummary = '에즈윈 정품 ASRock B760M Pro RS D5 (M.2 3슬롯)';
      ramSummary = 'SK하이닉스 계열 ESSENCORE KLEVV DDR5-5600 32GB';
      gpuSummary = '3팬 중상급기 GIGABYTE RTX 5060 GAMING OC';
      powerSummary = '마이크로닉스 750W 80PLUS 골드 ATX 3.1';
      coolerSummary = '65W 저발열 CPU에 정숙한 싱글타워 공랭';
    }
  }
  // 4. Intel LGA1851 차세대 플랫폼 (Core Ultra 7 265K)
  else if (socket === 'LGA1851') {
    mbId = 'mb-z890-intel';
    ramId = 'ram-ddr5-hynix-32gb';
    coolerId = 'cooler-valkyrie-gl360-black';
    gpuId = 'gpu-rtx-5070ti';
    ssdId = 'ssd-samsung-990pro-1tb';
    powerId = 'power-850w-gold';
    caseId = 'case-antec-flux';
    socketSummary = '인텔 울트라 200S 전용 ASUS PRIME Z890-P WIFI (ATX)';
    ramSummary = 'SK하이닉스 계열 ESSENCORE KLEVV DDR5-5600 32GB';
    gpuSummary = '1군 중상급 16GB GIGABYTE RTX 5070 Ti GAMING OC';
    powerSummary = '시소닉 NEW FOCUS V4 GX-850 골드 풀모듈러 (10년 보증)';
    coolerSummary = '발키리 GL360 ARGB 블랙 1군 대장 3열 수냉';
  }

  const targetCpu = cpu;
  const motherboard = findComponent('motherboard', mbId);
  const ram = findComponent('ram', ramId);
  const cooler = findComponent('cooler', coolerId);
  const gpu = findComponent('gpu', gpuId);
  const power = findComponent('power', powerId);
  const ssd = findComponent('ssd', ssdId);
  const caseComp = findComponent('case', caseId);

  return {
    targetCpu,
    optimizedComponents: {
      cpu: targetCpu,
      cooler,
      motherboard,
      ram,
      gpu,
      ssd,
      power,
      case: caseComp
    },
    reasoning: {
      title: `${targetCpu.name} 기반 1군 정석 호환 견적 완성`,
      description: `함정·하급 부품을 제외하고 소켓 규격, SK하이닉스 계열 DDR5, 중상급 1군 GPU, ATX 3.1 정격 파워까지 최적 밸런스로 자동 구성했습니다.`,
      socketSummary,
      ramSummary,
      gpuSummary,
      powerSummary,
      coolerSummary
    }
  };
}
