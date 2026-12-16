import {notFound} from 'next/navigation';
import {getPosts, getPost, renderMarkdown} from '../../../lib/blog';

const base = 'https://ramniwas08.github.io';
export const dynamicParams = false;
export function generateStaticParams() { return getPosts().map(p => ({slug: p.slug})); }

export async function generateMetadata({params}) {
  const {slug} = await params; const p = getPost(slug); if (!p) return {};
  const path = `/blog/${slug}/`;
  return {title: {absolute: `${p.title} | Ramniwas Saharan`}, description: p.description, keywords: ['Ramniwas Saharan', ...p.tags], authors: [{name: 'Ramniwas Saharan', url: base}], alternates: {canonical: path}, openGraph: {type: 'article', locale: p.lang === 'hi' ? 'hi_IN' : 'en_IN', url: path, title: p.title, description: p.description, publishedTime: p.date, authors: [base]}, twitter: {card: 'summary_large_image', title: p.title, description: p.description}};
}

export default async function Post({params}) {
  const {slug} = await params; const p = getPost(slug); if (!p) notFound();
  const path = `/blog/${slug}/`;
  const schema = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'BlogPosting', '@id': base + path + '#post', inLanguage: p.lang, mainEntityOfPage: base + path, headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, keywords: p.tags.join(', '), image: base + '/social-card.png', author: {'@id': base + '/#person'}, publisher: {'@id': base + '/#person'}, isPartOf: {'@id': base + '/blog/'}},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
      {'@type': 'ListItem', position: 2, name: 'Blog', item: base + '/blog/'},
      {'@type': 'ListItem', position: 3, name: p.title, item: base + path},
    ]},
  ]};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/blog/">← All posts</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main className="post wrap">
      <article lang={p.lang}>
        <p className="eyebrow"><time dateTime={p.date}>{p.date}</time> · {p.tags.map(t => '#' + t).join(' ')}</p>
        <h1>{p.title}</h1>
        <p className="post-byline">{p.lang === 'hi' ? <>लेखक: <a href="/about/" rel="author">रामनिवास सहारण</a>, ऐप और वेबसाइट डेवलपर, सरदारशहर</> : <>By <a href="/about/" rel="author">Ramniwas Saharan</a>, Flutter &amp; Shopify developer</>}</p>
        <div className="post-body" dangerouslySetInnerHTML={{__html: renderMarkdown(p.body)}}/>
      </article>
    </main>
    <footer className="detail-footer wrap"><a href="/blog/">More posts</a><a href="/">Portfolio</a><a href="/services/shopify-developer/">Shopify development</a><a href="/services/flutter-app-developer/">Flutter apps</a><a href="https://wa.me/917424891134">WhatsApp</a></footer>
  </>;
}
