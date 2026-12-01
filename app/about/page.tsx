import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { ShieldCheck, Target, BookOpen, Cpu, Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '플랫폼 소개 & 편집·제휴 운영 원칙 | PC-Craft',
  description: 'PC-Craft의 설립 목적, 하드웨어 벤치마크 검증 기준, 실시간 최저가 수집 철학 및 공식 문의 안내입니다.',
  alternates: {
    canonical: 'https://pccraft.kr/about',
  },
  openGraph: {
    title: '플랫폼 소개 & 편집·제휴 운영 원칙 | PC-Craft',
    description: 'PC-Craft의 설립 목적, 편집 검증 원칙 및 공정거래위원회 지침 준수 투명성 정책 안내',
    url: 'https://pccraft.kr/about',
    images: [{ url: 'https://pccraft.kr/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 font-semibold">
          <ArrowLeft className="w-4 h-4" /> 맞춤 견적기로 돌아가기
        </Link>

        <DisclaimerBanner />

        <div className="bg-white dark:bg-slate-900/60 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
          {/* 1. 미션 */}
          <div>
            <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 font-mono tracking-wider uppercase">
              About PC-Craft
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-2 text-slate-900 dark:text-white">
              PC-Craft 서비스 소개 및 편집·운영 원칙
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-3 leading-relaxed">
              PC-Craft(pccraft.kr)는 복잡하고 빠르게 변하는 컴퓨터 부품 시장에서 소비자가 과도한 지출이나 호환성 실패 없이 자신의 용도(게임, 영상 편집, AI 작업, 사무용)에 가장 합리적인 PC를 구성할 수 있도록 돕는 독립 하드웨어 리서치 및 맞춤 견적 가이드 플랫폼입니다.
            </p>
          </div>

          {/* 2. 핵심 가치 4카드 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-lg bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 w-fit mb-3">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">실시간 시세 &amp; 호환성 알고리즘</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                CPU 소켓, 메인보드 칩셋, DDR5 메모리 규격, 파워서플라이 권장 출력, 케이스 그래픽카드 장착 길이를 자동 검증하며 국내 주요 가격비교 데이터를 매일 동기화해 정확한 예산 설계를 지원합니다.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 w-fit mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">독립 하드웨어 랩 심층 리포트</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                제조사의 일방적 홍보 문구를 배제하고, 해상도별 실측 프레임·1% Low 방어력·소비전력·가성비 지수를 기준으로 초보자도 이해하기 쉬운 심층 구매 가이드를 직접 집필합니다.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 w-fit mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">공정위 지침 준수 &amp; 투명성</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                공정거래위원회 추천·보증 심사지침을 준수하여 제휴 링크 및 광고 영역을 명확히 고지합니다. 제휴 수수료 여부는 부품 추천 순위나 벤치마크 평가 결과에 일절 영향을 미치지 않습니다.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
              <div className="p-2.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 w-fit mb-3">
                <Cpu className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">지속적인 데이터 최신화</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                신제품 출시, 단종 부품 교체, 환율 및 메모리·SSD 시세 변동에 맞춰 기존 가이드와 추천 프리셋을 정기적으로 재검증하고 최신화합니다.
              </p>
            </div>
          </div>

          {/* 3. 콘텐츠 편집 기준 */}
          <section className="p-5 sm:p-6 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">콘텐츠 작성 및 검증 원칙</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>실제 구매 기준 우선:</strong> 단순 공식 출시가(MSRP)가 아닌 국내 오픈마켓 실구매가와 A/S 접근성을 기준으로 가성비를 평가합니다.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>호환성·전력 안전성 검증:</strong> 모든 추천 조합은 전원부 발열, 파워 서플라이 순간 피크 전력(ATX 3.1), 쿨러 간섭 여부를 교차 확인합니다.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>오류 제보 즉시 반영:</strong> 부품 가격 오류, 단종 정보, 스펙 오기 제보가 접수되면 확인 즉시 데이터를 수정하고 반영합니다.</span>
              </li>
            </ul>
          </section>

          {/* 4. 운영 주체 및 공식 문의처 */}
          <section className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>운영 주체 및 공식 문의</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                운영팀: <strong>피씨크래프트 (PC-Craft Team)</strong> · 도메인: <strong>pccraft.kr</strong>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                콘텐츠 오류 제보, 저작권·개인정보 문의 및 제휴 상담:{' '}
                <a href="mailto:contact@pccraft.kr" className="text-cyan-600 dark:text-cyan-400 font-bold hover:underline">
                  contact@pccraft.kr
                </a>
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs shrink-0">
              <Link
                href="/privacy"
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
              >
                개인정보처리방침
              </Link>
              <Link
                href="/terms"
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
              >
                이용약관
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
