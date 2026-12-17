import {getPosts,postPath} from '../../../lib/blog';
export const dynamic = 'force-static';
const base = 'https://ramniwas08.github.io';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function GET() {
  const items = getPosts().map(p => `<item><title>${esc(p.title)}</title><link>${base}${postPath(p)}</link><guid>${base}${postPath(p)}</guid><pubDate>${new Date(p.date + 'T00:00:00Z').toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Ramniwas Saharan — Blog</title><link>${base}/blog/</link><description>Engineering notes on Shopify, Flutter and the web.</description><language>en</language>${items}</channel></rss>`, {headers: {'Content-Type': 'application/rss+xml; charset=utf-8'}});
}
