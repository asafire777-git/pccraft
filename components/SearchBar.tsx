'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Sparkles, ExternalLink, Cpu, Gamepad2, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { COMPONENTS_DATA, ComponentItem } from '@/data/components';
import { GAME_PRESETS, GamePreset } from '@/data/presets';
import { getCoupangProductUrl, getCoupangSearchUrl } from '@/lib/affiliate';
import { getOptimizedCompatibilityPreset, CompatibilityPresetResult } from '@/lib/recommendation';

interface SearchBarProps {
  onSelectPreset?: (preset: GamePreset) => void;
  onSelectComponent?: (category: string, item: ComponentItem) => void;
  onBatchSelectComponents?: (components: Record<string, ComponentItem>, reasoning?: CompatibilityPresetResult['reasoning']) => void;
  currentComponents?: Partial<Record<string, ComponentItem>>;
}

const POPULAR_TAGS = [
  { label: '사무·가정용 PC', query: '사무' },
  { label: 'RTX 5060 GAMING OC', query: '5060' },
  { label: '라이젠 7500F', query: '7500F' },
  { label: '배틀그라운드 1군', query: '배틀그라운드' },
  { label: '7800X3D + 5070', query: '7800X3D' },
  { label: 'KLEVV DDR5 32GB', query: 'KLEVV' },
  { label: 'SN850X 1TB', query: 'SN850X' }
];

