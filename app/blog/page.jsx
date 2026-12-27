import {getPosts, languages} from '../../lib/blog';
import {BlogIndex} from '../../components/blog-index';

const path = '/blog/';
const title = 'Blog — Flutter, Shopify, web & backend engineering notes | Ramniwas Saharan';
const description = 'Engineering notes by Ramniwas Saharan, a Flutter, Shopify and Next.js developer from Rajasthan, India: Flutter apps, Shopify Functions, AWS, SEO and shipping real products.';

export const metadata = {title: {absolute: title}, description, alternates: {canonical: path, languages: languages(), types: {'application/rss+xml': '/blog/rss.xml'}}, openGraph: {url: path, title, description}, twitter: {card: 'summary_large_image', title, description}};

export default function Blog() {
  return <BlogIndex lang="en" posts={getPosts('en')} page={1}/>;
}
