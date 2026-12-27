// The root layout renders <html lang="en"> for every page. After the static export,
// mark Hindi pages as lang="hi" so search engines read their language correctly.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {allPosts, postPath, pageNumbers, pageHref} from '../lib/blog.js';

const hindi = ['/hi/', '/hi/blog/', ...pageNumbers('hi').map(n => pageHref('hi', n)), ...allPosts.filter(p => p.lang === 'hi').map(postPath)];
let changed = 0;
for (const route of hindi) {
  const file = 'out' + route + 'index.html';
  if (!existsSync(file)) throw Error('Missing exported Hindi page ' + route);
  const html = readFileSync(file, 'utf8');
  const next = html.replace(/<html lang="en"/, '<html lang="hi"');
  if (next === html && !html.includes('<html lang="hi"')) throw Error('No <html lang> to update in ' + route);
  writeFileSync(file, next);
  changed++;
}
console.log(`Set lang="hi" on ${changed} Hindi pages.`);
