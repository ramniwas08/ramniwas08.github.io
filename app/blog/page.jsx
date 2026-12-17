import {getPosts, postPath, languages} from '../../lib/blog';

const base = 'https://ramniwas08.github.io';
const path = '/blog/';
const title = 'Blog — Shopify, Flutter & web engineering notes | Ramniwas Saharan';
const description = 'Engineering notes by Ramniwas Saharan, a Flutter, Shopify and Next.js developer from Rajasthan, India: Shopify Functions in Rust, GitHub Actions automation, and shipping apps.';

export const metadata = {title: {absolute: title}, description, alternates: {canonical: path, languages: languages(), types: {'application/rss+xml': '/blog/rss.xml'}}, openGraph: {url: path, title, description}, twitter: {card: 'summary_large_image', title, description}};

export default function Blog() {
  const posts = getPosts();
  const schema = {'@context': 'https://schema.org', '@type': 'Blog', '@id': base + path, url: base + path, name: 'Ramniwas Saharan — Blog', author: {'@id': base + '/#person'}, blogPost: posts.map(p => ({'@type': 'BlogPosting', headline: p.title, url: base + postPath(p), datePublished: p.date}))};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main className="post wrap">
      <nav aria-label="Language">English · <a lang="hi" href="/hi/blog/">हिन्दी</a></nav>
      <p className="eyebrow">BLOG · ENGINEERING NOTES</p>
      <h1>Notes from <span className="serif">building things.</span></h1>
      <p className="detail-lead">What I learn shipping Shopify apps, Flutter apps and websites: real measurements, real mistakes, and the fixes that worked.</p>
      <ul className="post-list">{posts.map(p => <li key={p.slug} lang={p.lang}><a href={postPath(p)}><time dateTime={p.date}>{p.date}</time><h2>{p.title}</h2><p>{p.description}</p></a></li>)}</ul>
    </main>
    <footer className="detail-footer wrap"><a href="/">Back to portfolio</a><a href="/about/">About</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </>;
}
