import {ArrowUpRight, Check, MapPin, Plus} from 'lucide-react';

const base = 'https://ramniwas.in';
const path = '/website-developer-sardarshahar/';
const title = 'Website Developer in Sardarshahar — Website Banane Wala';
const description = 'Website banwani hai? Ramniwas Saharan is a website developer in Sardarshahar, Churu. Websites for shops, schools, clinics and businesses, with WhatsApp enquiries and Google setup. Call +91 74248 91134.';
const wa = 'https://wa.me/917424891134?text=' + encodeURIComponent('Namaste Ramniwas ji, mujhe website banwani hai. Main Sardarshahar / Churu se hoon.');
const maps = 'https://www.google.com/maps?cid=10036268359597450490';
const Arrow = () => <ArrowUpRight size={17} aria-hidden="true"/>;

// Facts here must match the Google Business Profile and data/seo-pages.js.
// The first four questions are in Roman Hindi because that is how local customers type and speak them.
const faqs = [
  ['Mujhe website banwani hai, Sardarshahar me kaun banata hai?',
   'Ramniwas Saharan Sardarshahar me website aur mobile app banate hain. Business ka naam Software Developer Ramniwas hai, pata: Behind the Arjun Club Hospital, Sardarshahar 331403. Call ya WhatsApp: +91 74248 91134.', 'hi-Latn'],
  ['Mujhe website aur app dono banwana hai. Kya ek hi developer dono bana dega?',
   'Haan. Website, Android app aur iPhone app teeno main hi banata hoon, isliye aapko alag-alag logon se baat nahi karni padti. Pehle website bana kar baad me app bhi jod sakte hain.', 'hi-Latn'],
  ['Website banwane me kitna kharcha aata hai?',
   'Ye is par depend karta hai ki kitne page chahiye, online payment chahiye ya sirf WhatsApp enquiry, aur photo aur text taiyar hain ya nahi. WhatsApp par apna kaam bataiye, main likhit me scope, samay aur daam bhej dunga. Domain aur hosting ka saalana kharcha alag se likha hota hai.', 'hi-Latn'],
  ['Website kitne din me ban jati hai?',
   'Text aur photo milne ke baad ek simple business website me aam taur par 1 se 2 hafte lagte hain. Online store ya school portal me zyada samay lagta hai.', 'hi-Latn'],
  ['Kya aamne-saamne baith kar website ya app banwa sakte hain?',
   'Haan, Sardarshahar me mil kar baat kar sakte hain. Pata: Behind the Arjun Club Hospital, Sardarshahar 331403. Aane se pehle +91 74248 91134 par call karke time le lijiye. Milne ke baad scope, samay aur daam likhit me milta hai.', 'hi-Latn'],
  ['Team se banwana chahiye ya ek developer se?',
   'Main freelance developer hoon, isliye aap seedha usi se baat karte hain jo aapki website aur app banata hai. Dukaan, school ya chhote business ke kaam ke liye aam taur par itna kaafi hota hai. Agar project itna bada ho ki ek saath kai log chahiye, to main shuru me hi bata dunga.', 'hi-Latn'],
  ['Who makes websites in Sardarshahar?',
   'Ramniwas Saharan is a website and app developer based in Sardarshahar (also written Sardar Shahar or Sardarshahr), Churu district, Rajasthan. The Google Maps listing is Software Developer Ramniwas.'],
  ['Will my shop or school show up on Google?',
   'I set up Search Console, page titles, a sitemap and your Google Business Profile link so Google can find and understand the site. Your position also depends on reviews and competition, and nobody can honestly guarantee the first place.'],
  ['Who owns the domain and the website?',
   'You do. The domain and hosting are registered in your name, and you get the login details when the site goes live.'],
  ['Can we meet before starting?',
   'Yes. We can meet in and around Sardarshahar, or talk on a phone or video call in Hindi or English.'],
];

export const metadata = {
  title, description,
  keywords: ['website developer in Sardarshahar', 'website banane wala Sardarshahar', 'website banwana hai Sardarshahar', 'web designer Sardarshahar', 'website developer Sardar Shahar', 'website developer Churu', 'website aur app banane wala Sardarshahar', 'सरदारशहर वेबसाइट बनाने वाला', 'Ramniwas Saharan'],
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
      name: 'Website development in Sardarshahar',
      serviceType: 'Website design and development',
      description, url: base + path,
      areaServed: [{'@type': 'City', name: 'Sardarshahar', alternateName: ['Sardar Shahar', 'Sardarshahr', 'सरदारशहर']}, ...['Churu', 'Ratangarh', 'Taranagar'].map(name => ({'@type': 'City', name}))],
      provider: {'@type': 'ProfessionalService', '@id': base + '/software-developer-sardarshahar/#service', name: 'Software Developer Ramniwas', url: base + '/software-developer-sardarshahar/', telephone: '+917424891134', image: base + '/ramniwas-saharan.jpg', hasMap: maps, address: {'@type': 'PostalAddress', streetAddress: 'Behind the Arjun Club Hospital', addressLocality: 'Sardarshahar', addressRegion: 'Rajasthan', postalCode: '331403', addressCountry: 'IN'}},
    },
    {'@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
      {'@type': 'ListItem', position: 2, name: 'Website developer in Sardarshahar', item: base + path},
    ]},
  ],
};

