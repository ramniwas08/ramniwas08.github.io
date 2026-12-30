import {Megaphone, ArrowUpRight, ArrowRight, Smartphone, ShoppingBag, Globe, Server, PenTool, Cpu, ChartColumn, Briefcase, Layers, Cloud, Code, Search, Network, Terminal, Sparkles, Bot, MessageCircle, Mail, Phone, Instagram, Github, Linkedin, MapPin, Plus} from 'lucide-react';
import {services, cities} from '../data/seo-pages';
import {apps} from '../data/apps';
import {homePhotos} from '../data/photos';
import {getPosts, postPath} from '../lib/blog';

const faqSchema = {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
  ['What does Ramniwas Saharan build?', 'Flutter apps for Android and iOS, Shopify stores, themes and apps, WordPress and Next.js websites, Laravel APIs and admin panels, ERP and SaaS software, and data dashboards. Packly and TapCardo are examples of his own products.'],
  ['Is Ramniwas Saharan a freelancer or a software company?', 'Ramniwas Saharan is a freelance software, app and web developer who runs Saharan Digital Studio from Sardarshahar, Churu (Rajasthan). He takes projects directly from businesses, schools, startups and agencies in India and worldwide, and also works as a Senior Flutter Developer at Axis Web Art, Jaipur.'],
  ['Do you work with clients in Sardarshahar, Churu and Jaipur?', 'Yes. Ramniwas is from Sardarshahar in Churu district (Rajasthan, PIN 331403) and works in Jaipur. He builds apps, websites and Shopify stores for businesses and schools in Churu, Jaipur, Bikaner, Sikar and across India.'],
  ['How much does an app, website or software cost?', 'It depends on the features. Send the idea on WhatsApp at +91 74248 91134 and Ramniwas replies with a clear scope, timeline and quote.'],
  ['How can we discuss a project?', 'Email ramniwassharan902@gmail.com or WhatsApp / call +91 74248 91134.'],
].map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text}}))};

