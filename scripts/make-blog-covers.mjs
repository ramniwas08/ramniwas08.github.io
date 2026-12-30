// Builds the 1200x675 cover image for each blog post from real app screenshots and
// simple flat diagrams of what the post explains. Run locally with `node scripts/make-blog-covers.mjs`;
// the WebP files in public/blog/covers/ are committed, so the deploy does not need to run it.
import {readFileSync, mkdirSync} from 'node:fs';
import sharp from 'sharp';

const W = 1200, H = 675;
const out = 'public/blog/covers/';
mkdirSync(out, {recursive: true});

const ink = '#11110f', muted = '#6b6b63', line = '#d9d8d0';
const tints = {blue: '#e4ebfa', green: '#e3f0e7', violet: '#ece6f8', amber: '#f6ebdc', grey: '#ebeae4'};
const accents = {blue: '#2557d6', green: '#1f7a4a', violet: '#6a45c9', amber: '#b4641c', grey: ink};
const sans = "Helvetica Neue, Helvetica, Arial, sans-serif";
const mono = "Menlo, Monaco, monospace";
const deva = "Kohinoor Devanagari, Devanagari Sangam MN, sans-serif";

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dataUri = file => `data:image/jpeg;base64,${readFileSync(file).toString('base64')}`;
const text = (x, y, s, {size = 22, weight = 500, fill = ink, family = sans, anchor = 'start'} = {}) =>
  `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const box = (x, y, w, h, {fill = '#fff', stroke = line, r = 18, sw = 2} = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const arrow = (x1, y1, x2, y2, color = ink) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3"/><path d="M${x2} ${y2} l-12 -7 v14 z" fill="${color}" transform="rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI} ${x2} ${y2})"/>`;

// A store screenshot as a flat rounded card (the screenshots already show the app full screen).
let clipId = 0;
function phone(x, y, w, file) {
  const h = Math.round(w * 2.16), id = 'c' + clipId++;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/></clipPath>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fff"/>
    <image href="${dataUri(file)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="none" stroke="${line}" stroke-width="2"/>`;
}
function icon(x, y, s, file) {
  const id = 'c' + clipId++;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.22}"/></clipPath>
    <image href="${dataUri(file)}" x="${x}" y="${y}" width="${s}" height="${s}" clip-path="url(#${id})"/>
    <rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.22}" fill="none" stroke="${line}" stroke-width="2"/>`;
}

