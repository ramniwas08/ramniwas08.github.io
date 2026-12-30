import {ArrowUpRight, Check, MapPin, Plus} from 'lucide-react';

const base = 'https://ramniwas.in';
const path = '/app-developer-sardarshahar/';
const title = 'App Developer in Sardarshahar — Android & iOS Apps';
const description = 'Looking for an app developer in Sardarshahar (Sardar Shahar), Churu? Ramniwas Saharan builds Android and iPhone apps for shops, schools and businesses, and publishes them on Google Play and the App Store. WhatsApp +91 74248 91134.';
const wa = 'https://wa.me/917424891134?text=' + encodeURIComponent('Hi Ramniwas, I want to build an app. I am from Sardarshahar / Churu.');
const Arrow = () => <ArrowUpRight size={17} aria-hidden="true"/>;

// Facts here must match the store listings and data/seo-pages.js.
const faqs = [
  ['Who develops mobile apps in Sardarshahar?',
   'Ramniwas Saharan is a mobile app developer based in Sardarshahar, Churu district, Rajasthan. Ramniwas has 5+ years of Flutter experience, has shipped 10+ client apps to Google Play and the App Store, and publishes apps such as TapCardo / ScratchGo, WatchCoins and Loot Hub.'],
  ['Is there an app developer in Sardar Shahar or Sardarshahr with apps on Google Play?',
   'Yes. Sardarshahar is also written Sardar Shahar or Sardarshahr. Ramniwas Saharan is based there (Software Developer Ramniwas, behind the Arjun Club Hospital, Sardarshahar 331403) and has published TapCardo / ScratchGo, WatchCoins, Loot Hub, HRJ School Bani and Dream Science School on Google Play and the App Store, plus the Packly app on the Shopify App Store.'],
  ['How much does it cost to make an app in Sardarshahar?',
   'The price depends on the features: an app that takes orders on WhatsApp is much less work than one with online payments, live stock and an admin panel. Send your idea on WhatsApp and I reply with a written scope, timeline and fixed quote. Store fees are separate: Google Play charges US$25 once and Apple charges US$99 a year.'],
  ['How long does it take to build an app?',
   'A focused first version usually takes 4–8 weeks. A full school system or an online store with payments can take longer, and store review time varies.'],
  ['Will the app work on both Android and iPhone?',
   'Yes. I build in Flutter, so one codebase gives you an Android app and an iPhone app. You can also launch on Android first and add iPhone later.'],
  ['Who owns the app after it is published?',
   'You do. I publish from a Google Play or Apple developer account in your own name, so the app and its listing stay with you.'],
  ['Can we meet in Sardarshahar before starting?',
   'Yes. We can meet in and around Sardarshahar, or talk on a phone or video call in Hindi or English.'],
];

export const metadata = {
  title, description,
  keywords: ['app developer in Sardarshahar', 'mobile app developer Sardarshahar', 'Android app developer Sardarshahar', 'app development Sardarshahar', 'iOS app developer Churu', 'app developer in Sardar Shahar', 'app developer Sardarshahr', 'mobile app developer Sardar Shahar Churu', 'सरदारशहर ऐप डेवलपर', 'Ramniwas Saharan'],
  alternates: {canonical: path},
  openGraph: {url: path, title, description},
  twitter: {card: 'summary_large_image', title, description},
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': base + path + '#service',
      name: 'Mobile app development in Sardarshahar',
      serviceType: 'Android and iOS app development',
      description, url: base + path,
      areaServed: [{'@type': 'City', name: 'Sardarshahar', alternateName: ['Sardar Shahar', 'Sardarshahr', 'सरदारशहर']}, ...['Churu', 'Ratangarh', 'Taranagar'].map(name => ({'@type': 'City', name}))],
      provider: {'@type': 'ProfessionalService', '@id': base + '/software-developer-sardarshahar/#service', name: 'Software Developer Ramniwas', url: base + '/software-developer-sardarshahar/', telephone: '+917424891134', image: base + '/ramniwas-saharan.jpg', address: {'@type': 'PostalAddress', addressLocality: 'Sardarshahar', addressRegion: 'Rajasthan', addressCountry: 'IN'}},
    },
    {'@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
      {'@type': 'ListItem', position: 2, name: 'App developer in Sardarshahar', item: base + path},
    ]},
  ],
};

const ideas = [
  ['Shops and showrooms', 'Customers see your products, choose a size and send the order to your WhatsApp. Online payment and live stock can be added when you need them.', ['Catalogue', 'WhatsApp orders', 'UPI / Razorpay']],
  ['Schools and coaching', 'Parents check attendance, homework, fees and notices on their phone. Staff, students and parents each get their own login.', ['Attendance', 'Fees', 'Results']],
  ['Services and startups', 'Bookings, customer accounts, push notifications and an admin panel, or a first version of your own app idea.', ['Booking', 'Notifications', 'Admin panel']],
];

