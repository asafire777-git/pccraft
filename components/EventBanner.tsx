'use client';

import React, { useState, useEffect } from 'react';
import { PromoEvent, getActivePromoEvents, getEventRemainingDays } from '@/data/events';
import { trackAffiliateClick } from '@/lib/gtag';
import { Sparkles, ExternalLink, ChevronLeft, ChevronRight, Clock, Tag, X, Copy, Check, Ticket } from 'lucide-react';

export default function EventBanner() {
  const [activeEvents, setActiveEvents] = useState<PromoEvent[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const all = getActivePromoEvents();
    const featured = all.filter((e) => e.featuredInAll);
    setActiveEvents(featured.length > 0 ? featured : all.slice(0, 8));
  }, []);

  // 활성 이벤트가 여러 개일 경우 7초마다 자동 슬라이드
  useEffect(() => {
    if (activeEvents.length <= 1 || isPaused || isDismissed) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeEvents.length);
      setCopiedCode(false);
    }, 7000);
    return () => clearInterval(interval);
  }, [activeEvents.length, isPaused, isDismissed]);

  if (isDismissed || activeEvents.length === 0) {
    return null;
  }

  const current = activeEvents[currentIndex];
  const remaining = getEventRemainingDays(current.endDate);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? activeEvents.length - 1 : prev - 1));
    setCopiedCode(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % activeEvents.length);
    setCopiedCode(false);
  };

  const handleCopyCode = (code: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  // 플랫폼별 브랜드 배지 및 연한 단색 배경 스타일 (가독성을 극대화한 고대비 컬러)
  const platformStyles: Record<string, { badge: string; border: string; bg: string; btn: string }> = {
    coupang: {
      badge: 'bg-cyan-600 text-white border-cyan-400 shadow-sm',
      border: 'border-cyan-200 dark:border-cyan-800/80 hover:border-cyan-400 dark:hover:border-cyan-600',
      bg: 'bg-cyan-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-500/20'
    },
    gmarket: {
      badge: 'bg-emerald-600 text-white border-emerald-400 shadow-sm',
      border: 'border-emerald-200 dark:border-emerald-800/80 hover:border-emerald-400 dark:hover:border-emerald-600',
      bg: 'bg-emerald-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/20'
    },
    lotteon: {
      badge: 'bg-rose-600 text-white border-rose-400 shadow-sm',
      border: 'border-rose-200 dark:border-rose-800/80 hover:border-rose-400 dark:hover:border-rose-600',
      bg: 'bg-rose-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-rose-500/20'
    },
    aliexpress: {
      badge: 'bg-red-600 text-white border-red-400 shadow-sm',
      border: 'border-red-200 dark:border-red-800/80 hover:border-red-400 dark:hover:border-red-600',
      bg: 'bg-red-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-rose-500/20'
    },
    ssg: {
      badge: 'bg-amber-600 text-white border-amber-400 shadow-sm',
      border: 'border-amber-200 dark:border-amber-800/80 hover:border-amber-400 dark:hover:border-amber-600',
      bg: 'bg-amber-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white shadow-amber-500/20'
    },
    '11st': {
      badge: 'bg-red-600 text-white border-red-400 shadow-sm',
      border: 'border-red-200 dark:border-red-800/80 hover:border-red-400 dark:hover:border-red-600',
      bg: 'bg-red-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-red-500/20'
    },
    himart: {
      badge: 'bg-indigo-600 text-white border-indigo-400 shadow-sm',
      border: 'border-indigo-200 dark:border-indigo-800/80 hover:border-indigo-400 dark:hover:border-indigo-600',
      bg: 'bg-indigo-50/80 dark:bg-slate-900/95',
      btn: 'bg-gradient-to-r from-indigo-600 to-blue-700 hover:from-indigo-500 hover:to-blue-600 text-white shadow-indigo-500/20'
    }
  };

  const style = platformStyles[current.platform] || platformStyles.coupang;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mb-6 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
    >
      <div
        className={`relative border ${style.border} ${style.bg} p-4 sm:p-5 backdrop-blur-md rounded-2xl transition-colors`}
      >
        {/* 상단 뱃지 & 마감 카운트다운 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* 플랫폼 태그 */}
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black border ${style.badge}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {current.platformName} • {current.badge}
            </span>

            {/* 마감일 뱃지 */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-800 dark:bg-slate-800 dark:text-rose-300 border border-slate-200 dark:border-slate-700 shadow-xs">
              <Clock className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
              {remaining}
            </span>

            {/* 할인율 뱃지 */}
            {current.discountRate && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-400 text-slate-950 border border-amber-300 shadow-xs">
                <Tag className="w-3.5 h-3.5 text-slate-950" />
                {current.discountRate}
              </span>
            )}

            {/* 쿠폰 안내 뱃지 */}
            {current.couponText && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-100 text-purple-900 dark:bg-purple-950/80 dark:text-purple-200 border border-purple-200 dark:border-purple-800 shadow-xs">
                <Ticket className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                {current.couponText}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            {activeEvents.length > 1 && (
              <span className="text-[11px] font-mono mr-1 font-semibold">
                {currentIndex + 1} / {activeEvents.length}
              </span>
            )}
            <button
              onClick={() => setIsDismissed(true)}
              aria-label="이벤트 배너 닫기"
              className="p-1 rounded-lg hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
              title="배너 닫기"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 이벤트 내용 & 큼직한 배너 이미지 & CTA 버튼 */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 mt-1.5">
          {/* 좌측: 타이틀, 혜택 설명, 쿠폰 복사 & CTA 버튼 */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug truncate" title={current.title}>
              <span>{current.title}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1.5 font-medium flex items-center gap-2 flex-wrap">
              <span>{current.subtitle}</span>
              {current.highlightText && (
                <span className="inline-flex items-center font-bold text-[11px] text-white bg-cyan-600 px-2 py-0.5 rounded-md border border-cyan-400/80 shadow-xs tracking-tight shrink-0">
                  {current.highlightText}
                </span>
              )}
            </p>

            <div className="flex items-center gap-2.5 mt-3 flex-wrap">
              {/* 메인 기획전 직행 링크 */}
              <a
                href={current.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                onClick={() => trackAffiliateClick({ platform: current.platform, zone: 'bar', itemId: current.id, itemName: current.title, category: 'top_banner' })}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md ${style.btn} transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap`}
              >
                <span>🔥 {current.platformName} 특가 보러가기</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* 프로모션 코드 원클릭 복사 버튼 */}
              {current.promoCode && (
                <button
                  onClick={(e) => handleCopyCode(current.promoCode!, e)}
                  className="px-3 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 border border-slate-700 hover:border-amber-400 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-sm whitespace-nowrap"
                  title="할인코드 클립보드 복사"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{copiedCode ? '코드 복사완료!' : `코드: ${current.promoCode}`}</span>
                </button>
              )}

              {/* 좌우 슬라이드 버튼 */}
              {activeEvents.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={prevSlide}
                    aria-label="이전 기획전"
                    className="p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xs transition-colors cursor-pointer"
                    title="이전 기획전"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="다음 기획전"
                    className="p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xs transition-colors cursor-pointer"
                    title="다음 기획전"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 우측: 배너사 기획전 비주얼 */}
          {current.imageUrl && (
            <a
              href={current.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              onClick={() => trackAffiliateClick({ platform: current.platform, zone: 'bar', itemId: current.id, itemName: current.title, category: 'top_banner_img' })}
              className="group/banner-img relative block w-full lg:w-[340px] xl:w-[380px] h-[140px] sm:h-[160px] lg:h-[150px] shrink-0 rounded-xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.99] cursor-pointer bg-slate-950"
              title={`${current.title} 바로가기`}
            >
              <img
                src={current.imageUrl}
                alt={current.imageAlt || current.title}
                fetchPriority={currentIndex === 0 ? 'high' : undefined}
                loading={currentIndex === 0 ? undefined : 'lazy'}
                className="w-full h-full object-cover object-center group-hover/banner-img:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover/banner-img:opacity-100 transition-opacity flex items-end p-2.5">
                <span className="text-[11px] font-bold text-white flex items-center gap-1">
                  <span>{current.platformName} 공식 특가 바로가기</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
              <div className="absolute top-2 right-2 bg-slate-950/85 backdrop-blur-md border border-slate-700/80 px-2 py-0.5 rounded text-[10px] font-bold text-white font-mono shadow-xs flex items-center gap-1">
                <span>{current.platformName} 공식</span>
                <span>🔥</span>
              </div>
            </a>
          )}
        </div>

        {/* 인디케이터 닷 */}
        {activeEvents.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 mt-3.5 pt-2.5 border-t border-slate-200/40 dark:border-slate-800/60">
            {activeEvents.map((evt, idx) => (
              <button
                key={evt.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 bg-cyan-500'
                    : 'w-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
                aria-label={`이벤트 ${idx + 1}번 선택: ${evt.title}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
