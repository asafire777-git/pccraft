import React from 'react';
import { GAME_PRESETS, GamePreset } from '@/data/presets';
import { COMPONENTS_DATA } from '@/data/components';
import { Briefcase, Gamepad2, Flame, Zap, Crown } from 'lucide-react';

function getPresetLiveTotal(preset: GamePreset): number {
  let sum = 0;
  for (const [cat, compId] of Object.entries(preset.defaultComponentIds)) {
    const found = COMPONENTS_DATA[cat]?.find((c) => c.id === compId);
    if (found) sum += found.price;
  }
  return sum;
}

interface GameSelectorProps {
  selectedPresetId: string;
  onSelectPreset: (preset: GamePreset) => void;
}

const ICONS_MAP: Record<string, React.ReactNode> = {
  Briefcase: <Briefcase className="w-5 h-5 text-sky-500 dark:text-sky-400" />,
  Gamepad2: <Gamepad2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />,
  Flame: <Flame className="w-5 h-5 text-amber-500 dark:text-amber-400" />,
  Zap: <Zap className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />,
  Crown: <Crown className="w-5 h-5 text-purple-500 dark:text-purple-400" />
};

export default function GameSelector({ selectedPresetId, onSelectPreset }: GameSelectorProps) {
  return (
    <section className="mb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            🏆 용도별 1군 정석 PC 맞춤 프리셋 (5단계)
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            함정 부품(하급 쿨러·단종 카드·삼성 DDR5 등)을 전면 배제한 1군 정석 조합을 사무용부터 4K 플래그십까지 원클릭으로 세팅하세요.
          </p>
        </div>
        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold font-mono mt-2 sm:mt-0 whitespace-nowrap">
          ✓ 1군 체급 검증 · 매일 시세 연동
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {GAME_PRESETS.map((preset) => {
          const isSelected = preset.id === selectedPresetId;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-4 rounded-2xl border transition-all duration-200 relative flex flex-col justify-between group cursor-pointer ${
                isSelected
                  ? 'bg-cyan-50/50 dark:bg-slate-900 border-cyan-500 dark:border-cyan-500 shadow-md shadow-cyan-500/10 ring-1 ring-cyan-500/50'
                  : 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50 shrink-0">
                    {ICONS_MAP[preset.iconName]}
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
                      isSelected
                        ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {preset.badge}
                  </span>
                </div>

                <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors leading-snug break-keep">
                  {preset.title}
                </h3>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {preset.performanceDescription}
                </p>

                {/* Target Games Pill List */}
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {preset.targetGames.slice(0, 4).map((game) => (
                    <span
                      key={game}
                      className="text-[10px] bg-slate-100 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-1.5 py-0.5 rounded text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {game}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 dark:text-slate-400">1군 합산가</span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                  {getPresetLiveTotal(preset) > 0
                    ? `${getPresetLiveTotal(preset).toLocaleString()}원`
                    : preset.budgetRange}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
