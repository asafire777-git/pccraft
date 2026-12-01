import type { Metadata } from 'next';
import { ADSENSE_REVIEW_MODE } from '@/lib/config';

export const metadata: Metadata = {
  title: '노트북 & 완본체 PC 큐레이션 | PC-Craft',
  description: '게이밍 노트북, 대학생·사무용 노트북, 브랜드 완본체 데스크톱의 핵심 스펙과 실구매 포인트를 비교해 드립니다.',
  alternates: {
    canonical: 'https://pccraft.kr/laptop',
  },
  robots: ADSENSE_REVIEW_MODE
    ? { index: false, follow: true }
    : { index: true, follow: true },
};

export default function LaptopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
