import {allPosts} from '../../../../lib/blog';
export {default, generateMetadata} from '../../../blog/[slug]/page';
export const dynamicParams = false;
// Export only translations here, leaving the original routes intact.
export function generateStaticParams() {
  return allPosts.filter(p => p.prefix).map(p => ({lang: p.prefix, slug: p.slug}));
}
