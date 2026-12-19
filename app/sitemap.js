import {apps,catalogUpdatedAt} from '../data/apps';
import {services,cities} from '../data/seo-pages';
import {allPosts,postPath} from '../lib/blog';
export const dynamic='force-static';
export default function sitemap(){const base='https://ramniwas08.github.io';return ['/', '/about/', '/software-developer-sardarshahar/','/app-developer-sardarshahar/','/hi/','/blog/',"/hi/blog/",...allPosts.map(postPath),...services.map(s=>`/services/${s.slug}/`),...cities.map(c=>`/developer/${c.slug}/`), '/apps/',...apps.map(app=>`/apps/${app.slug}/`),'/packly/','/packly/support.html','/packly/privacy.html'].map(path=>({url:base+path,lastModified:path==='/app-developer-sardarshahar/'?'2026-12-19':path.includes('/blog/')?'2026-12-18':path.startsWith('/apps/')?(apps.find(app=>path===`/apps/${app.slug}/`)?.updatedAt||catalogUpdatedAt):path==='/'?catalogUpdatedAt:'2026-12-16'}))}
