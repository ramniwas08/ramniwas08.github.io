import {ArrowUpRight, Check, Plus} from 'lucide-react';
import {services, cities} from '../../data/seo-pages';

const base = 'https://ramniwas.in';
const path = '/about/';
const Arrow = () => <ArrowUpRight size={16} aria-hidden="true"/>;

const facts = [
  ['Full name', 'Ramniwas Saharan'],
  ['Role', 'Senior Flutter Developer and freelance software developer'],
  ['Current position', 'Senior Flutter Developer, Axis Web Art Pvt. Ltd., Jaipur (since September 2021)'],
  ['Experience', '6+ years in software (web design from 2019, Flutter since 2021)'],
  ['Based in', 'Sardarshahar, Churu district and Jaipur, Rajasthan, India'],
  ['Works with', 'Clients across India and remotely worldwide'],
  ['Builds', 'Android & iOS apps (Flutter), Shopify stores and apps, SaaS products, custom ERP, WordPress and Next.js websites, Laravel backends, data dashboards'],
  ['Own products', 'Packly (Shopify App Store), TapCardo / ScratchGo, WatchCoins, Loot Hub, Aurelien Shopify theme'],
  ['Education', 'BA, Govt. Lohia College, Churu (2017–2020)'],
  ['Languages', 'English, Hindi'],
  ['Contact', 'ramniwassharan902@gmail.com · +91 74248 91134 · Instagram @ramniwas_s08'],
];

const faqs = [
  ['Who is Ramniwas Saharan?', 'Ramniwas Saharan is a software and app developer from Sardarshahar in Churu district, Rajasthan, India. Ramniwas works as a Senior Flutter Developer at Axis Web Art in Jaipur and as a freelance developer for clients in India and worldwide. Ramniwas builds Flutter apps for Android and iOS, Shopify stores and apps, SaaS products, custom ERP software, WordPress and Next.js websites and Laravel backends.'],
  ['What has Ramniwas Saharan built?', 'Ramniwas has shipped 10+ client apps, including Heal with Lark, The Perfumebox, Trending Fragrances, Meena Matrimony and Factory Cart. Ramniwas’s own products are Packly, a bundle builder on the Shopify App Store, the TapCardo / ScratchGo rewards app, WatchCoins, Loot Hub and the Aurelien Shopify theme.'],
  ['Is Ramniwas Saharan available for freelance work?', 'Yes. Ramniwas takes freelance projects for apps, Shopify, SaaS, ERP and websites, working remotely with clients worldwide and in person in Sardarshahar, Churu and Jaipur.'],
  ['How do I contact Ramniwas Saharan?', 'WhatsApp or call +91 74248 91134, email ramniwassharan902@gmail.com, or message @ramniwas_s08 on Instagram.'],
];

const certs = ['Claude Code in Action — Anthropic (2026)', 'Flutter Essential Training — LinkedIn Learning (2026)', 'Complete Guide to SwiftUI — LinkedIn Learning (2026)', 'Advanced Kotlin Database Development — LinkedIn Learning (2026)', 'Store Listing Certificate — Google Play Academy (2026)', 'CCC (Course on Computer Concepts) — NIELIT'];

// Photos of Ramniwas Saharan; alt text describes only what each picture shows.
const photos = [
  ['working-laptop', 'Ramniwas Saharan working on a MacBook at an office desk, with app wireframes on a glass whiteboard behind him'],
  ['developer-office', 'Ramniwas Saharan, software developer, sitting at his desk beside a window'],
  ['client-meeting', 'Ramniwas Saharan seated at the head of a conference table'],
  ['office-library', 'Ramniwas Saharan in a brown jacket, seated in front of a bookshelf'],
  ['rooftop', 'Ramniwas Saharan on a rooftop terrace at sunset'],
  ['portrait', 'Portrait of Ramniwas Saharan in a navy blazer'],
];