const live = [
  ['/apps/tapcardo/', 'TapCardo / ScratchGo', 'rewards app on Android and iPhone'],
  ['/apps/watchcoins/', 'WatchCoins', 'rewards app on Google Play'],
  ['/apps/loot-hub/', 'Loot Hub', 'mini-games app on Google Play'],
  ['/apps/hrj-school-bani/', 'HRJ School Bani', 'school app on the App Store'],
  ['/apps/dream-science-school/', 'Dream Science School', 'school app on the App Store'],
];

const steps = [
  'You send the idea on WhatsApp, in Hindi or English',
  'You get a written scope with screens, timeline and a fixed price',
  'I design and build the app, and you try it on your own phone',
  'I prepare the store listing and handle the Google Play and App Store review',
  'After launch I fix issues and add features as your business grows',
];

export default function SardarshaharAppDeveloper() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main>
      <section className="app-detail-hero wrap">
        <div>
          <p className="eyebrow"><MapPin size={13}/> ANDROID &amp; IOS APPS · SARDARSHAHAR</p>
          <h1>App developer in <span className="serif">Sardarshahar</span></h1>
          <p className="detail-lead">I’m Ramniwas Saharan, a mobile app developer from Sardarshahar (also written Sardar Shahar or Sardarshahr) in Churu district. I build Android and iPhone apps for local shops, schools and businesses, and take them all the way to Google Play and the App Store.</p>
          <div className="detail-store-actions">
            <a className="button dark" href={wa}>Discuss your app on WhatsApp <span className="button-arrow"><Arrow/></span></a>
            <a className="text-link" href="tel:+917424891134">Call +91 74248 91134 <Arrow/></a>
          </div>
        </div>
        <div className="detail-icon-stage">
          <img src="/ramniwas-saharan.jpg" alt="Ramniwas Saharan, app developer in Sardarshahar" width="150" height="150" style={{objectPosition: 'center 25%'}}/>
          <span>Ramniwas Saharan · 5+ years in Flutter</span>
        </div>
      </section>

      <section className="section wrap" style={{paddingTop: 40}}>
        <div className="section-heading"><div><p className="eyebrow">APPS FOR LOCAL BUSINESSES</p><h2>What an app can do <span className="serif">for you.</span></h2></div></div>
        <div className="services">
          {ideas.map(([name, text, chips], i) => <article key={name}><span className="service-num">0{i + 1}</span><h3>{name}</h3><p>{text}</p><div className="chips">{chips.map(c => <span key={c}>{c}</span>)}</div></article>)}
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">PUBLISHED APPS</p>
          <h2>Install them and check for yourself</h2>
          <p>These apps are published on my Google Play and Apple developer accounts. Each page has screenshots and the official store link.</p>
          <div className="detail-store-actions"><a className="button dark" href="/apps/">See all apps <span className="button-arrow"><Arrow/></span></a></div>
        </div>
        <div className="detail-features"><h3>Live on the stores</h3><ul>{live.map(([href, name, what]) => <li key={href}><Check size={16}/><span><a href={href} style={{textDecoration: 'underline'}}>{name}</a>: {what}</span></li>)}</ul></div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>From idea to Play Store</h2>
          <p>Not sure what your app should include? Read <a href="/en/blog/app-banwane-ka-kharcha/" style={{textDecoration: 'underline'}}>what affects the cost of an app</a> or the same guide <a href="/blog/app-banwane-ka-kharcha/" hrefLang="hi" style={{textDecoration: 'underline'}}>in Hindi</a>.</p>
        </div>
        <div className="detail-features"><h3>Five steps</h3><ul>{steps.map(s => <li key={s}><Check size={16}/>{s}</li>)}</ul></div>
      </section>

      <section className="faq section wrap">
        <div><p className="eyebrow">QUESTIONS</p><h2>Getting an app made <span className="serif">in Sardarshahar.</span></h2></div>
        <div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>
    </main>
    <footer className="detail-footer wrap"><a href="/">Back to portfolio</a><a href="/website-developer-sardarshahar/">Website developer in Sardarshahar</a><a href="/software-developer-sardarshahar/">Software in Sardarshahar</a><a href="/hi/" hrefLang="hi">हिंदी में</a><a href="/developer/churu/">App developer in Churu</a><a href="/services/android-app-developer/">Android apps</a><a href="/services/ios-app-developer/">iPhone apps</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </>;
}
