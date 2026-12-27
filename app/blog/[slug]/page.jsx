import {notFound} from 'next/navigation';
import {allPosts, postPath, languages, getPost, renderMarkdown} from '../../../lib/blog';

const base = 'https://ramniwas.in';
export const dynamicParams = false;
export function generateStaticParams() { return allPosts.filter(p => !p.prefix).map(p => ({slug: p.slug})); }

export async function generateMetadata({params}) {
  const {slug, lang} = await params; const p = getPost(slug, lang); if (!p) return {};
  const path = postPath(p);
  return {title: {absolute: `${p.title} | Ramniwas Saharan`}, description: p.description, keywords: ['Ramniwas Saharan', ...p.tags], authors: [{name: 'Ramniwas Saharan', url: base}], alternates: {canonical: path, languages: languages(slug)}, openGraph: {type: 'article', ...(p.cover ? {images: [{url: p.cover, width: 1200, height: 675, alt: p.coverAlt}]} : {}), locale: p.lang === 'hi' ? 'hi_IN' : 'en_IN', url: path, title: p.title, description: p.description, publishedTime: p.date, authors: [base]}, twitter: {card: 'summary_large_image', title: p.title, description: p.description}};
}

export default async function Post({params}) {
  const {slug, lang} = await params; const p = getPost(slug, lang); if (!p) notFound();
  const path = postPath(p); const index = languages()[p.lang];
  const schema = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'BlogPosting', '@id': base + path + '#post', inLanguage: p.lang, mainEntityOfPage: base + path, headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, keywords: p.tags.join(', '), image: p.cover ? base + p.cover : base + '/social-card.png', author: {'@type': 'Person', '@id': base + '/#person', name: 'Ramniwas Saharan', url: base + '/about/', image: base + '/images/ramniwas/ramniwas-saharan-avatar.webp'}, publisher: {'@id': base + '/#person'}, isPartOf: {'@id': base + index}},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
      {'@type': 'ListItem', position: 2, name: 'Blog', item: base + index},
      {'@type': 'ListItem', position: 3, name: p.title, item: base + path},
    ]},
  ]};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href={index}>← {p.lang === "hi" ? "सभी लेख" : "All posts"}</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main lang={p.lang} className="post wrap">
      <article lang={p.lang}>
        <nav aria-label="Language"><a href={languages(slug).en} lang="en" aria-current={p.lang === 'en' ? 'page' : undefined}>English</a> · <a href={languages(slug).hi} lang="hi" aria-current={p.lang === 'hi' ? 'page' : undefined}>हिन्दी</a></nav>
        <p className="eyebrow"><time dateTime={p.date}>{p.date}</time> · {p.tags.map(t => '#' + t).join(' ')}</p>
        <h1>{p.title}</h1>
        <p className="post-byline">{p.lang === 'hi' ? <>लेखक: <a href="/about/" rel="author">रामनिवास सहारण</a>, ऐप और वेबसाइट डेवलपर, सरदारशहर</> : <>By <a href="/about/" rel="author">Ramniwas Saharan</a>, Flutter &amp; Shopify developer</>}</p>
        {p.cover && <img className="post-cover" src={p.cover} alt={p.coverAlt} width="1200" height="675" fetchPriority="high" decoding="async"/>}
        <div className="post-body" dangerouslySetInnerHTML={{__html: renderMarkdown(p.body)}}/>
        <aside className="author-box" aria-label={p.lang === 'hi' ? 'लेखक के बारे में' : 'About the author'}>
          <img src="/images/ramniwas/ramniwas-saharan-avatar.webp" alt={p.lang === 'hi' ? 'रामनिवास सहारण' : 'Ramniwas Saharan'} width="96" height="96" loading="lazy" decoding="async"/>
          <div>
            <p className="author-name"><a href="/about/" rel="author">{p.lang === 'hi' ? 'रामनिवास सहारण' : 'Ramniwas Saharan'}</a></p>
            <p>{p.lang === 'hi'
              ? 'सरदारशहर (चूरू) के Flutter और Shopify डेवलपर। 6+ साल का अनुभव, 10+ ऐप Google Play और App Store पर, और Shopify App Store पर Packly।'
              : 'Flutter and Shopify developer from Sardarshahar, Rajasthan. 6+ years in software, 10+ apps on Google Play and the App Store, and Packly on the Shopify App Store.'}</p>
            <p className="author-links"><a href="https://wa.me/917424891134">WhatsApp</a><a href="https://www.linkedin.com/in/ramniwas-saharan">LinkedIn</a><a href="https://github.com/ramniwas08">GitHub</a></p>
          </div>
        </aside>
      </article>
    </main>
    <footer className="detail-footer wrap"><a href={index}>{p.lang === "hi" ? "और लेख" : "More posts"}</a><a href="/">Portfolio</a><a href="/services/shopify-developer/">Shopify development</a><a href="/services/flutter-app-developer/">Flutter apps</a><a href="https://wa.me/917424891134">WhatsApp</a></footer>
  </>;
}