export const metadata = {
  title: {absolute: 'About Ramniwas Saharan — Software & App Developer, Rajasthan, India'},
  description: 'Who is Ramniwas Saharan? Senior Flutter Developer at Axis Web Art, Jaipur and freelance software developer from Sardarshahar, Churu. 6+ years, 10+ apps shipped, creator of Packly. Apps, Shopify, SaaS, ERP and websites.',
  alternates: {canonical: path},
  openGraph: {type: 'profile', url: path, title: 'About Ramniwas Saharan', description: 'Software & app developer from Rajasthan, India. Flutter, Shopify, SaaS, ERP and web.'},
  twitter: {card: 'summary_large_image', title: 'About Ramniwas Saharan — Software & App Developer'},
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {'@type': 'AboutPage', '@id': base + path, url: base + path, name: 'About Ramniwas Saharan', mainEntity: {'@id': base + '/#person'}, isPartOf: {'@id': base + '/#website'}},
    {'@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
      {'@type': 'ListItem', position: 2, name: 'About', item: base + path},
    ]},
  ],
};

export default function About() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main>
      <section className="app-detail-hero wrap">
        <div>
          <p className="eyebrow">ABOUT · RAMNIWAS SAHARAN</p>
          <h1>Ramniwas Saharan, <span className="serif">software &amp; app developer.</span></h1>
          <p className="detail-lead">{faqs[0][1]}</p>
          <div className="detail-store-actions">
            <a className="button dark" href="https://wa.me/917424891134">Hire Ramniwas <span className="button-arrow"><Arrow/></span></a>
            <a className="text-link" href="/apps/">See published apps <Arrow/></a>
          </div>
        </div>
        <div className="detail-icon-stage">
          <img src="/ramniwas-saharan.jpg" alt="Portrait of Ramniwas Saharan, software developer" width="150" height="150" style={{objectPosition: 'center 25%'}}/>
          <span>Sardarshahar · Jaipur · Remote worldwide</span>
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">AT A GLANCE</p>
          <h2>Key facts</h2>
          <p>A short, factual profile. Every product listed here has a public store page you can check.</p>
        </div>
        <dl className="detail-features fact-list">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">CERTIFICATIONS</p>
          <h2>Always learning</h2>
          <p>Recent courses and certificates alongside day-to-day client work.</p>
        </div>
        <div className="detail-features"><h3>Certificates</h3><ul>{certs.map(c => <li key={c}><Check size={16}/>{c}</li>)}</ul></div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">ELSEWHERE</p>
          <h2>Public profiles</h2>
          <p>The same person on every platform.</p>
        </div>
        <div className="detail-features"><ul>
          {[['GitHub', 'https://github.com/ramniwas08'], ['LinkedIn', 'https://www.linkedin.com/in/ramniwas-saharan'], ['Instagram', 'https://instagram.com/ramniwas_s08'], ['Google Play developer', 'https://play.google.com/store/apps/dev?id=6815983645397372420'], ['App Store developer', 'https://apps.apple.com/in/developer/ramniwas-ramniwas/id1872939489'], ['Shopify App Store — Packly', 'https://apps.shopify.com/packly-2']].map(([n, u]) => <li key={n}><Check size={16}/><a href={u} rel="me">{n} <Arrow/></a></li>)}
        </ul></div>
      </section>

      <section className="faq section wrap">
        <div><p className="eyebrow">QUESTIONS</p><h2>Frequently <span className="serif">asked.</span></h2></div>
        <div>{faqs.map(([q, a]) => <details key={q} open={q === faqs[0][0]}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>

      <section className="app-detail-body wrap">
        <div><p className="eyebrow">SERVICES</p><nav aria-label="Services" className="chips">{services.map(s => <a key={s.slug} href={`/services/${s.slug}/`} style={{fontSize: 13, padding: '7px 13px'}}>{s.name}</a>)}</nav></div>
        <div><p className="eyebrow">LOCATIONS</p><nav aria-label="Locations" className="chips"><a href="/software-developer-sardarshahar/" style={{fontSize: 13, padding: '7px 13px'}}>Sardarshahar</a>{cities.map(c => <a key={c.slug} href={`/developer/${c.slug}/`} style={{fontSize: 13, padding: '7px 13px'}}>{c.city}</a>)}</nav></div>
      </section>
      <section className="about-photos wrap" aria-labelledby="photos-title">
        <p className="eyebrow">PHOTOS</p>
        <h2 id="photos-title">Ramniwas Saharan at work</h2>
        <div className="about-photo-grid">
          {photos.map(([file, alt]) => <img key={file} src={`/images/ramniwas/ramniwas-saharan-${file}.webp`} alt={alt} width="1200" height="900" loading="lazy" decoding="async"/>)}
        </div>
      </section>
    </main>
    <footer className="detail-footer wrap"><a href="/">Back to portfolio</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </>;
}
