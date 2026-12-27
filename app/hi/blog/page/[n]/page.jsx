import {notFound} from 'next/navigation';
import {getPosts, pageNumbers, pageHref} from '../../../../../lib/blog';
import {BlogIndex} from '../../../../../components/blog-index';

export const dynamicParams = false;
export function generateStaticParams() { return pageNumbers('hi').map(n => ({n: String(n)})); }

export async function generateMetadata({params}) {
  const n = Number((await params).n);
  const path = pageHref('hi', n);
  const title = `हिन्दी ब्लॉग — पेज ${n} | रामनिवास सहारण`;
  const description = `रामनिवास सहारण के पुराने लेख, पेज ${n}: Flutter ऐप, Shopify, वेबसाइट और बैकएंड।`;
  return {title: {absolute: title}, description, alternates: {canonical: path, languages: {en: pageHref('en', n), hi: path}}, openGraph: {title, description, locale: 'hi_IN', url: path}};
}

export default async function HindiBlogPage({params}) {
  const n = Number((await params).n);
  if (!pageNumbers('hi').includes(n)) notFound();
  return <BlogIndex lang="hi" posts={getPosts('hi')} page={n}/>;
}
