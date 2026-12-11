import {
  OFFICIAL_PREBUILT_LINK,
  OFFICIAL_COMPONENTS_LINK,
  OFFICIAL_MONITOR_LINK,
  OFFICIAL_GEAR_LINK,
  getGmarketSearchUrl,
  get11stSearchUrl,
  getLotteonSearchUrl,
  getHimartSearchUrl,
} from '@/lib/affiliate';

export type PlatformType = 'coupang' | 'gmarket' | '11st' | 'lotteon' | 'himart';

export interface PromoEvent {
  id: string;
  platform: PlatformType;
  platformName: string;
  title: string;
  subtitle: string;
  badge: string;
  discountRate?: string;
  couponText?: string;
  promoCode?: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  affiliateUrl: string;
  themeColor: 'cyan' | 'purple' | 'amber' | 'emerald' | 'blue' | 'rose' | 'red';
  tag: string;
  highlightText?: string;
  imageUrl?: string;
  imageAlt?: string;
  featuredInAll?: boolean;
}

/**
 * 5대 공식 제휴 플랫폼(쿠팡 · G마켓 · 11번가 · 롯데ON · 롯데하이마트) 실시간 PC & 부품 기획전 DB
 * - 만료 시 메인 페이지로 튕기는 일회성 기획전 URL 대신, 각 쇼핑몰의 최신 통합검색 실시간 랜딩 딥링크를 적용
 * - 검색 잡음(저가 팬·거치대 등)을 원천 차단하는 단일 핵심 하드웨어 키워드만 사용
 * - 각 플랫폼별 4종씩 총 20종 구성으로 풍부한 선택지와 100% 수익 추적 유지
 */
