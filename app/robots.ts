import { MetadataRoute } from 'next';

/**
 * 검색엔진 크롤링 정책 (Google Search Console 최적화)
 *
 * - 백엔드 API(/api/)만 크롤링 차단
 * - /admin, /mypage는 각 layout.tsx의 `noindex, nofollow` 메타 태그로 색인 제외 처리
 *   (robots.txt로 차단 시 구글이 noindex를 읽지 못해 "robots.txt에 의해 차단됨" 경고를 발생시킴)
 * - 쿼리 파라미터(?preset=, ?c=, ?utm_, /_next/image?url= 등)는 차단하지 않고
 *   각 페이지의 <link rel="canonical"> 태그로 정규 URL에 SEO 링크 점수를 안전하게 통합
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pccraft.kr';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
