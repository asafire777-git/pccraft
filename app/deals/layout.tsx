import type { Metadata } from 'next';
import { ADSENSE_REVIEW_MODE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'PC 부품 할인 캘린더 & 오픈마켓 특가 일정 | PC-Craft',
  description: '국내 주요 오픈마켓의 PC 부품·게이밍 노트북 월간 할인 행사와 카드사 혜택 일정을 한눈에 확인하세요.',
  alternates: {
    canonical: 'https://pccraft.kr/deals',
  },
  robots: ADSENSE_REVIEW_MODE
    ? { index: false, follow: true }
    : { index: true, follow: true },
};

export default function DealsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
