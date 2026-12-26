// Pull Google Search Console data: what people searched, which pages they landed on,
// which countries and devices they used, and where rankings are close to page one.
// Reports are written to reports/ (gitignored, because this repository is public).
//
// Setup once: create a Google Cloud service account, enable the "Google Search Console API",
// download its JSON key as gsc-key.json in the project root, and add the service account's
// email as a user (Restricted is enough) in Search Console > Settings > Users and permissions.
//
// Usage: npm run seo:report            (last 28 days)
//        npm run seo:report -- 90      (last 90 days)
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {createSign} from 'node:crypto';

const keyFile = process.env.GSC_KEY_FILE || 'gsc-key.json';
const site = process.env.GSC_SITE || 'https://ramniwas08.github.io/';
const days = Number(process.argv[2]) || 28;

if (!existsSync(keyFile)) {
  console.error(`Missing ${keyFile}. See the setup steps at the top of scripts/gsc-report.mjs.`);
  process.exit(1);
}
const key = JSON.parse(readFileSync(keyFile, 'utf8'));

const b64 = v => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url');

async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = b64({alg: 'RS256', typ: 'JWT'}) + '.' + b64({
    iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  });
  const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + signature}),
  });
  const body = await res.json();
  if (!res.ok) throw Error('Google sign-in failed: ' + (body.error_description || body.error));
  return body.access_token;
}

// Search Console data lags by about two days.
const day = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const endDate = day(2), startDate = day(days + 1);

async function query(token, dimensions, rowLimit = 250) {
  const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: 'POST', headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'},
    body: JSON.stringify({startDate, endDate, dimensions, rowLimit, dataState: 'all'}),
  });
  const body = await res.json();
  if (!res.ok) {
    const hint = res.status === 403 ? ` Add ${key.client_email} as a user of ${site} in Search Console.` : '';
    throw Error(`Search Console ${res.status}: ${body.error?.message}.${hint}`);
  }
  return (body.rows || []).map(r => ({keys: r.keys, clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position}));
}

const pct = v => (v * 100).toFixed(1) + '%';
const pos = v => v.toFixed(1);
const short = u => u.replace(site.replace(/\/$/, ''), '') || '/';
const cell = s => String(s).replace(/\|/g, '\\|');

function table(rows, headers, pick, limit = 25) {
  if (!rows.length) return '_No data yet._\n';
  return [`| ${headers.join(' | ')} |`, `|${headers.map(() => '---').join('|')}|`,
    ...rows.slice(0, limit).map(r => `| ${pick(r).map(cell).join(' | ')} |`)].join('\n') + '\n';
}

function csv(rows, names) {
  const q = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v;
  return [[...names, 'clicks', 'impressions', 'ctr', 'position'].join(','),
    ...rows.map(r => [...r.keys, r.clicks, r.impressions, r.ctr.toFixed(4), r.position.toFixed(2)].map(q).join(','))].join('\n') + '\n';
}

const token = await accessToken();
const [queries, pages, countries, devices, queryPages, dates] = await Promise.all([
  query(token, ['query'], 1000), query(token, ['page'], 500), query(token, ['country'], 50),
  query(token, ['device'], 10), query(token, ['query', 'page'], 1000), query(token, ['date'], 500),
]);

const total = dates.reduce((a, r) => ({clicks: a.clicks + r.clicks, impressions: a.impressions + r.impressions}), {clicks: 0, impressions: 0});
// Page two (positions 8-20) with real impressions: the quickest wins.
const nearTop = queries.filter(r => r.position >= 8 && r.position <= 20 && r.impressions >= 5).sort((a, b) => b.impressions - a.impressions);
// Already ranking well, but few people click: improve the title and description.
const lowCtr = queries.filter(r => r.position <= 7 && r.impressions >= 20 && r.ctr < 0.03).sort((a, b) => b.impressions - a.impressions);

const stamp = new Date().toISOString().slice(0, 10);
const dir = 'reports';
mkdirSync(dir, {recursive: true});
const md = `# Search Console report: ${site}

Period: ${startDate} to ${endDate} (${days} days). Generated ${stamp}.

**${total.clicks} clicks · ${total.impressions} impressions · ${queries.length} different searches · ${pages.length} pages shown in Google**

## Top searches (what people typed)
${table([...queries].sort((a, b) => b.impressions - a.impressions), ['Search', 'Clicks', 'Impressions', 'CTR', 'Avg position'], r => [r.keys[0], r.clicks, r.impressions, pct(r.ctr), pos(r.position)], 50)}
## Almost on page one (positions 8–20): push these
${table(nearTop, ['Search', 'Impressions', 'Avg position'], r => [r.keys[0], r.impressions, pos(r.position)])}
## Ranking but not clicked: rewrite title and description
${table(lowCtr, ['Search', 'Impressions', 'CTR', 'Avg position'], r => [r.keys[0], r.impressions, pct(r.ctr), pos(r.position)])}
## Pages in Google
${table([...pages].sort((a, b) => b.impressions - a.impressions), ['Page', 'Clicks', 'Impressions', 'Avg position'], r => [short(r.keys[0]), r.clicks, r.impressions, pos(r.position)], 40)}
## Which search led to which page
${table([...queryPages].sort((a, b) => b.impressions - a.impressions), ['Search', 'Page', 'Impressions', 'Avg position'], r => [r.keys[0], short(r.keys[1]), r.impressions, pos(r.position)], 40)}
## Countries
${table(countries, ['Country', 'Clicks', 'Impressions'], r => [r.keys[0].toUpperCase(), r.clicks, r.impressions], 20)}
## Devices
${table(devices, ['Device', 'Clicks', 'Impressions', 'Avg position'], r => [r.keys[0], r.clicks, r.impressions, pos(r.position)], 5)}`;

writeFileSync(`${dir}/gsc-${stamp}.md`, md);
writeFileSync(`${dir}/gsc-${stamp}-queries.csv`, csv(queries, ['query']));
writeFileSync(`${dir}/gsc-${stamp}-pages.csv`, csv(pages, ['page']));
writeFileSync(`${dir}/gsc-${stamp}-query-pages.csv`, csv(queryPages, ['query', 'page']));
console.log(`${total.clicks} clicks, ${total.impressions} impressions, ${queries.length} searches. Report: ${dir}/gsc-${stamp}.md`);