export default function SearchBar({
  onSelectPreset,
  onSelectComponent,
  onBatchSelectComponents,
  currentComponents
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [autoCompatibilityMode, setAutoCompatibilityMode] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 검색 결과 실시간 필터링
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { presets: [], components: [] };

    // 1. 프리셋 및 타겟 게임 검색
    const matchedPresets = GAME_PRESETS.filter((preset) => {
      return (
        preset.title.toLowerCase().includes(q) ||
        preset.badge.toLowerCase().includes(q) ||
        preset.performanceDescription.toLowerCase().includes(q) ||
        preset.targetGames.some((game) => game.toLowerCase().includes(q))
      );
    });

    // 2. 부품 라이브러리 검색
    const matchedComponents: ComponentItem[] = [];
    Object.values(COMPONENTS_DATA).forEach((items) => {
      items.forEach((item) => {
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesBrand = item.brand.toLowerCase().includes(q);
        const matchesCat = item.categoryName.toLowerCase().includes(q);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchesSpecs = Object.values(item.specs).some((spec) =>
          spec.toLowerCase().includes(q)
        );

        if (matchesName || matchesBrand || matchesCat || matchesTags || matchesSpecs) {
          matchedComponents.push(item);
        }
      });
    });

    return {
      presets: matchedPresets.slice(0, 3),
      components: matchedComponents.slice(0, 6)
    };
  }, [query]);

  const hasResults = results.presets.length > 0 || results.components.length > 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'Enter' && query.trim()) {
      // 엔터 누를 시 쿠팡 실시간 로켓배송 최저가 검색으로 바로 직행
      window.open(getCoupangSearchUrl(query.trim()), '_blank', 'noopener,noreferrer');
      setIsOpen(false);
    }
  };

  const handleTagClick = (tagQuery: string) => {
    setQuery(tagQuery);
    setIsOpen(true);
    inputRef.current?.focus();
  };

  const handlePresetClick = (preset: GamePreset) => {
    if (onSelectPreset) {
      onSelectPreset(preset);
      // 부품 견적 영역으로 스크롤 이동
      const element = document.getElementById('builder-table-section') || document.getElementById('game-selector-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  const handleComponentClick = (comp: ComponentItem) => {
    if (onSelectComponent) {
      onSelectComponent(comp.category, comp);
    }
    setIsOpen(false);
  };

  const handleSmartCpuSelect = (comp: ComponentItem) => {
    const preset = getOptimizedCompatibilityPreset(comp, currentComponents);
    if (onBatchSelectComponents) {
      onBatchSelectComponents(preset.optimizedComponents, preset.reasoning);
    } else if (onSelectComponent) {
      onSelectComponent(comp.category, comp);
    }
    setIsOpen(false);
    // 견적서 영역으로 스크롤 이동
    const element = document.getElementById('builder-table-section') || document.getElementById('price-battle-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto mb-8 z-30">
      {/* 검색창 상단: AI 스마트 호환 진단 & 견적 자동 완성 안내 바 */}
      <div className="mb-2.5 p-2.5 sm:px-3.5 sm:py-2 rounded-2xl bg-gradient-to-r from-cyan-500/15 via-indigo-500/10 to-emerald-500/15 border border-cyan-500/30 dark:border-cyan-500/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-2.5 w-2.5 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          <div className="text-xs">
            <span className="font-extrabold text-cyan-700 dark:text-cyan-300">
              ⚡ AI 스마트 호환 견적 모드:
            </span>{' '}
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              CPU 검색 후 담기 시, <strong className="text-cyan-600 dark:text-cyan-400">호환 보드·DDR램·파워·병목 0% GPU</strong>를 한 번에 자동 세팅합니다.
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAutoCompatibilityMode(!autoCompatibilityMode)}
          className={`shrink-0 px-2.5 py-1 rounded-xl font-bold text-[11px] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm self-end sm:self-center ${
            autoCompatibilityMode
              ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white ring-2 ring-cyan-400/40'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300'
          }`}
          title="CPU 선택 시 호환 부품 자동 추천 모드 켜기/끄기"
        >
          <span>{autoCompatibilityMode ? '⚡ 자동 맞춤 ON' : '단일 CPU만 변경'}</span>
        </button>
      </div>

      {/* 스마트 통합 검색 인풋 바 */}
      <div className="relative flex items-center">
        <div className="absolute left-4 text-cyan-600 dark:text-cyan-400 pointer-events-none">
          <Search className="w-5 h-5" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="원하는 부품(RTX 5060, 7500F, 9800X3D)이나 용도(사무용, 배그, 롤)를 입력하세요..."
          className="w-full pl-12 pr-28 py-3.5 sm:py-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 focus:border-cyan-500 dark:focus:border-cyan-400 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm sm:text-base font-medium shadow-lg shadow-slate-200/50 dark:shadow-none focus:outline-none transition-all duration-200"
        />

        <div className="absolute right-2.5 flex items-center gap-1.5">
          {query && (
            <button
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
              title="검색어 지우기"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <a
            href={getCoupangSearchUrl(query.trim() || '조립컴퓨터')}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-1 shadow-sm transition-all active:scale-95 cursor-pointer"
            title="쿠팡 로켓 최저가 검색"
          >
            <span>검색</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* 인기 검색 태그 */}
      <div className="flex items-center gap-1.5 mt-2.5 px-1 overflow-x-auto no-scrollbar text-xs">
        <span className="text-slate-600 dark:text-slate-300 font-bold shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
          추천 태그:
        </span>
        <div className="flex items-center gap-1.5 flex-nowrap">
          {POPULAR_TAGS.map((tag) => (
            <button
              key={tag.label}
              onClick={() => handleTagClick(tag.query)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium shrink-0 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700/60"
            >
              #{tag.label}
            </button>
          ))}
        </div>
      </div>

      {/* 검색 결과 드롭다운 레이어 */}
      {isOpen && query.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="max-h-[460px] overflow-y-auto p-3 space-y-4">
            {/* 1. 추천 게이밍 프리셋 & 용도 매칭 */}
            {results.presets.length > 0 && (
              <div>
                <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Gamepad2 className="w-3.5 h-3.5 text-cyan-500" />
                  맞춤 게이밍 & 용도별 추천 세팅
                </div>
                <div className="mt-1 space-y-1">
                  {results.presets.map((preset) => (
                    <div
                      key={preset.id}
                      onClick={() => handlePresetClick(preset)}
                      className="group p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                            {preset.title}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 font-semibold">
                            {preset.badge}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          지원 게임: {preset.targetGames.slice(0, 4).join(', ')} • {preset.budgetRange}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 shrink-0 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        견적 적용
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. 하드웨어 부품 매칭 */}
            {results.components.length > 0 && (
              <div>
                <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-500" />
                  매칭된 하드웨어 부품 최저가
                </div>
                <div className="mt-1 space-y-1">
                  {results.components.map((comp) => {
                    const isCpu = comp.category === 'cpu';
                    const coupangUrl = getCoupangProductUrl(comp.id, comp.name, comp.searchKeyword);
                    return (
                      <div
                        key={comp.id}
                        className={`group p-2.5 rounded-xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                          isCpu
                            ? 'bg-gradient-to-r from-cyan-50/80 via-indigo-50/50 to-emerald-50/60 dark:from-cyan-950/30 dark:via-indigo-950/20 dark:to-emerald-950/20 border border-cyan-500/30 shadow-xs'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div
                          className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                          onClick={() => {
                            if (isCpu && autoCompatibilityMode) {
                              handleSmartCpuSelect(comp);
                            } else {
                              handleComponentClick(comp);
                            }
                          }}
                        >
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                              isCpu
                                ? 'bg-cyan-600 text-white'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {comp.categoryName.split(' ')[0]}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                                {comp.name}
                              </span>
                              {comp.socket && (
                                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                                  {comp.socket}
                                </span>
                              )}
                              {isCpu && (
                                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-0.5">
                                  <Zap className="w-2.5 h-2.5" /> 스마트 호환 자동 완성
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                              {comp.price.toLocaleString()}원
                              {comp.inStock ? (
                                <span className="ml-2 text-[10px] text-emerald-600 dark:text-emerald-400 font-sans font-normal inline-flex items-center gap-0.5">
                                  <CheckCircle2 className="w-3 h-3" /> 로켓배송 가능
                                </span>
                              ) : (
                                <span className="ml-2 text-[10px] text-rose-500 font-sans font-normal">
                                  품절임박
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                          {isCpu ? (
                            <>
                              <button
                                onClick={() => handleSmartCpuSelect(comp)}
                                className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 via-indigo-600 to-emerald-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1 cursor-pointer active:scale-95"
                                title="이 CPU에 맞는 메인보드, DDR 메모리, 파워, 최적 GPU까지 일괄 자동 세팅"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>⚡ 호환세트 완성</span>
                              </button>
                              <button
                                onClick={() => handleComponentClick(comp)}
                                className="px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors cursor-pointer"
                                title="다른 부품 유지하고 CPU만 변경"
                              >
                                CPU만 담기
                              </button>
                            </>
                          ) : (
                            onSelectComponent && (
                              <button
                                onClick={() => handleComponentClick(comp)}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                                title="현재 견적에 교체 담기"
                              >
                                견적 담기
                              </button>
                            )
                          )}
                          <a
                            href={coupangUrl}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60 text-xs font-bold flex items-center gap-1 transition-colors"
                            title="쿠팡 로켓배송 최저가 확인"
                          >
                            <span>쿠팡 최저가</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!hasResults && (
              <div className="py-6 text-center text-slate-400 text-xs">
                ‘<span className="text-slate-700 dark:text-slate-200 font-semibold">{query}</span>’ 관련 등록 부품이 없습니다.
                <br />
                아래 버튼을 눌러 쿠팡 실시간 전체 로켓배송 검색 결과를 확인해보세요.
              </div>
            )}
          </div>

          {/* 하단 고정: 쿠팡 전체 실시간 검색 CTA & 공정위 경제적 이해관계 표기 */}
          <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                ‘<strong className="text-slate-800 dark:text-slate-200">{query}</strong>’ 쿠팡 로켓배송 실시간 검색
              </div>
              <a
                href={getCoupangSearchUrl(query.trim())}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all duration-150 shrink-0"
              >
                <span>쿠팡 최저가 결과 보기</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="mt-2 text-[10px] text-slate-400 dark:text-slate-500 text-center leading-tight">
              ※ 본 검색 링크 및 추천 상품을 통한 구매 시 쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 제공받습니다.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
