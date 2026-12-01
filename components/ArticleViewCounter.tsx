'use client';

import React, { useEffect, useState } from 'react';

interface ArticleViewCounterProps {
  slug: string;
  baseCount: number;
  trackView?: boolean;
  suffix?: string;
}

// 페이지 내 여러 카드가 동시에 마운트되어도 /api/lab/views 요청은 단 1회만 호출하도록 캐시 공유
let sharedViewsPromise: Promise<Record<string, number>> | null = null;
let sharedViewsData: Record<string, number> | null = null;
let sharedViewsFetchedAt = 0;

function fetchAllLabViews(): Promise<Record<string, number>> {
  const now = Date.now();
  if (sharedViewsData && now - sharedViewsFetchedAt < 60_000) {
    return Promise.resolve(sharedViewsData);
  }
  if (!sharedViewsPromise) {
    sharedViewsPromise = fetch('/api/lab/views')
      .then((res) => (res.ok ? res.json() : { views: {} }))
      .then((data: { views?: Record<string, number> }) => {
        sharedViewsData = data.views || {};
        sharedViewsFetchedAt = Date.now();
        sharedViewsPromise = null;
        return sharedViewsData;
      })
      .catch(() => {
        sharedViewsPromise = null;
        return sharedViewsData || {};
      });
  }
  return sharedViewsPromise;
}

export default function ArticleViewCounter({
  slug,
  baseCount,
  trackView = false,
  suffix = '회',
}: ArticleViewCounterProps) {
  const [extraViews, setExtraViews] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;

    fetchAllLabViews().then((viewsMap) => {
      if (cancelled) return;
      const currentReal = viewsMap[slug] || 0;
      setExtraViews(currentReal);

      if (trackView) {
        const storageKey = `pccraft_lab_viewed_${slug}`;
        const alreadyCounted =
          typeof window !== 'undefined' && window.sessionStorage.getItem(storageKey) === '1';

        if (!alreadyCounted) {
          if (typeof window !== 'undefined') {
            window.sessionStorage.setItem(storageKey, '1');
          }
          // 즉시 +1 반영 후 서버 카운터에도 기록
          const optimistic = currentReal + 1;
          setExtraViews(optimistic);
          if (sharedViewsData) {
            sharedViewsData[slug] = optimistic;
          }

          fetch('/api/lab/views', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slug }),
          })
            .then((res) => (res.ok ? res.json() : null))
            .then((data: { realViews?: number } | null) => {
              if (!cancelled && data && typeof data.realViews === 'number') {
                setExtraViews(data.realViews);
                if (sharedViewsData) {
                  sharedViewsData[slug] = data.realViews;
                }
              }
            })
            .catch(() => {});
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [slug, trackView]);

  const total = baseCount + extraViews;
  return <>{total.toLocaleString('ko-KR')}{suffix}</>;
}
