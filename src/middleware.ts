import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Known aggressive bots and scrapers that cause high request spikes
const BLOCKED_BOT_PATTERNS = [
  /bytespider/i,
  /petalbot/i,
  /amazonbot/i,
  /ahrefsbot/i,
  /semrushbot/i,
  /dotbot/i,
  /mj12bot/i,
  /dataforseobot/i,
  /gptbot/i,
  /chatgpt-user/i,
  /claudebot/i,
  /anthropic-ai/i,
  /ccbot/i,
  /seekport/i,
  /zoominfobot/i,
];

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';

  // Block aggressive scraping bots immediately at edge to stop CDN request overages
  for (const pattern of BLOCKED_BOT_PATTERNS) {
    if (pattern.test(userAgent)) {
      return new NextResponse('Access forbidden for automated crawlers.', { 
        status: 403,
        headers: { 'Content-Type': 'text/plain' },
      });
    }
  }

  // Prevent bot crawl loops and cache-busting queries on product pages
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith('/products/') && search && search.length > 0) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.search = '';
    return NextResponse.redirect(cleanUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Apply to product pages and general pages, exclude static assets
    '/((?!_next/static|_next/image|favicon.ico|icon.png|images/).*)',
  ],
};
