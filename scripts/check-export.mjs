import {readFileSync,existsSync} from 'node:fs';
import {load} from 'cheerio';
import {curatedApps} from '../data/curated-apps.js';
import {buildCatalog} from './catalog-core.mjs';
import {services,cities} from '../data/seo-pages.js';
const snapshot=JSON.parse(readFileSync('data/store-catalog.json','utf8'));
const apps=buildCatalog(curatedApps,snapshot.listings);
if(new Set(apps.map(a=>a.slug)).size!==apps.length)throw Error('Duplicate app page slugs');
const sitemap=readFileSync('out/sitemap.xml','utf8');
for(const route of ['/', '/about/', '/software-developer-sardarshahar/','/app-developer-sardarshahar/','/website-developer-sardarshahar/','/hi/',...services.map(s=>`/services/${s.slug}/`),...cities.map(c=>`/developer/${c.slug}/`), '/apps/',...apps.map(a=>`/apps/${a.slug}/`)]){
 const file='out'+route+'index.html';if(!existsSync(file))throw Error('Missing exported route '+route);
 const $=load(readFileSync(file,'utf8'));if($('h1').length!==1)throw Error('Expected one main heading: '+route);
 const canonical=$('link[rel=canonical]').attr('href');if(canonical!=='https://ramniwas.in'+route)throw Error('Wrong canonical: '+route);
 if(!sitemap.includes(canonical))throw Error('Route missing from sitemap: '+route);
 for(const el of $('img[src],script[src],link[href]').toArray()){
  const value=$(el).attr('src')||$(el).attr('href');if(!value?.startsWith('/')||value.startsWith('//'))continue;
  if(!existsSync('out'+value.split('?')[0]))throw Error('Missing exported asset: '+value);
 }
 for(const el of $('script[type="application/ld+json"]').toArray())JSON.parse($(el).text());
}
console.log(`Checked ${apps.length} app pages, canonical URLs, artwork, structured data and sitemap.`);

// Catch a missing translation or a language switch pointing at the wrong article before deployment.
import {allPosts, languages, postPath} from '../lib/blog.js';
for (const post of allPosts) {
  const path = postPath(post);
  const page = load(readFileSync('out' + path + 'index.html', 'utf8'));
  const canonical = 'https://ramniwas.in' + path;
  if (page('article').attr('lang') !== post.lang || page('html').attr('lang') !== post.lang || page('h1').text() !== post.title ||
      page('link[rel=canonical]').attr('href') !== canonical || !sitemap.includes(canonical)) {
    throw Error('Invalid blog export ' + path);
  }
  for (const lang of ['en', 'hi']) {
    const target = languages(post.slug)[lang];
    if (!target || !page(`nav a[href="${target}"]`).length ||
        page(`link[hreflang="${lang}"]`).attr('href') !== 'https://ramniwas.in' + target) {
      throw Error('Broken translation ' + lang + ' for ' + path);
    }
  }
}
