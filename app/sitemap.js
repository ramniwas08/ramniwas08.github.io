import {apps,catalogUpdatedAt} from '../data/apps';
import {services,cities} from '../data/seo-pages';
import {homePhotos,photos,portrait} from '../data/photos';
import {allPosts,postPath,pageNumbers,pageHref} from '../lib/blog';
export const dynamic='force-static';
// Images Google should connect with each page; list only photos that the page really shows.
const pageImages={'/':[portrait,photos[0],...homePhotos],'/hi/':[photos[5]],'/software-developer-sardarshahar/':[photos[1]],'/about/':[portrait,...photos]};
// Newer posts carry their own date; older ones keep the date of the last site-wide blog edit.
const postDate=path=>{const d=allPosts.find(p=>postPath(p)===path)?.date||'';return d>'2026-12-18'?d:'2026-12-18'};
export default function sitemap(){const base='https://ramniwas.in';return ['/', '/about/', '/software-developer-sardarshahar/','/app-developer-sardarshahar/','/website-developer-sardarshahar/','/hi/','/blog/',"/hi/blog/",...pageNumbers('en').map(n=>pageHref('en',n)),...pageNumbers('hi').map(n=>pageHref('hi',n)),...allPosts.map(postPath),...services.map(s=>`/services/${s.slug}/`),...cities.map(c=>`/developer/${c.slug}/`), '/apps/',...apps.map(app=>`/apps/${app.slug}/`),'/packly/','/packly/support.html','/packly/privacy.html'].map(path=>({url:base+path,...(pageImages[path]&&{images:pageImages[path].map(p=>base+p.src)}),lastModified:['/','/hi/','/website-developer-sardarshahar/','/software-developer-sardarshahar/'].includes(path)?'2026-12-30':path==='/about/'?'2026-12-29':path==='/app-developer-sardarshahar/'?'2026-12-19':path.includes('/blog/')?postDate(path):path.startsWith('/apps/')?(apps.find(app=>path===`/apps/${app.slug}/`)?.updatedAt||catalogUpdatedAt):path==='/'?catalogUpdatedAt:services.find(s=>path===`/services/${s.slug}/`)?.updated||cities.find(c=>path===`/developer/${c.slug}/`)?.updated||'2026-12-16'}))}
