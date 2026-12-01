import { NextResponse } from 'next/server';
import { getGa4LabViewsMap } from '@/lib/ga4';

// 서버 인스턴스 내 실시간 조회수 보정 버퍼 (GA4 배치 반영 전 즉시 +1 체감용)
const liveDeltaMap = new Map<string, number>();

export async function GET() {
  const ga4Map = await getGa4LabViewsMap();
  const merged: Record<string, number> = { ...ga4Map };

  for (const [slug, delta] of liveDeltaMap.entries()) {
    merged[slug] = (merged[slug] || 0) + delta;
  }

  return NextResponse.json(
    { views: merged },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    }
  );
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { slug?: unknown };
    const rawSlug = typeof body?.slug === 'string' ? body.slug.trim() : '';

    if (!rawSlug || rawSlug.length > 120 || !/^[a-z0-9-]+$/i.test(rawSlug)) {
      return NextResponse.json({ error: 'Invalid slug' }, { status: 400 });
    }

    const nextDelta = (liveDeltaMap.get(rawSlug) || 0) + 1;
    liveDeltaMap.set(rawSlug, nextDelta);

    const ga4Map = await getGa4LabViewsMap();
    const totalRealViews = (ga4Map[rawSlug] || 0) + nextDelta;

    return NextResponse.json({
      success: true,
      slug: rawSlug,
      realViews: totalRealViews,
    });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
