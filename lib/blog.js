// Blog posts live in content/blog/*.md. The same files are cross-posted to dev.to and Medium,
// so the front matter uses dev.to's keys. A small renderer covers the Markdown the posts use:
// ## headings, paragraphs, - and 1. lists, ``` code fences, tables, `code`, **bold**, *italic* and links.
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content/blog');

function frontMatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return {meta, body: raw.slice(m[0].length)};
}

// Keep published URLs stable and give each translation its own language prefix.
function readPosts(prefix) {
  const dir = path.join(root, prefix);
  return readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('.')).map(f => {
    const {meta, body} = frontMatter(readFileSync(path.join(dir, f), 'utf8'));
    return {prefix, slug: f.replace(/\.md$/, ''), title: meta.title, description: meta.description, date: meta.date, tags: (meta.tags || '').split(',').map(t => t.trim()).filter(Boolean), lang: meta.lang || 'en', cover: (meta.cover_image || '').replace('https://ramniwas.in', ''), coverAlt: meta.cover_alt || '', body};
  }).sort((a, b) => b.date.localeCompare(a.date));
}

// Resolve both editions using the original slug, including the three Hindi originals.
export const allPosts = ['','hi','en'].flatMap(readPosts);
export const getPosts = (lang = 'en') => allPosts.filter(p => p.lang === lang);
// Original posts have no prefix. Translations keep their language in the URL.
export const getPost = (slug, prefix = '') => allPosts.find(p => p.slug === slug && p.prefix === prefix);
export const postPath = p => (p.prefix ? '/' + p.prefix : '') + '/blog/' + p.slug + '/';
// Both editions advertise the same pair of URLs to crawlers and readers.
export function languages(slug) {
  if (!slug) return {en: '/blog/', hi: '/hi/blog/'};
  return Object.fromEntries(allPosts.filter(p => p.slug === slug).map(p => [p.lang, postPath(p)]));
}

// Listing pages: /blog/ is page 1, then /blog/page/2/, /blog/page/3/ ... (same under /hi/).
export const PER_PAGE = 9;
export const pageCount = posts => Math.max(1, Math.ceil(posts.length / PER_PAGE));
export const pageHref = (lang, n) => (lang === 'hi' ? '/hi' : '') + '/blog/' + (n > 1 ? `page/${n}/` : '');
export const pageNumbers = lang => Array.from({length: pageCount(getPosts(lang)) - 1}, (_, i) => i + 2);
// About 200 words a minute, counting Devanagari words the same way as English ones.
export const readingMinutes = p => Math.max(1, Math.round(p.body.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length / 200));

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(text) {
  const codes = [];
  let s = esc(text).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) && !u.includes('ramniwas.in') ? ' rel="noopener"' : ''}>${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

export function renderMarkdown(md) {
  const lines = md.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
      i++;
      out.push(`<pre><code${lang ? ` data-lang="${esc(lang)}"` : ''}>${esc(code.join('\n'))}</code></pre>`);
    } else if (/^#{2,3} /.test(line)) {
      const level = line.startsWith('### ') ? 3 : 2;
      const text = line.replace(/^#+ /, '');
      const id = text.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, '-').replace(/^-|-$/g, '');
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++;
    } else if (line.startsWith('|')) {
      const rows = [];
      for (; i < lines.length && lines[i].startsWith('|'); i++) rows.push(lines[i].slice(1, -1).split('|').map(c => c.trim()));
      const [head, , ...body] = rows;
      out.push(`<div class="post-table"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items = [];
      for (; i < lines.length && /^(- |\d+\. )/.test(lines[i]); i++) items.push(lines[i].replace(/^(- |\d+\. )/, ''));
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
    } else {
      const para = [];
      for (; i < lines.length && lines[i].trim() && !/^(```|#{2,3} |\||- |\d+\. )/.test(lines[i]); i++) para.push(lines[i]);
      out.push(`<p>${inline(para.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}