const kinds = [
  ['Shops and businesses', 'Your products, photos, timings and location on one site, with a button that sends the customer straight to your WhatsApp.', ['Products', 'WhatsApp', 'Google Maps']],
  ['Schools and coaching', 'Courses, results, photos and an admission form that parents can fill in on their phone.', ['Admissions', 'Notices', 'Gallery']],
  ['Online stores', 'Sell across India with product pages, UPI and card payments and order tracking, built on Shopify or WooCommerce.', ['Shopify', 'UPI', 'Orders']],
];

const checks = [
  'The domain and hosting are in your name',
  'The yearly renewal cost is written in the quote',
  'The site opens quickly on a normal phone',
  'Call and WhatsApp buttons are on every page',
  'You know who makes small changes later, and at what cost',
];

const work = [
  ['/', 'ramniwas.in', 'this website, in English and Hindi'],
  ['https://tapcardo.com', 'tapcardo.com', 'website for my TapCardo app'],
  ['/packly/', 'Packly', 'product site for my Shopify app'],
  ['/aurelien-theme-guide/', 'Aurelien', 'support site for a Shopify theme'],
];

export default function SardarshaharWebsiteDeveloper() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main>
      <section className="app-detail-hero wrap">
        <div>
          <p className="eyebrow"><MapPin size={13}/> WEBSITES · SARDARSHAHAR · CHURU</p>
          <h1>Website developer in <span className="serif">Sardarshahar</span></h1>
          <p className="detail-lead">I’m Ramniwas Saharan. I make websites for shops, schools, clinics and businesses in Sardarshahar and Churu district. If you need a mobile app as well, I build that too.</p>
          <p className="detail-lead" lang="hi-Latn">Website ya app banwana hai? WhatsApp par apna kaam bataiye. Main Hindi me samjha kar likhit me daam aur samay bhej dunga.</p>
          <div className="detail-store-actions">
            <a className="button dark" href={wa}>WhatsApp par baat karein <span className="button-arrow"><Arrow/></span></a>
            <a className="text-link" href="tel:+917424891134">Call +91 74248 91134 <Arrow/></a>
          </div>
        </div>
        <div className="detail-icon-stage">
          <img src="/ramniwas-saharan.jpg" alt="Ramniwas Saharan, website developer in Sardarshahar" width="150" height="150" style={{objectPosition: 'center 25%'}}/>
          <span>Software Developer Ramniwas · Sardarshahar</span>
        </div>
      </section>

      <section className="section wrap" style={{paddingTop: 40}}>
        <div className="section-heading"><div><p className="eyebrow">WEBSITES FOR LOCAL BUSINESSES</p><h2>What kind of website <span className="serif">do you need?</span></h2></div></div>
        <div className="services">
          {kinds.map(([name, text, chips], i) => <article key={name}><span className="service-num">0{i + 1}</span><h3>{name}</h3><p>{text}</p><div className="chips">{chips.map(c => <span key={c}>{c}</span>)}</div></article>)}
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">BEFORE YOU PAY ANYONE</p>
          <h2>Five things to check first</h2>
          <p>Ask these whoever you hire. The usual problem comes a year later, when the renewal is due and the domain turns out to be in someone else’s name. I wrote a longer guide on <a href="/en/blog/business-website-kaise-banwaye/" style={{textDecoration: 'underline'}}>getting a business website made</a>, also <a href="/blog/business-website-kaise-banwaye/" hrefLang="hi" style={{textDecoration: 'underline'}}>in Hindi</a>.</p>
        </div>
        <div className="detail-features"><h3>Checklist</h3><ul>{checks.map(s => <li key={s}><Check size={16}/>{s}</li>)}</ul></div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">MY WORK</p>
          <h2>Open these on your phone</h2>
          <p>See how fast they load and how easy they are to read. That is what your customers will notice too.</p>
        </div>
        <div className="detail-features"><h3>Websites</h3><ul>{work.map(([href, name, what]) => <li key={href}><Check size={16}/><span><a href={href} style={{textDecoration: 'underline'}}>{name}</a>: {what}</span></li>)}</ul></div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">FIND ME</p>
          <h2>Software Developer Ramniwas</h2>
          <p>Behind the Arjun Club Hospital, Sardarshahar, Rajasthan 331403. Open Monday to Saturday, 9 am to 5 pm.</p>
          <div className="detail-store-actions"><a className="button dark" href={maps}>Open in Google Maps <span className="button-arrow"><Arrow/></span></a></div>
        </div>
        <div className="detail-features"><h3>Areas</h3><div className="chips">{['Sardarshahar', 'Churu', 'Ratangarh', 'Taranagar', 'Sujangarh', 'Rajgarh (Sadulpur)', 'Bikaner', 'Hanumangarh'].map(a => <span key={a}>{a}</span>)}</div></div>
      </section>

      <section className="faq section wrap">
        <div><p className="eyebrow">SAWAAL-JAWAAB</p><h2>Website banwane se pehle <span className="serif">ke sawaal</span></h2></div>
        <div>{faqs.map(([q, a, lang]) => <details key={q} lang={lang}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>
    </main>
    <footer className="detail-footer wrap"><a href="/">Back to portfolio</a><a href="/app-developer-sardarshahar/">App developer in Sardarshahar</a><a href="/developer/churu/">App developer in Churu</a><a href="/software-developer-sardarshahar/">Software in Sardarshahar</a><a href="/hi/" hrefLang="hi">हिंदी में</a><a href="/services/website-developer/">Website services</a><a href="/services/social-media-manager/">Social media manager</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </>;
}