const Arrow = ({size = 18}) => <ArrowUpRight size={size} aria-hidden="true"/>;
const wa = 'https://wa.me/917424891134?text=' + encodeURIComponent('Hi Ramniwas, I want to discuss a project');
const icons = {'flutter-app-developer': Smartphone, 'hire-flutter-developer': Smartphone, 'android-app-developer': Smartphone, 'ios-app-developer': Smartphone, 'website-developer': Globe, 'nextjs-developer': Code, 'shopify-developer': ShoppingBag, 'flutter-app-for-shopify-store': Smartphone, 'wordpress-developer': Globe, 'laravel-developer': Server, 'web-designer': PenTool, 'software-developer': Cpu, 'data-analyst': ChartColumn, 'erp-software-developer': Layers, 'saas-developer': Cloud, 'freelance-developer': Briefcase, 'backend-developer': Server, 'nodejs-developer': Terminal, 'seo-services': Search, 'social-media-manager': Megaphone, 'system-architect': Network, 'full-stack-developer': Layers, 'ai-developer': Bot, 'ai-search-optimization': Sparkles, 'claude-ai-developer': Bot, 'google-cloud-firebase-developer': Cloud, 'custom-mobile-app-development': Smartphone, 'aws-developer': Cloud};
const stack = ['Flutter', 'Dart', 'Kotlin', 'SwiftUI', 'Shopify', 'Liquid', 'WordPress', 'WooCommerce', 'Laravel', 'PHP', 'Next.js', 'React', 'Firebase', 'GraphQL', 'MySQL', 'Figma', 'GSAP', 'Three.js', 'SQL', 'Looker Studio'];
const stats = [[6, '+', 'Years in software'], [5, '+', 'Years building Flutter'], [10, '+', 'Client apps shipped'], [5, '', 'Own apps live on the stores']];
// Homepage groups every service page under six headings, so all of them stay one click away.
const groups = [
  ['Mobile apps', Smartphone, 'Android and iOS from one Flutter codebase, published in your own store accounts.', ['flutter-app-developer', 'hire-flutter-developer', 'custom-mobile-app-development', 'android-app-developer', 'ios-app-developer']],
  ['Shopify', ShoppingBag, 'Stores, themes and apps, from the developer behind Packly on the Shopify App Store.', ['shopify-developer', 'flutter-app-for-shopify-store']],
  ['Websites', Globe, 'Fast business websites that load quickly and show up on Google.', ['website-developer', 'web-designer', 'nextjs-developer', 'wordpress-developer']],
  ['Backend & cloud', Server, 'APIs, admin panels and the servers behind your app.', ['backend-developer', 'laravel-developer', 'nodejs-developer', 'full-stack-developer', 'system-architect', 'aws-developer', 'google-cloud-firebase-developer']],
  ['Business software', Layers, 'ERP, SaaS products and dashboards built around how you work.', ['software-developer', 'erp-software-developer', 'saas-developer', 'data-analyst', 'freelance-developer']],
  ['AI, SEO & social', Sparkles, 'AI features that save real time, SEO for Google and AI answers, and social media.', ['ai-developer', 'claude-ai-developer', 'seo-services', 'ai-search-optimization', 'social-media-manager']],
].map(([title, Icon, text, slugs]) => ({title, Icon, text, items: slugs.map(slug => services.find(s => s.slug === slug) || (() => { throw Error('Unknown service ' + slug); })())}));
const grouped = new Set(groups.flatMap(g => g.items.map(s => s.slug)));
const ungrouped = services.filter(s => !grouped.has(s.slug));
if (ungrouped.length) throw Error('Add these services to a homepage group: ' + ungrouped.map(s => s.slug).join(', '));
const steps = [
  ['01', 'A short call', 'On WhatsApp or video. You explain the idea; I ask about users, budget and deadline.'],
  ['02', 'Written scope', 'Screens, features, timeline and a fixed price in writing, before any payment.'],
  ['03', 'Weekly builds', 'A working build you can install every week, with code in your GitHub from day one.'],
  ['04', 'Launch & support', 'Store release in your accounts, then updates, fixes and new features.'],
];
const timeline = [
  ['2021 — Now', 'Senior Flutter Developer', 'Axis Web Art Pvt. Ltd., Jaipur', 'Lead the mobile team and own 10+ client apps end-to-end: design, architecture, Laravel / Shopify backends, testing and store release.'],
  ['2021', 'Flutter Developer', 'Vast Web India, Jaipur', 'Moved into mobile: cross-platform Flutter apps with REST API integrations.'],
  ['2019 — 2021', 'Web Designer', 'Axis Web Art Pvt. Ltd., Jaipur', 'Designed and built responsive website interfaces. Where the eye for design comes from.'],
  ['Always', 'Independent products', 'Saharan Digital Studio', 'Packly on the Shopify App Store, TapCardo / ScratchGo, WatchCoins, Loot Hub and the Aurelien Shopify theme.'],
];
const clients = [['Heal with Lark', 'Meditation & music therapy · Flutter, Laravel, GraphQL'], ['The Perfumebox', 'Shopify shopping app · 1K+ downloads'], ['Trending Fragrances', 'Shopify shopping app · Android & iOS'], ['Meena Matrimony', 'Matrimony app · Flutter'], ['Factory Cart', 'E-commerce app · Flutter, Laravel']];

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <a className="wordmark" href="/"><span className="monogram">RS</span><span className="brand-name">Ramniwas Saharan</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="/apps/">Apps</a><a href="#services">Services</a><a href="#about">About</a><a href="/blog/">Blog</a></nav>
      <a href="#contact" className="nav-cta">Let’s talk <Arrow size={16}/></a>
    </header>

    <main id="main">
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true"/>
        <div className="wrap hero-split">
          <div className="hero-copy" data-hero>
            <p className="pill"><span className="pulse"/> Available for freelance &amp; remote projects</p>
            <h1><span className="h1-kicker">Ramniwas Saharan — software &amp; app developer</span>Apps, stores &amp; software that <span className="grad">actually ship.</span></h1>
            <p className="intro">Senior Flutter developer from Sardarshahar, Rajasthan. I build Android &amp; iOS apps, Shopify stores and apps, websites and backends for clients in India and worldwide, and take them all the way to the stores.</p>
            <div className="hero-actions">
              <a className="button primary" href={wa}>Start a project <span className="button-arrow"><Arrow size={17}/></span></a>
              <a className="button ghost" href="#work">See my work <ArrowRight size={17}/></a>
            </div>
            <dl className="stats">{stats.map(([n, s, label]) => <div key={label}><dt><span data-count={n}>{n}</span>{s}</dt><dd>{label}</dd></div>)}</dl>
          </div>
          <figure className="hero-portrait">
            <img src="/images/ramniwas/ramniwas-saharan-working-laptop.webp" alt="Ramniwas Saharan working on a MacBook at an office desk, with app wireframes on a glass whiteboard behind him" width="1200" height="900" fetchPriority="high" decoding="async"/>
            <figcaption className="hero-badge hero-badge-top"><strong>10+ apps</strong><span>live on Google Play &amp; App Store</span></figcaption>
            <figcaption className="hero-badge hero-badge-bottom"><img src="/store-assets/shopify-packly-2-icon.jpg" alt="" width="36" height="36"/><span><strong>Packly</strong> on the Shopify App Store</span></figcaption>
          </figure>
        </div>
      </section>

      <div className="marquee" aria-label="Technologies I work with"><div className="marquee-track">{[...stack, ...stack].map((t, i) => <span key={i} aria-hidden={i >= stack.length}>{t}<i>✦</i></span>)}</div></div>

      <section className="section wrap" id="work">
        <div className="section-heading" data-reveal><div><p className="eyebrow">01 — Selected work</p><h2>Built from scratch. <span className="serif">Live in the real world.</span></h2></div><p>Independent products and client apps, from the first sketch to the App Store, Google Play and the Shopify App Store.</p></div>
        <div className="bento" data-stagger>
          <article className="card spot bento-packly">
            <div className="card-top"><span className="tag">Shopify app</span><span className="live"><span className="pulse"/> Live on Shopify</span></div>
            <h3>Packly</h3>
            <p>Product bundles with room for choice. Fixed packs or build-your-own bundles, with size and colour choices and inventory tracked on the real items.</p>
            <div className="card-links"><a href="https://apps.shopify.com/packly-2">View Shopify app <Arrow size={15}/></a><a href="/packly/">Product website <Arrow size={15}/></a></div>
            <div className="browser" data-parallax><div className="browser-bar"><span/><span/><span/><p>packly · built for Shopify</p></div><img src="/packly-store.jpg" alt="Packly storefront with build-your-own product packs" width="1280" height="462" loading="lazy"/></div>
          </article>
          <article className="card spot bento-tap">
            <div className="card-top"><span className="tag">Android &amp; iOS</span></div>
            <h3>TapCardo</h3>
            <p>Daily activities, coins and gift-card rewards. TapCardo on iOS, ScratchGo on Android.</p>
            <div className="card-links"><a href="https://tapcardo.com">Website <Arrow size={15}/></a><a href="https://play.google.com/store/apps/details?id=com.scratchgo.rewards">Google Play <Arrow size={15}/></a><a href="https://apps.apple.com/app/id6758565065">App Store <Arrow size={15}/></a></div>
            <div className="phone"><img src="/tapcardo-screen.jpg" alt="TapCardo mobile app preview from its App Store listing" width="320" height="480" loading="lazy"/></div>
          </article>
          <article className="card spot bento-aurelien">
            <div className="card-top"><span className="tag">Shopify theme</span></div>
            <p className="aurelien-word">AURELIEN</p>
            <p className="aurelien-line"><span className="serif">less, but better.</span></p>
            <h3>Aurelien</h3>
            <p>A premium Shopify theme with its own setup guide and merchant support site.</p>
            <div className="card-links"><a href="https://ramniwas.in/aurelien-theme-guide/">Support site <Arrow size={15}/></a></div>
          </article>
          <article className="card spot bento-clients">
            <div className="card-top"><span className="tag">Client apps · Axis Web Art</span></div>
            <h3>10+ apps for clients</h3>
            <ul className="client-list">{clients.map(([n, d]) => <li key={n}><strong>{n}</strong><span>{d}</span></li>)}</ul>
          </article>
        </div>
      </section>

      <section className="wrap apps-strip" id="apps" data-reveal>
        <p className="eyebrow">More apps live on the stores</p>
        <div className="apps-strip-row">
          {apps.map(app => <a key={app.slug} href={`/apps/${app.slug}/`} className="apps-strip-item"><img src={app.icon} alt={`${app.name} app icon`} width="56" height="56" loading="lazy"/><span>{app.name}</span></a>)}
          <a href="/apps/" className="apps-strip-all">All apps <ArrowRight size={16}/></a>
        </div>
      </section>

      <section className="section wrap" id="services">
        <div className="section-heading" data-reveal><div><p className="eyebrow">02 — Services</p><h2>One developer. <span className="serif">The whole stack.</span></h2></div><p>Apps, websites, stores, ERP, SaaS, backends and reports — one person to talk to, in English or Hindi.</p></div>
        <div className="service-groups" data-stagger>{groups.map(({title, Icon, text, items}) => <article key={title} className="card spot service-group">
          <span className="service-icon"><Icon size={22} strokeWidth={1.6}/></span>
          <h3>{title}</h3>
          <p>{text}</p>
          <ul>{items.map(s => <li key={s.slug}><a href={`/services/${s.slug}/`}>{s.name}<ArrowUpRight size={15}/></a></li>)}</ul>
        </article>)}</div>
      </section>

      <section className="section wrap process" id="process">
        <div className="section-heading" data-reveal><div><p className="eyebrow">03 — How it works</p><h2>Clear steps. <span className="serif">No surprises.</span></h2></div><p>The same four steps for an app, a Shopify store or a website.</p></div>
        <ol className="process-steps" data-stagger>{steps.map(([n, t, d]) => <li key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>

      <section className="section wrap about" id="about">
        <div className="about-photo" data-reveal>
          <div className="photo-frame"><img src="/ramniwas-saharan.jpg" alt="Ramniwas Saharan working on a laptop" width="800" height="1000" loading="lazy"/></div>
          <div className="photo-badge"><MapPin size={14}/> Sardarshahar · Jaipur</div>
        </div>
        <div>
          <div data-reveal><p className="eyebrow">04 — About</p><h2>Design eye. <span className="serif">Engineer’s hands.</span></h2>
            <p className="large-copy">I’m Ramniwas, a developer who likes making complicated things feel simple.</p>
            <p>I started in 2019 as a web designer, moved into Flutter in 2021, and today lead the mobile team at Axis Web Art in Jaipur. Alongside client work I build my own products through Saharan Digital Studio — the same hands-on approach every time: understand the problem, make the interface clear, and carry the details through to launch.</p>
          </div>
          <ol className="timeline" data-stagger>{timeline.map(([when, role, where, text]) => <li key={role}><span className="when">{when}</span><div><h3>{role}</h3><p className="where">{where}</p><p>{text}</p></div></li>)}</ol>
          <div className="about-links"><a className="text-link" href="/about/">More about Ramniwas <Arrow size={16}/></a><a className="text-link" href="https://www.linkedin.com/in/ramniwas-saharan">LinkedIn <Arrow size={16}/></a></div>
        </div>
      </section>

      <section className="about-photos wrap" aria-label="Photos of Ramniwas Saharan">
        <div className="about-photo-grid">
          {homePhotos.map(({caption, ...p}) => <figure key={p.src}><img {...p} loading="lazy" decoding="async"/><figcaption>{caption}</figcaption></figure>)}
        </div>
      </section>

      <section className="section wrap locations" data-reveal>
        <p className="eyebrow">05 — Where I work</p>
        <h2>Based in Rajasthan. <span className="serif">Building for the world.</span></h2>
        <nav className="city-row" aria-label="Locations"><a href="/software-developer-sardarshahar/"><MapPin size={15}/> Sardarshahar</a><a href="/website-developer-sardarshahar/"><MapPin size={15}/> Website developer in Sardarshahar</a><a href="/app-developer-sardarshahar/"><MapPin size={15}/> App developer in Sardarshahar</a><a href="/hi/" hrefLang="hi"><MapPin size={15}/> सरदारशहर (हिंदी)</a>{cities.map(c => <a key={c.slug} href={`/developer/${c.slug}/`}><MapPin size={15}/> {c.linkText || c.city}</a>)}<span>· remote clients in USA, UK, UAE, Australia &amp; more</span></nav>
      </section>

      <section className="section wrap latest-posts">
        <div className="section-heading" data-reveal><div><p className="eyebrow">06 — From the blog</p><h2>Notes from <span className="serif">real projects.</span></h2></div><a className="text-link" href="/blog/">All articles <Arrow size={16}/></a></div>
        <div className="latest-grid" data-stagger>{getPosts('en').slice(0, 3).map(p => <a key={p.slug} href={postPath(p)} className="latest-card">
          {p.cover && <img src={p.cover} alt={p.coverAlt} width="1200" height="675" loading="lazy" decoding="async"/>}
          <time dateTime={p.date}>{p.date}</time>
          <h3>{p.title}</h3>
        </a>)}</div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, '\\u003c')}}/>
      <section className="faq section wrap">
        <div data-reveal><p className="eyebrow">07 — Quick answers</p><h2>Good to <span className="serif">know.</span></h2></div>
        <div data-stagger>
          <details><summary>What does Ramniwas Saharan build?<Plus size={18}/></summary><p>Flutter apps for Android and iOS, Shopify stores, themes and apps, WordPress and Next.js websites, Laravel APIs and admin panels, ERP and SaaS software, and data dashboards. Packly and TapCardo are examples of my own products.</p></details>
          <details><summary>Is Ramniwas Saharan a freelancer or a software company?<Plus size={18}/></summary><p>I’m a freelance software, app and web developer and run Saharan Digital Studio from Sardarshahar, Churu. I take projects directly from businesses, schools, startups and agencies in India and worldwide, and I also work as a Senior Flutter Developer at Axis Web Art, Jaipur.</p></details>
          <details><summary>Where can I try your live products?<Plus size={18}/></summary><p><a href="https://apps.shopify.com/packly-2">Packly is on the Shopify App Store</a>. Browse <a href="/apps/">all my published Android and iOS apps</a>, including WatchCoins, Loot Hub, ScratchGo, TapCardo, HRJ School Bani and Dream Science School.</p></details>
          <details><summary>Do you work with clients in Sardarshahar, Churu and Jaipur?<Plus size={18}/></summary><p>Yes. I’m from Sardarshahar in Churu district (Rajasthan 331403) and work in Jaipur, and I build apps, websites and Shopify stores for businesses and schools in <a href="/developer/churu/">Churu</a>, <a href="/developer/jaipur/">Jaipur</a>, <a href="/developer/bikaner/">Bikaner</a>, <a href="/developer/sikar/">Sikar</a> and across India.</p></details>
          <details><summary>How much does an app, website or software cost?<Plus size={18}/></summary><p>It depends on the features you need. Send your idea on <a href={wa}>WhatsApp (+91 74248 91134)</a> and I’ll reply with a clear scope, timeline and quote.</p></details>
          <details><summary>How can we discuss a project?<Plus size={18}/></summary><p>Email <a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a> or <a href={wa}>message me on WhatsApp</a> with what you’d like to build.</p></details>
        </div>
      </section>

      <section className="contact wrap" id="contact">
        <div className="contact-panel spot" data-reveal>
          <p className="eyebrow">Have something in mind?</p>
          <h2>Your next idea. <span className="serif">Let’s build it.</span></h2>
          <p>Tell me what you want to build. You get a clear scope, timeline and fixed quote — usually the same day.</p>
          <div className="contact-actions">
            <a className="button primary" href={wa}><MessageCircle size={18}/> WhatsApp me <span className="button-arrow"><Arrow size={17}/></span></a>
            <a className="button ghost" href="mailto:ramniwassharan902@gmail.com"><Mail size={17}/> ramniwassharan902@gmail.com</a>
            <a className="button ghost" href="tel:+917424891134"><Phone size={17}/> +91 74248 91134</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer wrap">
      <div className="footer-brand"><a className="wordmark" href="/"><span className="monogram">RS</span><span className="brand-name">Ramniwas Saharan</span></a><p>Freelance software, app &amp; web developer.<br/>Sardarshahar, Churu, Rajasthan 331403 · Jaipur · India &amp; worldwide.</p>
        <div className="socials"><a href="https://github.com/ramniwas08" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/in/ramniwas-saharan" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="https://instagram.com/ramniwas_s08" aria-label="Instagram @ramniwas_s08"><Instagram size={18}/></a><a href="mailto:ramniwassharan902@gmail.com" aria-label="Email"><Mail size={18}/></a></div></div>
      <nav aria-label="Services"><h3>Services</h3>{services.map(s => <a key={s.slug} href={`/services/${s.slug}/`}>{s.name}</a>)}</nav>
      <nav aria-label="Work"><h3>Work</h3><a href="/about/">About Ramniwas</a><a href="/apps/">All apps</a><a href="https://apps.shopify.com/packly-2">Packly</a><a href="https://tapcardo.com">TapCardo</a><a href="https://github.com/ramniwas08">GitHub</a></nav>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ramniwas Saharan</span><a href="#main">Back to top ↑</a></div>
    </footer>
  </>;
}
