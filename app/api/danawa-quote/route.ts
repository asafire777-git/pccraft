import { NextRequest, NextResponse } from 'next/server';
import { CUSTOM_DANAWA_PCODES } from '@/lib/affiliate';
import { GAME_PRESETS } from '@/data/presets';
import { CURATED_LAPTOPS } from '@/data/laptops';

export const preferredRegion = 'icn1';

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  Referer: 'https://search.danawa.com/',
};

function getAllowedPcodes(): Set<string> {
  const set = new Set<string>();
  Object.values(CUSTOM_DANAWA_PCODES).forEach((p) => {
    if (p) set.add(p);
  });
  GAME_PRESETS.forEach((preset) => {
    if (preset.recommendedPrebuilt.danawaPcode) {
      set.add(preset.recommendedPrebuilt.danawaPcode);
    }
  });
  CURATED_LAPTOPS.forEach((laptop) => {
    if (laptop.danawaPcode) {
      set.add(laptop.danawaPcode);
    }
  });
  return set;
}

function parseDanawaHtml(html: string): { name: string | null; price: number | null } {
  // 1) 공식 상품명 추출 (<title> 또는 og:title)
  let name: string | null = null;
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleMatch?.[1]) {
    const cleaned = titleMatch[1]
      .replace(/\s*:\s*다나와 가격비교\s*$/i, '')
      .replace(/^\[다나와\]\s*/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (cleaned && cleaned !== '다나와 가격비교' && cleaned.length >= 4) {
      name = cleaned;
    }
  }

  // 2) 최저가 추출 (lowestPrice / minPrice / isLowest / JSON-LD lowPrice)
  let price: number | null = null;
  const candidates = [
    html.match(/["\\]*lowestPrice["\\]*:\s*([0-9]+)/)?.[1],
    html.match(/["\\]*minPrice["\\]*:\s*([0-9]+)/)?.[1],
    html.match(/\\?"isLowest\\?":true[^}]*\\?"price\\?":\\?"([0-9,]+)\\?"/)?.[1]?.replace(/,/g, ''),
    html.match(/"lowPrice"\s*:\s*"?([0-9]+)"?/)?.[1],
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    const val = parseInt(raw, 10);
    if (!isNaN(val) && val >= 5000 && val <= 20000000) {
      price = val;
      break;
    }
  }

  return { name, price };
}

/**
 * 서울 리전(icn1) 전용 다나와 등록 pcode 시세·제품명 조회 API
 * - 자사 카탈로그(부품·완본체·노트북)에 등록된 pcode만 엄격하게 허용(SSRF 원천 차단)
 * - GitHub Actions(해외 IP)에서 다나와 직접 조회가 차단될 때 서울 리전 폴백으로 활용
 */
export async function GET(request: NextRequest) {
  const pcode = request.nextUrl.searchParams.get('pcode')?.trim() || '';

  if (!/^\d{5,12}$/.test(pcode)) {
    return NextResponse.json({ error: 'Invalid pcode' }, { status: 400 });
  }

  const allowed = getAllowedPcodes();
  if (!allowed.has(pcode)) {
    return NextResponse.json({ error: 'Pcode not in catalog allowlist' }, { status: 403 });
  }

  try {
    const res = await fetch(`https://prod.danawa.com/info/?pcode=${pcode}`, {
      headers: FETCH_HEADERS,
      redirect: 'follow',
      cache: 'no-store',
    });

    if (!res.ok) {
      return NextResponse.json(
        { pcode, ok: false, upstreamStatus: res.status },
        { status: 502 }
      );
    }

    const html = await res.text();
    const { name, price } = parseDanawaHtml(html);

    return NextResponse.json(
      {
        pcode,
        ok: Boolean(price),
        name,
        price,
      },
      {
        headers: {
          'Cache-Control': 's-maxage=3600, stale-while-revalidate=600',
        },
      }
    );
  } catch (err) {
    return NextResponse.json(
      { pcode, ok: false, error: err instanceof Error ? err.message : 'Fetch failed' },
      { status: 502 }
    );
  }
}
