import {apps} from '../data/apps';
export const dynamic='force-static';
export default function sitemap(){const base='https://ramniwas08.github.io';return ['/', '/apps/',...apps.map(app=>`/apps/${app.slug}/`),'/packly/','/packly/support.html','/packly/privacy.html'].map(path=>({url:base+path,lastModified:'2026-12-10'}))}
