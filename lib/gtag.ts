/**
 * Google Analytics 4 (GA4) & 실시간 유저 행동 추적 유틸리티
 */

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-XXXXXXXXXX';

export type AffiliatePlatform = 'coupang' | 'gmarket' | '11st' | 'himart' | 'lotteon';
export type AffiliateZone = 'bar' | 'row' | 'bulk' | 'prebuilt' | 'laptop' | 'game' | 'monitor';

// 페이지뷰 추적
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag && GA_TRACKING_ID) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }

  // 내부 실시간 트래커에도 페이지뷰 전송
  try {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'page_view',
        params: { url },
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
};

// 커스텀 이벤트 추적 (제휴 링크 클릭, 견적 캡처, 프리셋 변경, 로그인 사용자 활동)
export const trackEvent = (action: string, params: Record<string, unknown> = {}) => {
  // 1. Google Analytics 4 전송
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag && GA_TRACKING_ID) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', action, params);
  }

  // 2. 내부 실시간 분석 DB 전송 (관리자 대시보드 즉시 확인용)
  try {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action,
        params,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
};

/**
 * 제휴 링크 클릭 통합 추적기 (A/B 버튼·카피 최적화용)
 * - GA4에서 별도 맞춤 측정기준 설정 없이도 /admin 대시보드에서 쇼핑몰별·영역별 클릭을 즉시 분리 집계할 수 있도록
 *   `affiliate_click` + `click_mall_{platform}` + `click_zone_{zone}` 3개 이벤트를 자동 전송합니다.
 */
export const trackAffiliateClick = ({
  platform,
  zone,
  itemId,
  itemName,
  price,
  category,
}: {
  platform: AffiliatePlatform;
  zone: AffiliateZone;
  itemId?: string;
  itemName?: string;
  price?: number;
  category?: string;
}) => {
  const params: Record<string, unknown> = {
    platform,
    zone,
    ...(itemId ? { item_id: itemId } : {}),
    ...(itemName ? { item_name: itemName } : {}),
    ...(typeof price === 'number' ? { price } : {}),
    ...(category ? { category } : {}),
  };

  // GA4: 총합 + 쇼핑몰별 + 영역별 이벤트 분리 전송
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag && GA_TRACKING_ID) {
    const gtagFn = (window as unknown as { gtag: (...args: unknown[]) => void }).gtag;
    gtagFn('event', 'affiliate_click', params);
    gtagFn('event', `click_mall_${platform}`, params);
    gtagFn('event', `click_zone_${zone}`, params);
  }

  // 내부 실시간 로그 1회 전송
  try {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'affiliate_click',
        params,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
};

// 로그인 사용자 식별 추적
export const setAnalyticsUser = (user: { id?: string | null; email?: string | null; name?: string | null }) => {
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag && GA_TRACKING_ID) {
    if (user.email || user.id) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('set', 'user_properties', {
        user_identifier: user.email || user.name || user.id,
        user_name: user.name,
      });
    }
  }
};
