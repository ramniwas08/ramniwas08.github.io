// Shared blog listing for /blog/, /hi/blog/ and their paginated pages (/blog/page/2/ ...).
// Page 1 opens with the newest post as a featured card; every page shows a card grid and
// numbered pagination with plain links, so crawlers can reach every post without JavaScript.
import {postPath, PER_PAGE, pageCount, pageHref, readingMinutes} from '../lib/blog';

const base = 'https://ramniwas.in';

const copy = {
  en: {
    home: '/', back: '← Ramniwas Saharan', eyebrow: 'BLOG · ENGINEERING NOTES',
    h1: <>Notes from <span className="serif">building things.</span></>,
    lead: 'What I learn shipping Flutter apps, Shopify apps, websites and backends: real measurements, real mistakes, and the fixes that worked.',
    langNav: <>English · <a lang="hi" href="/hi/blog/">हिन्दी</a></>, langLabel: 'Language',
    read: 'Read article', min: n => `${n} min read`, latest: 'LATEST',
    pages: 'Blog pages', prev: '← Newer', next: 'Older →', page: n => `Page ${n}`, of: (n, t) => `Page ${n} of ${t}`,
    locale: 'en-IN',
  },
  hi: {
    home: '/hi/', back: '← रामनिवास सहारण', eyebrow: 'ब्लॉग · ऐप और वेबसाइट',
    h1: <>ऐप और वेबसाइट <span className="serif">बनाने की बातें</span></>,
    lead: 'Flutter ऐप, Shopify स्टोर, वेबसाइट और बैकएंड बनाते हुए जो सीखा: असली उदाहरण, असली गलतियाँ और उनके हल।',
    langNav: <><a href="/blog/" lang="en">English</a> · हिन्दी</>, langLabel: 'भाषा',
    read: 'पूरा लेख पढ़ें', min: n => `${n} मिनट`, latest: 'नया लेख',
    pages: 'ब्लॉग पेज', prev: '← नए लेख', next: 'पुराने लेख →', page: n => `पेज ${n}`, of: (n, t) => `पेज ${n} / ${t}`,
    locale: 'hi-IN',
  },
};

// Display names and cover tones for topic tags; "hindi" only marks the language, so it is skipped.
const topics = {seo: ['SEO', 'violet'], ai: ['AI', 'violet'], flutter: ['Flutter', 'blue'], android: ['Android', 'green'], ios: ['iOS', 'blue'],
  shopify: ['Shopify', 'green'], github: ['GitHub', 'graphite'], githubactions: ['GitHub Actions', 'graphite'], webdev: ['Web', 'amber'],
  portfolio: ['Portfolio', 'amber'], education: ['Education', 'blue'], aws: ['AWS', 'amber'], nextjs: ['Next.js', 'graphite']};
const topicOf = post => {
  const tag = post.tags.find(t => t !== 'hindi') || 'notes';
  const [label, tone] = topics[tag] || [tag.charAt(0).toUpperCase() + tag.slice(1), 'graphite'];
  return {tag, label, tone};
};

const formatDate = (iso, locale) => new Date(iso + 'T00:00:00Z').toLocaleDateString(locale, {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});

function Cover({post}) {
  if (post.cover) return <img className="blog-cover" src={post.cover} alt={post.coverAlt || ''} width="1200" height="675" loading="lazy" decoding="async"/>;
  // Typographic cover until a photo is added through the post's `cover` front matter.
  const {label, tone} = topicOf(post);
  return <div className={`blog-cover blog-cover-type tone-${tone}`} aria-hidden="true"><span>{label}</span></div>;
}

function Meta({post, t}) {
  return <p className="blog-meta">
    <span className="blog-tag">#{topicOf(post).tag}</span>
    <time dateTime={post.date}>{formatDate(post.date, t.locale)}</time>
    <span>{t.min(readingMinutes(post))}</span>
  </p>;
}

function Pagination({lang, page, total, t}) {
  if (total < 2) return null;
  return <nav className="blog-pagination" aria-label={t.pages}>
    {page > 1 ? <a rel="prev" href={pageHref(lang, page - 1)}>{t.prev}</a> : <span aria-hidden="true"/>}
    <ol>{Array.from({length: total}, (_, i) => i + 1).map(n => <li key={n}>
      {n === page ? <span aria-current="page" aria-label={t.page(n)}>{n}</span> : <a href={pageHref(lang, n)} aria-label={t.page(n)}>{n}</a>}
    </li>)}</ol>
    {page < total ? <a rel="next" href={pageHref(lang, page + 1)}>{t.next}</a> : <span aria-hidden="true"/>}
  </nav>;
}

export function blogSchema(lang, posts, page) {
  const path = pageHref(lang, page);
  const shown = posts.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return {'@context': 'https://schema.org', '@type': 'Blog', '@id': base + pageHref(lang, 1), url: base + path, inLanguage: lang,
    name: lang === 'hi' ? 'रामनिवास सहारण — हिन्दी ब्लॉग' : 'Ramniwas Saharan — Blog', author: {'@id': base + '/#person'},
    blogPost: shown.map(p => ({'@type': 'BlogPosting', headline: p.title, url: base + postPath(p), datePublished: p.date, inLanguage: p.lang, ...(p.cover ? {image: base + p.cover} : {})}))};
}

export function BlogIndex({lang, posts, page}) {
  const t = copy[lang];
  const total = pageCount(posts);
  const shown = posts.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const [featured, ...rest] = page === 1 ? shown : [null, ...shown];
  return <div lang={lang}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(blogSchema(lang, posts, page)).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href={t.home}>{t.back}</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main className="blog wrap">
      <nav aria-label={t.langLabel} className="blog-lang">{t.langNav}</nav>
      <p className="eyebrow">{t.eyebrow}</p>
      <h1>{t.h1}</h1>
      {page === 1 ? <p className="detail-lead">{t.lead}</p> : <p className="detail-lead">{t.of(page, total)}</p>}

      {featured && <a className="blog-featured" href={postPath(featured)} lang={featured.lang}>
        <Cover post={featured}/>
        <div>
          <p className="blog-flag">{t.latest}</p>
          <Meta post={featured} t={t}/>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <span className="blog-read">{t.read} →</span>
        </div>
      </a>}

      <ul className="blog-grid">{rest.map(p => <li key={p.prefix + p.slug} lang={p.lang}>
        <a href={postPath(p)}>
          <Cover post={p}/>
          <div className="blog-card-body">
            <Meta post={p} t={t}/>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
          </div>
        </a>
      </li>)}</ul>

      <Pagination lang={lang} page={page} total={total} t={t}/>
    </main>
    <footer className="detail-footer wrap"><a href={t.home}>Portfolio</a><a href="/about/">About</a><a href="/blog/rss.xml">RSS</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </div>;
}