export const PROMO_EVENTS: PromoEvent[] = [
  // =========================================================================
  // 1. 쿠팡 로켓특가 (4종)
  // =========================================================================
  {
    id: 'event-coupang-prebuilt',
    platform: 'coupang',
    platformName: '쿠팡',
    title: '게이밍 조립 PC & 완본체 로켓배송 특가전',
    subtitle: '라이젠 7500F · 7800X3D · RTX 5060/5070 인기 완본체 PC 익일 로켓배송',
    badge: '로켓배송 기획전',
    discountRate: '와우회원 즉시할인',
    couponText: '무료배송 · 30일 간편 반품 보장',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: OFFICIAL_PREBUILT_LINK,
    themeColor: 'rose',
    tag: '조립PC 완본체',
    highlightText: '내일 아침 문 앞 도착',
    imageUrl: '/banners/banner-prebuilt.jpg',
    imageAlt: '쿠팡 게이밍 조립 PC 로켓배송 특가전',
    featuredInAll: true,
  },
  {
    id: 'event-coupang-components',
    platform: 'coupang',
    platformName: '쿠팡',
    title: '조립 PC 핵심 부품 (CPU·GPU·SSD) 로켓 특가',
    subtitle: 'CPU, 메인보드, 그래픽카드, DDR5, SSD 공식 정품 로켓배송 실시간 최저가',
    badge: '컴퓨터 부품관',
    discountRate: '실시간 로켓특가',
    couponText: '개별 배송비 0원 묶음 수령',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: OFFICIAL_COMPONENTS_LINK,
    themeColor: 'blue',
    tag: '핵심 부품',
    highlightText: '공식 정품 로켓배송',
    imageUrl: '/banners/banner-hardware.jpg',
    imageAlt: '쿠팡 조립 PC 핵심 부품 특가전',
    featuredInAll: true,
  },
  {
    id: 'event-coupang-monitor',
    platform: 'coupang',
    platformName: '쿠팡',
    title: '삼성 오디세이 & LG 울트라기어 게이밍 모니터 대전',
    subtitle: '4K OLED · QHD 240Hz 고주사율 게이밍 모니터 무결점 보증 로켓배송 특가',
    badge: '게이밍 모니터',
    discountRate: '와우회원 카드할인',
    couponText: '무이자 할부 & 빠른 교환 지원',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: OFFICIAL_MONITOR_LINK,
    themeColor: 'purple',
    tag: '모니터',
    highlightText: '불량화소 안심 반품',
    imageUrl: '/banners/banner-monitor.jpg',
    imageAlt: '쿠팡 삼성 LG 고주사율 게이밍 모니터',
  },
  {
    id: 'event-coupang-gear',
    platform: 'coupang',
    platformName: '쿠팡',
    title: '로지텍 G & 레이저 게이밍 기어 페스티벌',
    subtitle: '초경량 무선 게이밍 마우스 · 래피드트리거 키보드 · 게이밍 헤드셋 특가',
    badge: '게이밍 기어전',
    discountRate: '주변기기 특가전',
    couponText: '카드사 및 와우 즉시할인 적용',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: OFFICIAL_GEAR_LINK,
    themeColor: 'cyan',
    tag: '주변기기',
    highlightText: '인기 게이밍 기어관',
    imageUrl: '/banners/banner-gear.jpg',
    imageAlt: '쿠팡 게이밍 기어 페스티벌',
  },

  // =========================================================================
  // 2. G마켓 특가전 (4종 — 링크프라이스 딥링크)
  // =========================================================================
  {
    id: 'event-gmarket-prebuilt',
    platform: 'gmarket',
    platformName: 'G마켓',
    title: 'G마켓 RTX 게이밍 조립PC 완본체 실시간 특가',
    subtitle: '배그·로아·스팀 AAA 풀옵션 RTX 탑재 조립컴퓨터 공식 판매처 실시간 최저가',
    badge: '완본체 특가',
    discountRate: '카드 즉시할인 + 쿠폰',
    couponText: '유니버스 클럽 중복 할인 확인',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getGmarketSearchUrl('조립컴퓨터 RTX'),
    themeColor: 'emerald',
    tag: '조립PC 완본체',
    highlightText: '실시간 완본체 매물 직행',
    imageUrl: '/banners/banner-gaming-pc.jpg',
    imageAlt: 'G마켓 RTX 게이밍 조립PC 완본체 특가',
    featuredInAll: true,
  },
  {
    id: 'event-gmarket-gpu',
    platform: 'gmarket',
    platformName: 'G마켓',
    title: 'G마켓 지포스 RTX 5060 · 5070 그래픽카드 공식총판',
    subtitle: '이엠텍 · MSI · 조텍 · 기가바이트 차세대 RTX 50 시리즈 정품 직영 특가',
    badge: '그래픽카드 직영',
    discountRate: '공식총판 즉시할인',
    couponText: '스마일페이 무이자 할부 지원',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getGmarketSearchUrl('지포스 RTX 5060'),
    themeColor: 'emerald',
    tag: '그래픽카드',
    highlightText: '국내 공식 3년 무상 A/S',
    imageUrl: '/banners/banner-hardware.jpg',
    imageAlt: 'G마켓 지포스 RTX 5060 그래픽카드 특가',
    featuredInAll: true,
  },
  {
    id: 'event-gmarket-cpu',
    platform: 'gmarket',
    platformName: 'G마켓',
    title: 'G마켓 AMD 라이젠 7500F · 7800X3D CPU 인기 특가',
    subtitle: '게이밍 가성비 1위 라이젠 7500F부터 끝판왕 X3D 정품 멀티팩 최저가 비교',
    badge: 'CPU 베스트',
    discountRate: '판매자별 쿠폰할인',
    couponText: '공식 유통사 대원CTS·제이씨현 정품',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getGmarketSearchUrl('라이젠 7500F'),
    themeColor: 'emerald',
    tag: 'CPU 프로세서',
    highlightText: '멀티팩 공식 3년 보증',
    imageUrl: '/banners/banner-prebuilt.jpg',
    imageAlt: 'G마켓 AMD 라이젠 CPU 특가',
  },
  {
    id: 'event-gmarket-monitor',
    platform: 'gmarket',
    platformName: 'G마켓',
    title: 'G마켓 고주사율 게이밍 모니터 (144Hz~240Hz) 특가전',
    subtitle: 'LG 울트라기어 · 삼성 오디세이 FHD/QHD Fast-IPS 인기 게이밍 모니터 모음',
    badge: '게이밍 모니터',
    discountRate: '카드 5~7% 즉시할인',
    couponText: '공식 총판 안심 무결점 정책',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getGmarketSearchUrl('게이밍 모니터 144Hz'),
    themeColor: 'emerald',
    tag: '모니터',
    highlightText: 'QHD·FHD 인기 모델 직행',
    imageUrl: '/banners/banner-monitor.jpg',
    imageAlt: 'G마켓 고주사율 게이밍 모니터 특가전',
  },

  // =========================================================================
  // 3. 11번가 슈팅배송 (4종 — 링크프라이스 딥링크 · 정밀 키워드 적용)
  // =========================================================================
  {
    id: 'event-11st-prebuilt',
    platform: '11st',
    platformName: '11번가',
    title: '11번가 게이밍 조립컴퓨터 완본체 실시간 특가전',
    subtitle: '평일 자정 전 주문 익일 도착 슈팅배송 & SK pay 카드 즉시할인 조립PC 모음',
    badge: '완본체 특가',
    discountRate: 'SK pay 카드 즉시할인',
    couponText: '우주패스 중복 쿠폰 적용 가능',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: get11stSearchUrl('조립컴퓨터 게이밍'),
    themeColor: 'red',
    tag: '조립PC 완본체',
    highlightText: '실시간 게이밍PC 직행',
    imageUrl: '/banners/banner-11st-shooting.jpg',
    imageAlt: '11번가 게이밍 조립컴퓨터 완본체 특가전',
    featuredInAll: true,
  },
  {
    id: 'event-11st-gpu',
    platform: '11st',
    platformName: '11번가',
    title: '11번가 지포스 RTX 5060 · 5070 그래픽카드 특가관',
    subtitle: '차세대 블랙웰 RTX 5060 / 5060 Ti / 5070 공식 유통 정품 카드할인 모음',
    badge: '그래픽카드관',
    discountRate: '최대 10% 카드할인',
    couponText: 'SK pay 포인트 추가 적립',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: get11stSearchUrl('지포스 RTX 5060'),
    themeColor: 'red',
    tag: '그래픽카드',
    highlightText: '정품 그래픽카드 직행',
    imageUrl: '/banners/banner-hardware.jpg',
    imageAlt: '11번가 지포스 RTX 5060 그래픽카드 특가관',
  },
  {
    id: 'event-11st-laptop',
    platform: '11st',
    platformName: '11번가',
    title: '11번가 게이밍 노트북 (레노버·HP·ASUS) 슈팅특가',
    subtitle: '레노버 LOQ·리전, HP 빅터스·오멘, ASUS TUF 실시간 특가 및 카드 즉시할인',
    badge: '게이밍 노트북',
    discountRate: '카드사 즉시할인',
    couponText: '월간 십일절 타임딜 혜택 확인',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: get11stSearchUrl('게이밍 노트북'),
    themeColor: 'red',
    tag: '노트북',
    highlightText: '인기 게이밍 랩탑 직행',
    imageUrl: '/banners/banner-gaming-pc.jpg',
    imageAlt: '11번가 게이밍 노트북 특가전',
  },
  {
    id: 'event-11st-ssd',
    platform: '11st',
    platformName: '11번가',
    title: '11번가 삼성 990 PRO · 하이닉스 NVMe SSD 특가',
    subtitle: '조립PC 필수 초고속 Gen4 NVMe SSD 1TB · 2TB 공식 정품 슈팅배송 특가',
    badge: 'SSD · 스토리지',
    discountRate: '슈팅배송 익일도착',
    couponText: '공식 정품 5년 무상 보증',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: get11stSearchUrl('삼성 990 PRO'),
    themeColor: 'red',
    tag: 'SSD 저장장치',
    highlightText: '인기 NVMe SSD 직행',
    imageUrl: '/banners/banner-gear.jpg',
    imageAlt: '11번가 삼성 990 PRO NVMe SSD 특가',
  },

  // =========================================================================
  // 4. 롯데ON 메가딜 (4종 — 만료 기획전 제거 · 실시간 검색 랜딩 100% 직행)
  // =========================================================================
  {
    id: 'event-lotteon-prebuilt',
    platform: 'lotteon',
    platformName: '롯데ON',
    title: '롯데ON 게이밍 조립컴퓨터 & 브랜드 PC 실시간 특가',
    subtitle: '삼성·LG 브랜드 데스크톱부터 게이밍 조립 완본체까지 롯데카드 즉시할인',
    badge: '조립PC 특가',
    discountRate: '카드 최대 7% 할인',
    couponText: 'L.POINT 적립 & 중복 쿠폰 확인',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getLotteonSearchUrl('조립컴퓨터'),
    themeColor: 'red',
    tag: '조립PC 완본체',
    highlightText: '실시간 PC 매물 바로 이동',
    imageUrl: '/banners/banner-lotteon-onshope.jpg',
    imageAlt: '롯데ON 게이밍 조립컴퓨터 특가전',
    featuredInAll: true,
  },
  {
    id: 'event-lotteon-laptop',
    platform: 'lotteon',
    platformName: '롯데ON',
    title: '롯데ON 게이밍 노트북 (레노버·HP·ASUS) 카드할인전',
    subtitle: 'RTX 5060/5070 최신 게이밍 노트북 롯데카드·신한카드 결제 할인 특가',
    badge: '노트북 메가딜',
    discountRate: '최대 7% 카드할인',
    couponText: '디지털 카테고리 쿠폰 중복 확인',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getLotteonSearchUrl('게이밍 노트북'),
    themeColor: 'red',
    tag: '게이밍 노트북',
    highlightText: '인기 노트북 검색 직행',
    imageUrl: '/banners/banner-prebuilt.jpg',
    imageAlt: '롯데ON 게이밍 노트북 카드할인전',
  },
  {
    id: 'event-lotteon-gpu',
    platform: 'lotteon',
    platformName: '롯데ON',
    title: '롯데ON 지포스 RTX 그래픽카드 & 주요 부품 특가',
    subtitle: '지포스 RTX 그래픽카드, CPU, 메인보드 등 고가 단품 카드 즉시할인 혜택',
    badge: '부품 특가관',
    discountRate: '카드 즉시할인',
    couponText: '무이자 할부 + L.POINT 페이백',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getLotteonSearchUrl('지포스 RTX'),
    themeColor: 'red',
    tag: '그래픽카드',
    highlightText: 'RTX 단품 매물 직행',
    imageUrl: '/banners/banner-hardware.jpg',
    imageAlt: '롯데ON 지포스 RTX 그래픽카드 특가',
  },
  {
    id: 'event-lotteon-monitor',
    platform: 'lotteon',
    platformName: '롯데ON',
    title: '롯데ON 삼성·LG 고주사율 게이밍 모니터 모음전',
    subtitle: '27인치 QHD · 32인치 4K 게이밍 모니터 공식 인증점 할인 및 카드 혜택',
    badge: '모니터 특가',
    discountRate: '카드사 5~7% 할인',
    couponText: '대기업 정품 전국 무상 보증',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getLotteonSearchUrl('게이밍 모니터'),
    themeColor: 'red',
    tag: '모니터',
    highlightText: '삼성·LG 모니터 직행',
    imageUrl: '/banners/banner-monitor.jpg',
    imageAlt: '롯데ON 게이밍 모니터 모음전',
  },

  // =========================================================================
  // 5. 롯데하이마트 특가 (4종 — 링크프라이스 딥링크 · 카드 청구할인 특화)
  // =========================================================================
  {
    id: 'event-himart-prebuilt',
    platform: 'himart',
    platformName: '하이마트',
    title: '하이마트 게이밍PC & 대기업 완본체 카드 청구할인',
    subtitle: '100만~300만 원대 고가 PC 결제 시 롯데·현대카드 청구할인 + 전국 매장 A/S 연계',
    badge: '청구할인 특가',
    discountRate: '최대 7~10% 청구할인',
    couponText: '전국 하이마트 오프라인 A/S 접수',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getHimartSearchUrl('게이밍PC'),
    themeColor: 'blue',
    tag: '조립PC 완본체',
    highlightText: '고가 PC 카드할인 최강',
    imageUrl: '/banners/banner-gaming-pc.jpg',
    imageAlt: '하이마트 게이밍PC 카드 청구할인',
    featuredInAll: true,
  },
  {
    id: 'event-himart-laptop',
    platform: 'himart',
    platformName: '하이마트',
    title: '하이마트 게이밍 노트북 (레노버·HP·ASUS) 청구할인전',
    subtitle: '노트북 결제 시 10만~15만 원 청구할인 + 장기 무이자 할부로 부담 최소화',
    badge: '노트북 청구할인',
    discountRate: '롯데·현대카드 최대 7%',
    couponText: 'L.PAY 결제 시 L.POINT 추가 적립',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getHimartSearchUrl('게이밍 노트북'),
    themeColor: 'blue',
    tag: '게이밍 노트북',
    highlightText: '카드 청구할인 10만원+ 절약',
    imageUrl: '/banners/banner-prebuilt.jpg',
    imageAlt: '하이마트 게이밍 노트북 청구할인전',
    featuredInAll: true,
  },
  {
    id: 'event-himart-monitor',
    platform: 'himart',
    platformName: '하이마트',
    title: '하이마트 삼성 오디세이 · LG 울트라기어 모니터 특가',
    subtitle: '대기업 공식 정품 게이밍 모니터 카드 청구할인 & 전국 매장 안심 보증',
    badge: '모니터 특가',
    discountRate: '카드 5~7% 청구할인',
    couponText: '공식 정품 · 장기 무이자 할부',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getHimartSearchUrl('게이밍 모니터'),
    themeColor: 'blue',
    tag: '모니터',
    highlightText: '대기업 정품 모니터 직행',
    imageUrl: '/banners/banner-monitor.jpg',
    imageAlt: '하이마트 삼성 LG 게이밍 모니터 특가',
  },
  {
    id: 'event-himart-gear',
    platform: 'himart',
    platformName: '하이마트',
    title: '하이마트 로지텍 · 레이저 게이밍 키보드·마우스 특가',
    subtitle: '기계식 키보드, 무선 게이밍 마우스, 게이밍 헤드셋 공식 정품 특가 모음',
    badge: '게이밍 기어',
    discountRate: '카드 즉시/청구할인',
    couponText: '정품 국내 A/S 보장',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    affiliateUrl: getHimartSearchUrl('게이밍 키보드'),
    themeColor: 'blue',
    tag: '주변기기',
    highlightText: '정품 게이밍 기어 직행',
    imageUrl: '/banners/banner-gear.jpg',
    imageAlt: '하이마트 게이밍 키보드 마우스 특가',
  },
];

/**
 * 오늘 날짜 기준 유효한 활성 이벤트만 필터링하여 반환
 */
export function getActivePromoEvents(platformFilter?: PlatformType | 'all'): PromoEvent[] {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  return PROMO_EVENTS.filter((event) => {
    const isDateValid = todayStr >= event.startDate && todayStr <= event.endDate;
    if (!isDateValid) return false;
    if (!platformFilter || platformFilter === 'all') return true;
    return event.platform === platformFilter;
  });
}

/**
 * 남은 일수(D-Day) 계산 함수
 */
export function getEventRemainingDays(endDateStr: string): string {
  const today = new Date();
  const end = new Date(endDateStr);
  const diffTime = end.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return '오늘 마감';
  if (diffDays <= 14) return `마감 D-${diffDays}`;
  return '상시 진행';
}
