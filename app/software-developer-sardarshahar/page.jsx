import {ArrowUpRight, Smartphone, ShoppingBag, Code2, Check, MapPin, Plus} from 'lucide-react';

const base = 'https://ramniwas.in';
const path = '/software-developer-sardarshahar/';
const Arrow = () => <ArrowUpRight size={17} aria-hidden="true"/>;

const areas = ['Sardarshahar', 'Churu', 'Ratangarh', 'Taranagar', 'Sujangarh', 'Rajgarh (Sadulpur)', 'Bikaner', 'Jhunjhunu', 'Hanumangarh', 'Sikar', 'Jaipur', 'Anywhere in India (remote)'];

const faqs = [
  ['Who is a good software developer in Sardarshahar?',
   'Ramniwas Saharan is a software and app developer from Sardarshahar in Churu district, Rajasthan. Ramniwas builds Android and iOS apps in Flutter, Shopify stores and apps, and websites. Five of Ramniwas’s apps are live on Google Play and the App Store, and Ramniwas’s Shopify app Packly is on the Shopify App Store.'],
  ['Can you build an Android or iOS app for my business in Churu?',
   'Yes. I design and build the app in Flutter, so one codebase runs on both Android and iOS, and I handle publishing to Google Play and the App Store. I have shipped reward apps, games and school-management apps such as HRJ School Bani and Dream Science School.'],
  ['Do you make websites and online stores for shops and schools in Sardarshahar?',
   'Yes. I build business websites, school apps and portals, and Shopify online stores, including product pages, payments, bundles and WhatsApp ordering.'],
  ['How much does an app or website cost?',
   'It depends on the features you need. Send your idea on WhatsApp at +91 74248 91134 and I will reply with a clear scope, timeline and quote.'],
  ['Do you work with clients outside Sardarshahar and Churu?',
   'Yes. I work with clients in Jaipur, across Rajasthan and all over India, mostly remotely over WhatsApp and video calls. Clients in and around Sardarshahar can also meet in person.'],
  ['How can I contact Ramniwas Saharan?',
   'WhatsApp or call +91 74248 91134, or email ramniwassharan902@gmail.com. Instagram: @ramniwas_s08.'],
];

export const metadata = {
  title: 'Software & App Developer in Sardarshahar, Churu',
  description: 'Ramniwas Saharan is a software and app developer in Sardarshahar, Churu (Rajasthan). Android & iOS apps in Flutter, websites and Shopify stores. 5 apps live. Call or WhatsApp +91 74248 91134.',
  keywords: ['software developer in Sardarshahar', 'app developer Sardarshahar', 'software developer Churu', 'local software development Sardarshahar', 'local software company Churu', 'software developer in Sardar Shahar', 'web and app developer Sardarshahr', 'website developer Churu', 'Flutter developer Rajasthan', 'Ramniwas Saharan', 'Ramniwas developer', 'सरदारशहर सॉफ्टवेयर डेवलपर', 'चूरू ऐप डेवलपर'],
  alternates: {canonical: path, languages: {'en-IN': path, 'hi-IN': '/hi/'}},
  openGraph: {url: path, title: 'Ramniwas Saharan — Software & App Developer in Sardarshahar, Churu', description: 'Android & iOS apps, websites and Shopify stores, built in Sardarshahar for businesses across Rajasthan and India.'},
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': base + path + '#service',
      name: 'Software Developer Ramniwas',
      alternateName: ['Ramniwas Saharan — Software & App Developer', 'Ramniwas Developer', 'Saharan Digital Studio'],
      url: base + path,
      image: [base + '/images/ramniwas/ramniwas-saharan-developer-office.webp', base + '/ramniwas-saharan.jpg'],
      telephone: '+917424891134',
      email: 'ramniwassharan902@gmail.com',
      address: {'@type': 'PostalAddress', streetAddress: 'Behind the Arjun Club Hospital', addressLocality: 'Sardarshahar', addressRegion: 'Rajasthan', postalCode: '331403', addressCountry: 'IN'},
      geo: {'@type': 'GeoCoordinates', latitude: 28.4454781, longitude: 74.5037739},
      hasMap: 'https://www.google.com/maps?cid=10036268359597450490',
      openingHoursSpecification: {'@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '17:00'},
      areaServed: areas.slice(0, -1).map(name => ({'@type': 'City', name})).concat([{'@type': 'Country', name: 'India'}]),
      founder: {'@id': base + '/#person'},
      knowsLanguage: ['en', 'hi'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Software development services',
        itemListElement: ['Android & iOS app development (Flutter)', 'Website & web app development', 'Shopify store & app development', 'School and business management apps']
          .map(name => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name}})),
      },
      sameAs: ['https://www.google.com/maps?cid=10036268359597450490', 'https://github.com/ramniwas08', 'https://www.linkedin.com/in/ramniwas-saharan', 'https://instagram.com/ramniwas_s08'],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}})),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
        {'@type': 'ListItem', position: 2, name: 'Software developer in Sardarshahar', item: base + path},
      ],
    },
  ],
};

