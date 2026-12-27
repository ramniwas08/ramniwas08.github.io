import {notFound} from 'next/navigation';
import {getPosts, pageNumbers, pageHref} from '../../../../lib/blog';
import {BlogIndex} from '../../../../components/blog-index';

export const dynamicParams = false;
export function generateStaticParams() { return pageNumbers('en').map(n => ({n: String(n)})); }

export async function generateMetadata({params}) {
  const n = Number((await params).n);
  const path = pageHref('en', n);
  const title = `Blog — page ${n} | Ramniwas Saharan`;
  const description = `Older engineering notes by Ramniwas Saharan, page ${n}: Flutter apps, Shopify, websites, backends and SEO.`;
  return {title: {absolute: title}, description, alternates: {canonical: path, languages: {en: path, hi: pageHref('hi', n)}}, openGraph: {url: path, title, description}};
}

export default async function BlogPage({params}) {
  const n = Number((await params).n);
  if (!pageNumbers('en').includes(n)) notFound();
  return <BlogIndex lang="en" posts={getPosts('en')} page={n}/>;
}
