import {getPosts, languages, postPath} from '../../../lib/blog';

const title = 'हिन्दी ब्लॉग | रामनिवास सहारण';
const description = 'Shopify पर पैक बेचने से लेकर स्कूल ऐप बनवाने तक, मेरे काम से जुड़े सवाल और उदाहरण।';
export const metadata = {title: {absolute: title}, description, alternates: {canonical: '/hi/blog/', languages: languages()}, openGraph: {title, description, locale: 'hi_IN', url: '/hi/blog/'}};

// Link every Hindi edition, including posts originally published in Hindi.
export default function HindiBlog() {
  return <div lang="hi">
    <header className="detail-header wrap"><a href="/hi/">← रामनिवास सहारण</a><a href="https://wa.me/917424891134">WhatsApp ↗</a></header>
    <main className="post wrap">
      <nav aria-label="भाषा"><a href="/blog/" lang="en">English</a> · हिन्दी</nav>
      <h1>ऐप और वेबसाइट बनाने की बातें</h1>
      <p className="detail-lead">{description}</p>
      <ul className="post-list">{getPosts('hi').map(p => <li key={p.slug}><a href={postPath(p)}><time dateTime={p.date}>{p.date}</time><h2>{p.title}</h2><p>{p.description}</p></a></li>)}</ul>
    </main>
  </div>;
}