const services = [
  [Smartphone, 'Android & iOS apps', 'One Flutter codebase for both platforms, from design to Play Store and App Store release. Reward apps, games, school and business apps.', ['Flutter', 'Firebase', 'Play Store', 'App Store']],
  [Code2, 'Websites & web apps', 'Fast, mobile-friendly websites for shops, schools, clinics and startups, plus admin panels and custom dashboards.', ['Next.js', 'React', 'SEO', 'Admin panels']],
  [ShoppingBag, 'Shopify stores & apps', 'Online stores that sell: product pages, bundles, payments and WhatsApp ordering. Creator of the Packly Shopify app.', ['Shopify', 'Liquid', 'Payments', 'Bundles']],
];

export default function SardarshaharDeveloper() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main>
      <section className="app-detail-hero wrap">
        <div>
          <p className="eyebrow"><MapPin size={13}/> SARDARSHAHAR · CHURU · RAJASTHAN</p>
          <h1>Software &amp; app developer in <span className="serif">Sardarshahar, Churu</span></h1>
          <p className="detail-lead">I’m Ramniwas Saharan, a software developer from Sardarshahar (Sardar Shahar / Sardarshahr), Churu. I build Android and iOS apps in Flutter, websites and Shopify stores for businesses in Sardarshahar, Churu, Jaipur and across India. Five of my apps are live on Google Play and the App Store.</p>
          <div className="detail-store-actions">
            <a className="button dark" href="https://wa.me/917424891134?text=Hi%20Ramniwas%2C%20I%20want%20to%20discuss%20a%20project">Chat on WhatsApp <span className="button-arrow"><Arrow/></span></a>
            <a className="text-link" href="tel:+917424891134">Call +91 74248 91134 <Arrow/></a>
            <a className="text-link" href="mailto:ramniwassharan902@gmail.com">Email me <Arrow/></a>
          </div>
        </div>
        <div className="detail-icon-stage">
          <img src="/images/ramniwas/ramniwas-saharan-developer-office.webp" alt="Ramniwas Saharan, software developer in Sardarshahar" width="150" height="150" style={{objectPosition: '18% 25%'}}/>
          <span>Software Developer Ramniwas · Sardarshahar</span>
        </div>
      </section>

      <section className="section wrap" style={{paddingTop: 40}}>
        <div className="section-heading"><div><p className="eyebrow">WHAT I BUILD</p><h2>Apps, websites and stores.<br/><span className="serif">Built locally, shipped worldwide.</span></h2></div></div>
        <div className="services">
          {services.map(([Icon, title, text, chips], i) => <article key={title}><Icon size={28} strokeWidth={1.3}/><span className="service-num">0{i + 1}</span><h3>{title}</h3><p>{text}</p><div className="chips">{chips.map(c => <span key={c}>{c}</span>)}</div></article>)}
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">PROOF OF WORK</p>
          <h2>Apps live on the stores</h2>
          <p>Every app below was designed, built and published by me. Open any of them to see screenshots and store links.</p>
          <div className="detail-store-actions"><a className="button dark" href="/apps/">See all apps <span className="button-arrow"><Arrow/></span></a><a className="text-link" href="/packly/">Packly for Shopify <Arrow/></a></div>
        </div>
        <div className="detail-features">
          <h3>Selected work</h3>
          <ul>
            {['TapCardo / ScratchGo: rewards app on Android & iOS', 'WatchCoins and Loot Hub on Google Play', 'HRJ School Bani: school app on the App Store', 'Dream Science School: school management app', 'Packly: bundle builder on the Shopify App Store'].map(t => <li key={t}><Check size={16}/>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">AREAS I SERVE</p>
          <h2>Sardarshahar, Churu and beyond</h2>
          <p>Based in Sardarshahar, I work with businesses, schools and startups across Churu district and Rajasthan, and with clients anywhere in India remotely.</p>
        </div>
        <div className="detail-features"><div className="chips">{areas.map(a => <span key={a} style={{fontSize: 12, padding: '6px 12px'}}>{a}</span>)}</div></div>
      </section>

      <section className="faq section wrap">
        <div><p className="eyebrow">QUESTIONS</p><h2>Hiring a developer <span className="serif">in Sardarshahar.</span></h2></div>
        <div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>
    </main>
    <footer className="detail-footer wrap"><a href="/">Back to portfolio</a><a href="/app-developer-sardarshahar/">App developer in Sardarshahar</a><a href="/website-developer-sardarshahar/">Website developer in Sardarshahar</a><a href="/hi/" hrefLang="hi">हिंदी में</a><a href="/developer/churu/">App developer in Churu</a><a href="/developer/jaipur/">App developer in Jaipur</a><a href="/developer/bikaner/">Bikaner</a><a href="/developer/sikar/">Sikar</a><a href="/developer/rajasthan/">Rajasthan</a><a href="/services/freelance-developer/">All services</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </>;
}