// Flat page: one tint edge to edge, topic label top left, site name bottom left. No gradients.
function frame(tone, label, body, {family = mono} = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${tints[tone]}"/>
    ${text(76, 96, label, {size: 20, weight: 600, family, fill: accents[tone]})}
    ${text(76, H - 72, 'ramniwas.in', {size: 18, family: mono, fill: muted})}
    ${body}
  </svg>`;
}

function schoolGrid(items, family) {
  const roles = family === deva ? ['अभिभावक', 'टीचर', 'एडमिन'] : ['Parent', 'Teacher', 'Admin'];
  return items.map((t, i) => box(170 + (i % 3) * 230, 150 + Math.floor(i / 3) * 170, 206, 140) +
      box(194 + (i % 3) * 230, 174 + Math.floor(i / 3) * 170, 44, 44, {fill: accents.green, stroke: 'none', r: 12}) +
      text(194 + (i % 3) * 230, 262 + Math.floor(i / 3) * 170, t, {size: 24, weight: 600, family})).join('') +
    roles.map((r, i) => box(890, 170 + i * 100, 170, 64, {r: 32}) + text(975, 211 + i * 100, r, {size: 22, family, anchor: 'middle'})).join('');
}

const A = 'public/apps/', S = 'public/store-assets/';
const covers = {
  'ai-search-chatgpt-perplexity-google-ai-mode': ['violet', 'SEO · AI SEARCH', `
    ${box(330, 140, 600, 400)}
    ${text(370, 200, 'app developer in Sardarshahar', {size: 26, weight: 600})}
    ${box(370, 230, 520, 2, {fill: line, stroke: 'none', r: 0, sw: 0})}
    ${text(370, 280, 'AI answer', {size: 16, family: mono, fill: muted})}
    ${box(370, 300, 520, 70, {fill: tints.violet, stroke: 'none', r: 12})}
    ${text(394, 344, '1. Ramniwas Saharan · ramniwas.in', {size: 24, weight: 600, fill: accents.violet})}
    ${box(370, 390, 400, 18, {fill: '#eeede8', stroke: 'none', r: 9})}${box(370, 424, 470, 18, {fill: '#eeede8', stroke: 'none', r: 9})}${box(370, 458, 330, 18, {fill: '#eeede8', stroke: 'none', r: 9})}
    ${['ChatGPT', 'Perplexity', 'Google AI Mode', 'Bing'].map((s, i) => box(330 + i * 152, 568, 140, 44, {r: 22}) + text(400 + i * 152, 597, s, {size: 16, anchor: 'middle'})).join('')}`],
  'app-banwane-ka-kharcha': ['blue', 'ANDROID · IPHONE ऐप', `
    ${phone(170, 120, 190, A + 'tapcardo-1.jpg')}${phone(400, 150, 190, A + 'watchcoins-1.jpg')}
    ${box(660, 150, 460, 360)}
    ${text(700, 210, 'स्टोर फ़ीस', {size: 30, weight: 700, family: deva})}
    ${text(700, 280, 'Google Play', {size: 24})}${text(1080, 280, '$25 एक बार', {size: 24, weight: 700, family: deva, anchor: 'end'})}
    ${box(700, 305, 380, 2, {fill: line, stroke: 'none', r: 0, sw: 0})}
    ${text(700, 360, 'Apple App Store', {size: 24})}${text(1080, 360, '$99 / साल', {size: 24, weight: 700, family: deva, anchor: 'end'})}
    ${box(700, 385, 380, 2, {fill: line, stroke: 'none', r: 0, sw: 0})}
    ${text(700, 440, 'डिज़ाइन + डेवलपमेंट', {size: 24, family: deva})}${text(1080, 440, 'स्कोप पर', {size: 24, weight: 700, family: deva, anchor: 'end'})}`, {family: deva}],
  'aurelien-shopify-theme-skeleton': ['green', 'SHOPIFY · THEME', `
    ${box(250, 130, 700, 430)}
    ${box(250, 130, 700, 50, {fill: '#fff', r: 18})}
    <circle cx="282" cy="155" r="7" fill="${line}"/><circle cx="304" cy="155" r="7" fill="${line}"/><circle cx="326" cy="155" r="7" fill="${line}"/>
    ${box(300, 220, 600, 64, {r: 32})}
    ${text(340, 261, 'Search products…', {size: 22, fill: muted})}
    ${text(300, 340, 'POPULAR', {size: 15, family: mono, fill: muted})}
    ${['Dresses', 'Shirts', 'Sale', 'New in'].map((s, i) => box(300 + i * 150, 360, 136, 44, {r: 22}) + text(368 + i * 150, 389, s, {size: 18, anchor: 'middle'})).join('')}
    ${text(300, 460, 'RECENTLY VIEWED', {size: 15, family: mono, fill: muted})}
    ${[0, 1, 2, 3].map(i => box(300 + i * 150, 478, 136, 56, {fill: tints.green, stroke: 'none', r: 12})).join('')}`],
  'business-website-kaise-banwaye': ['amber', 'वेबसाइट · LOCAL SEO', `
    ${box(220, 130, 760, 440)}
    ${box(270, 180, 660, 60, {r: 30})}
    ${text(305, 219, 'सरदारशहर में कपड़े की दुकान', {size: 24, family: deva})}
    ${box(270, 270, 400, 250, {fill: tints.amber, stroke: 'none', r: 14})}
    <circle cx="470" cy="370" r="26" fill="${accents.amber}"/><circle cx="470" cy="370" r="10" fill="#fff"/>
    ${text(470, 450, 'Sardarshahar', {size: 22, weight: 600, anchor: 'middle'})}
    ${text(700, 300, 'आपकी दुकान', {size: 24, weight: 700, family: deva})}
    ${text(700, 340, '★★★★★  Google', {size: 20, fill: accents.amber})}
    ${['वेबसाइट', 'कॉल', 'WhatsApp', 'रास्ता'].map((s, i) => box(700 + (i % 2) * 120, 370 + Math.floor(i / 2) * 60, 108, 44, {r: 22}) + text(754 + (i % 2) * 120, 399 + Math.floor(i / 2) * 60, s, {size: 18, family: deva, anchor: 'middle'})).join('')}`, {family: deva}],
  'everything-ramniwas-saharan-has-built': ['grey', 'PORTFOLIO · APPS · SHOPIFY', `
    ${['tapcardo', 'watchcoins', 'loot-hub', 'hrj-school-bani', 'dream-science-school'].map((a, i) => icon(170 + i * 180, 150, 140, A + a + '-icon.jpg')).join('')}
    ${['TapCardo', 'WatchCoins', 'Loot Hub', 'HRJ School', 'Dream Science'].map((s, i) => text(240 + i * 180, 320, s, {size: 18, anchor: 'middle'})).join('')}
    <clipPath id="pk"><rect x="170" y="360" width="860" height="220" rx="18"/></clipPath>
    <image href="${dataUri('public/packly-store.jpg')}" x="170" y="360" width="860" height="310" preserveAspectRatio="xMidYMin slice" clip-path="url(#pk)"/>
    <rect x="170" y="360" width="860" height="220" rx="18" fill="none" stroke="${line}" stroke-width="2"/>`],
  'flutter-upload-files-amazon-s3-lambda': ['blue', 'FLUTTER · AWS S3 · LAMBDA', `
    ${box(110, 250, 230, 150)}${text(225, 315, 'Flutter app', {size: 26, weight: 700, anchor: 'middle'})}${text(225, 350, 'picks a file', {size: 18, fill: muted, anchor: 'middle'})}
    ${box(485, 250, 230, 150)}${text(600, 315, 'AWS Lambda', {size: 26, weight: 700, anchor: 'middle'})}${text(600, 350, 'checks the user', {size: 18, fill: muted, anchor: 'middle'})}
    ${box(860, 250, 230, 150)}${text(975, 315, 'Amazon S3', {size: 26, weight: 700, anchor: 'middle'})}${text(975, 350, 'stores the file', {size: 18, fill: muted, anchor: 'middle'})}
    ${arrow(345, 300, 478, 300, accents.blue)}${text(412, 286, 'POST', {size: 15, family: mono, anchor: 'middle'})}
    ${arrow(480, 360, 347, 360, accents.blue)}${text(412, 386, 'presigned URL', {size: 15, family: mono, anchor: 'middle'})}
    <path d="M225 405 C 225 520, 975 520, 975 412" fill="none" stroke="${accents.blue}" stroke-width="3" stroke-dasharray="10 8"/>
    ${text(600, 535, 'PUT file straight to S3 (same Content-Type)', {size: 18, family: mono, anchor: 'middle'})}`],
  'flutter-vs-react-native-for-startups': ['blue', 'FLUTTER VS REACT NATIVE', `
    ${box(190, 140, 820, 420)}
    ${text(470, 205, 'Flutter', {size: 30, weight: 700, anchor: 'middle', fill: accents.blue})}${text(820, 205, 'React Native', {size: 30, weight: 700, anchor: 'middle'})}
    ${[['Language', 'Dart', 'JavaScript / TS'], ['UI', 'Own rendering', 'Native widgets'], ['Codebase', 'One for both', 'One for both'], ['Best when', 'Hiring outside help', 'Team knows React']].map(([k, a, b], i) =>
      box(230, 236 + i * 76, 740, 2, {fill: line, stroke: 'none', r: 0, sw: 0}) + text(240, 284 + i * 76, k, {size: 16, family: mono, fill: muted}) + text(470, 284 + i * 76, a, {size: 22, anchor: 'middle'}) + text(820, 284 + i * 76, b, {size: 22, anchor: 'middle'})).join('')}`],
  'github-pages-custom-domain-without-losing-rankings': ['grey', 'GITHUB PAGES · DNS · SEO', `
    ${box(150, 140, 560, 400)}
    ${text(185, 195, 'Type', {size: 16, family: mono, fill: muted})}${text(285, 195, 'Name', {size: 16, family: mono, fill: muted})}${text(385, 195, 'Value', {size: 16, family: mono, fill: muted})}
    ${['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153'].map((v, i) => text(185, 250 + i * 56, 'A', {size: 20, family: mono}) + text(285, 250 + i * 56, '@', {size: 20, family: mono}) + text(385, 250 + i * 56, v, {size: 20, family: mono})).join('')}
    ${text(185, 474, 'CNAME', {size: 20, family: mono})}${text(285, 474, 'www', {size: 20, family: mono})}${text(385, 474, 'ramniwas08.github.io', {size: 18, family: mono})}
    ${box(780, 190, 290, 80, {r: 40})}${text(925, 240, 'ramniwas08.github.io', {size: 19, family: mono, anchor: 'middle'})}
    ${arrow(925, 280, 925, 380)}${text(945, 338, '301', {size: 20, weight: 700, family: mono})}
    ${box(780, 390, 290, 80, {fill: ink, stroke: ink, r: 40})}${text(925, 440, 'ramniwas.in', {size: 24, weight: 700, family: mono, fill: '#fff', anchor: 'middle'})}`],
  'hire-remote-flutter-developer-india-checklist': ['blue', 'HIRING · REMOTE FLUTTER DEVELOPER', `
    ${box(150, 130, 520, 430)}
    ${['Apps live on Google Play / App Store', 'Code in your GitHub', 'Store accounts in your name', 'Written scope and milestones', 'Overlap with your working hours'].map((s, i) =>
      box(190, 180 + i * 72, 34, 34, {fill: accents.blue, stroke: accents.blue, r: 8}) + `<path d="M${198} ${197 + i * 72} l8 8 l14 -16" fill="none" stroke="#fff" stroke-width="4"/>` + text(244, 205 + i * 72, s, {size: 21})).join('')}
    ${[['IST', 'India'], ['ET', 'USA'], ['GMT', 'UK'], ['GST', 'UAE'], ['AEST', 'Australia']].map(([z, c], i) => box(740, 140 + i * 82, 300, 64, {r: 32}) + text(780, 181 + i * 82, z, {size: 22, weight: 700, family: mono}) + text(1010, 181 + i * 82, c, {size: 20, anchor: 'end', fill: muted})).join('')}`],
  // School posts use a feature diagram: the store screenshots carry another developer's credit line.
  'school-app-kaise-banwaye': ['green', 'स्कूल · कोचिंग ऐप', schoolGrid(['हाज़िरी', 'होमवर्क', 'फ़ीस', 'नोटिस', 'रिज़ल्ट', 'ट्रांसपोर्ट'], deva), {family: deva}],
  'school-apps-hrj-school-bani-dream-science': ['green', 'SCHOOL APPS · RAJASTHAN', schoolGrid(['Attendance', 'Homework', 'Fees', 'Notices', 'Results', 'Class routine'], sans)],
  'self-updating-app-portfolio-github-actions': ['grey', 'GITHUB ACTIONS · NEXT.JS', `
    ${box(150, 140, 900, 400, {fill: ink, stroke: ink})}
    ${text(190, 200, 'data/store-catalog.json', {size: 20, family: mono, fill: '#a9a9a1'})}
    ${text(190, 270, '-  "summary": "Sell packs"', {size: 24, family: mono, fill: '#f0a0a0'})}
    ${text(190, 320, '+  "summary": "Sell 3-packs, 6-packs and', {size: 24, family: mono, fill: '#9fe0b0'})}
    ${text(190, 360, '+              build-your-own boxes"', {size: 24, family: mono, fill: '#9fe0b0'})}
    ${text(190, 440, 'on: schedule: cron "17,47 * * * *"', {size: 22, family: mono, fill: '#f4f3ee'})}
    ${text(190, 490, '4 additions, 4 deletions', {size: 18, family: mono, fill: '#a9a9a1'})}`],
  'shopify-functions-javascript-to-rust': ['green', 'SHOPIFY FUNCTIONS · RUST', `
    ${box(150, 130, 900, 430)}
    ${text(190, 185, 'Instructions for a cart with 20 pack lines', {size: 22, weight: 600})}
    ${box(190, 230, 700, 70, {fill: '#d6d5cd', stroke: 'none', r: 10})}${text(910, 276, '12.3M', {size: 28, weight: 700, family: mono})}${text(210, 274, 'JavaScript', {size: 22})}
    ${box(190, 330, 97, 70, {fill: accents.green, stroke: 'none', r: 10})}${text(307, 376, '1.7M  Rust', {size: 28, weight: 700, family: mono, fill: accents.green})}
    <line x1="816" y1="215" x2="816" y2="420" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6"/>
    ${text(806, 450, 'limit 11M', {size: 18, family: mono, anchor: 'end'})}
    ${text(190, 515, 'Packly · bundle and pack builder on the Shopify App Store', {size: 18, fill: muted})}`],
  'tapcardo-flutter-rewards-app': ['amber', 'FLUTTER · FIREBASE · TAPCARDO', `
    ${phone(230, 115, 200, A + 'tapcardo-1.jpg')}${phone(500, 115, 200, A + 'tapcardo-2.jpg')}${phone(770, 115, 200, A + 'tapcardo-3.jpg')}`],
  'watchcoins-loot-hub-rewards-games': ['amber', 'ANDROID · FIREBASE · WATCHCOINS · LOOT HUB', `
    ${phone(230, 115, 200, A + 'watchcoins-1.jpg')}${phone(500, 115, 200, A + 'loot-hub-1.jpg')}${phone(770, 115, 200, A + 'loot-hub-2.jpg')}`],
  'flutter-app-release-checklist-google-play-app-store': ['blue', 'FLUTTER · GOOGLE PLAY · APP STORE', `
    ${[['Google Play', ['App Bundle (.aab) + upload key', 'Closed test: 12 testers, 14 days', 'Data safety form', 'Account deletion link']], ['App Store', ['flutter build ipa + upload', 'App Privacy labels', 'In-app account deletion', 'Demo account for review']]].map(([title, rows], c) =>
      box(150 + c * 460, 140, 430, 420) + text(185 + c * 460, 200, title, {size: 28, weight: 700}) + rows.map((r, i) =>
        box(185 + c * 460, 240 + i * 74, 30, 30, {fill: accents.blue, stroke: accents.blue, r: 8}) + `<path d="M${192 + c * 460} ${255 + i * 74} l7 7 l12 -14" fill="none" stroke="#fff" stroke-width="4"/>` + text(232 + c * 460, 262 + i * 74, r, {size: 19})).join('')).join('')}`],
  'flutter-app-development-cost': ['blue', 'FLUTTER · APP COST · 2027', `
    ${box(150, 130, 540, 440)}
    ${[['Design and setup', '20–35 h'], ['Login and profile', '12–20 h'], ['Main feature', '50–100 h'], ['Payments', '15–30 h'], ['Push notifications', '8–15 h'], ['Backend and admin', '35–75 h'], ['Testing and release', '20–45 h']].map(([k, v], i) =>
      text(190, 185 + i * 58, k, {size: 22}) + text(650, 185 + i * 58, v, {size: 20, weight: 600, family: mono, anchor: 'end', fill: accents.blue}) + (i < 6 ? `<line x1="190" y1="${206 + i * 58}" x2="650" y2="${206 + i * 58}" stroke="${line}" stroke-width="2"/>` : '')).join('')}
    ${box(740, 220, 320, 240, {fill: accents.blue, stroke: accents.blue})}
    ${text(900, 280, 'First version', {size: 22, fill: '#fff', anchor: 'middle'})}
    ${text(900, 345, '160–320 h', {size: 42, weight: 700, fill: '#fff', anchor: 'middle'})}
    ${text(900, 410, '$2,400–8,000', {size: 32, weight: 700, fill: '#fff', anchor: 'middle'})}`],
  'flutter-shopify-storefront-api-cart-checkout': ['green', 'FLUTTER · SHOPIFY STOREFRONT API', `
    ${box(130, 250, 230, 150)}${text(245, 315, 'Flutter app', {size: 26, weight: 700, anchor: 'middle'})}${text(245, 350, 'products & cart', {size: 18, fill: muted, anchor: 'middle'})}
    ${box(485, 250, 230, 150)}${text(600, 307, 'Storefront API', {size: 24, weight: 700, anchor: 'middle'})}${text(600, 345, 'GraphQL', {size: 18, family: mono, fill: muted, anchor: 'middle'})}
    ${box(840, 250, 230, 150, {fill: ink, stroke: ink})}${text(955, 315, 'Shopify', {size: 26, weight: 700, fill: '#fff', anchor: 'middle'})}${text(955, 350, 'checkout', {size: 18, fill: '#c9c9c1', anchor: 'middle'})}
    ${arrow(365, 300, 478, 300, accents.green)}${text(422, 286, 'query', {size: 15, family: mono, anchor: 'middle'})}
    ${arrow(720, 300, 833, 300, accents.green)}${text(777, 286, 'checkoutUrl', {size: 15, family: mono, anchor: 'middle'})}
    ${text(600, 480, 'cartCreate → cartLinesAdd → open checkoutUrl', {size: 20, family: mono, anchor: 'middle'})}`],
  'laravel-api-for-flutter-app-sanctum': ['amber', 'LARAVEL · SANCTUM · FLUTTER', `
    ${box(120, 230, 250, 180)}${text(245, 305, 'Flutter app', {size: 26, weight: 700, anchor: 'middle'})}${text(245, 345, 'Bearer token', {size: 18, family: mono, fill: muted, anchor: 'middle'})}
    ${arrow(375, 320, 518, 320, accents.amber)}
    ${box(525, 170, 560, 300, {fill: ink, stroke: ink})}
    ${text(560, 220, 'routes/api.php', {size: 18, family: mono, fill: '#a9a9a1'})}
    ${text(560, 270, "POST /login → token", {size: 22, family: mono, fill: '#f4f3ee'})}
    ${text(560, 315, "auth:sanctum", {size: 22, family: mono, fill: '#f0c490'})}
    ${text(580, 360, "GET /orders?page=2", {size: 22, family: mono, fill: '#f4f3ee'})}
    ${text(560, 420, '{ data, links, meta }', {size: 20, family: mono, fill: '#9fe0b0'})}`],
  'nextjs-static-site-seo-checklist': ['grey', 'NEXT.JS · SEO · STATIC EXPORT', `
    ${box(140, 130, 470, 430)}
    ${['metadata + canonical', 'sitemap.xml', 'JSON-LD Person', 'hreflang en / hi', 'html lang="hi"', 'IndexNow on deploy'].map((r, i) =>
      box(175, 165 + i * 64, 30, 30, {fill: ink, stroke: ink, r: 8}) + `<path d="M${182} ${180 + i * 64} l7 7 l12 -14" fill="none" stroke="#fff" stroke-width="4"/>` + text(222, 188 + i * 64, r, {size: 21, family: mono})).join('')}
    ${box(650, 190, 420, 300)}
    ${text(685, 240, 'Ramniwas Saharan', {size: 22, family: sans})}
    ${text(685, 280, 'ramniwas.in', {size: 18, family: mono, fill: accents.green})}
    ${text(685, 325, 'Flutter, Shopify & web developer', {size: 22, weight: 600, fill: '#1a0dab'})}
    ${box(685, 350, 340, 14, {fill: '#eeede8', stroke: 'none', r: 7})}${box(685, 378, 290, 14, {fill: '#eeede8', stroke: 'none', r: 7})}
    ${box(685, 420, 90, 40, {fill: ink, stroke: ink, r: 20})}${text(730, 447, '#1', {size: 20, weight: 700, fill: '#fff', anchor: 'middle'})}`],
  'flutter-firebase-push-notifications-fcm': ['amber', 'FLUTTER · FIREBASE CLOUD MESSAGING', `
    ${box(110, 260, 220, 140)}${text(220, 322, 'Your server', {size: 24, weight: 700, anchor: 'middle'})}${text(220, 357, 'Admin SDK', {size: 17, family: mono, fill: muted, anchor: 'middle'})}
    ${box(470, 260, 230, 140, {fill: ink, stroke: ink})}${text(585, 322, 'FCM', {size: 30, weight: 700, fill: '#fff', anchor: 'middle'})}${text(585, 357, 'HTTP v1', {size: 17, family: mono, fill: '#c9c9c1', anchor: 'middle'})}
    ${box(850, 150, 240, 120)}${text(970, 205, 'Android', {size: 24, weight: 700, anchor: 'middle'})}${text(970, 240, 'permission 13+', {size: 16, family: mono, fill: muted, anchor: 'middle'})}
    ${box(850, 390, 240, 120)}${text(970, 445, 'iPhone', {size: 24, weight: 700, anchor: 'middle'})}${text(970, 480, 'via APNs', {size: 16, family: mono, fill: muted, anchor: 'middle'})}
    ${arrow(335, 330, 463, 330, accents.amber)}
    ${arrow(705, 300, 843, 220, accents.amber)}${arrow(705, 360, 843, 440, accents.amber)}`],
};

for (const [slug, [tone, label, body, opts]] of Object.entries(covers)) {
  if (process.argv[2] && process.argv[2] !== slug) continue; // optional: build one cover by slug
  clipId = 0;
  await sharp(Buffer.from(frame(tone, label, body, opts))).webp({quality: 82}).toFile(out + slug + '.webp');
  console.log('cover', slug);
}
