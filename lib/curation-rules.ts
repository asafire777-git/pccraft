/**
 * PC-Craft 1군 정석 큐레이션 룰북 (커뮤니티 검증 기준)
 *
 * - 모든 기본 프리셋은 '1군 정석(tier1)' 이상 위주로 구성 (사무용 입문만 실속 1군 허용)
 * - 함정 부품 영구 차단:
 *   1) RTX 3050 6GB(컷칩/가격왜곡), GTX 1650, 단종 폭등 구형 카드 제외
 *   2) MSI 벤투스/섀도우 · 기가바이트 윈드포스 등 최하급(3군) 방열판 모델 기본 프리셋 제외
 *   3) 삼성전자 DDR5 시금치 램(불량/EXPO 안정성 이슈) 제외 → SK하이닉스 다이 기반 KLEVV/TeamGroup 채택
 *   4) 메인스트림(200만원대) 이상에서 디램리스 SSD · 브론즈 파워 · 저가 보드/케이스 차단
 *   5) 인텔 13·14세대 K버전(발열·전압 열화 이슈) 기본 프리셋 제외
 */

export type ComponentTier = 'flagship' | 'tier1' | 'entry';

export interface TierMeta {
  key: ComponentTier;
  shortLabel: string;
  badgeClass: string;
  description: string;
}

export const TIER_META: Record<ComponentTier, TierMeta> = {
  flagship: {
    key: 'flagship',
    shortLabel: '🏆 1군 최상급',
    badgeClass:
      'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/60',
    description: '플래그십 쿨링·전원부·10년 보증 등 최상위 라인업 (ASUS TUF/ROG, MSI 게이밍트리오/슈프림, 시소닉·슈플, 990 PRO/SN850X 등)',
  },
  tier1: {
    key: 'tier1',
    shortLabel: '✨ 1군 정석',
    badgeClass:
      'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-700/60',
    description: '커뮤니티에서 검증된 중상급 국민 정석 라인업 (기가바이트 GAMING OC·AORUS, MSI 박격포, 이엠텍·사파이어, KLEVV, 마닉 실버/골드 ATX3.1 등)',
  },
  entry: {
    key: 'entry',
    shortLabel: '💡 실속 입문',
    badgeClass:
      'bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700',
    description: '사무·입문 예산에 최적화된 검증 실속 부품 (기본 호환성 및 국내 정식 A/S 보장)',
  },
};

export function getTierMeta(tier?: ComponentTier): TierMeta {
  return TIER_META[tier || 'tier1'];
}
