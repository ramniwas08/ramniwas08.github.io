import {ArrowUpRight, Smartphone, ShoppingBag, Code2, Check, MapPin, Plus} from 'lucide-react';

const base = 'https://ramniwas.in';
const path = '/hi/';
const Arrow = () => <ArrowUpRight size={17} aria-hidden="true"/>;

const areas = ['सरदारशहर', 'चूरू', 'रतनगढ़', 'तारानगर', 'सुजानगढ़', 'राजगढ़ (सादुलपुर)', 'बीकानेर', 'झुंझुनूं', 'हनुमानगढ़', 'सीकर', 'जयपुर', 'पूरे भारत में (ऑनलाइन)'];

const maps = 'https://www.google.com/maps?cid=10036268359597450490';

const faqs = [
  ['मुझे वेबसाइट और ऐप बनवाना है, सरदारशहर में किससे बनवाऊँ?',
   'रामनिवास सहारण सरदारशहर में वेबसाइट और मोबाइल ऐप दोनों बनाते हैं। Google Maps पर नाम है: सॉफ्टवेयर डेवलपर रामनिवास (Software Developer Ramniwas)। पता: अर्जुन क्लब हॉस्पिटल के पीछे, सरदारशहर 331403। कॉल या WhatsApp: +91 74248 91134।'],
  ['वेबसाइट या ऐप बनवाने से पहले क्या पक्का कर लेना चाहिए?',
   'डोमेन, होस्टिंग और Play Store या App Store का खाता आपके नाम पर हो। सालाना खर्च और बाद के छोटे बदलावों का दाम लिखित में लें। और डेवलपर की बनाई कोई लाइव वेबसाइट या ऐप अपने फ़ोन पर चलाकर देखें।'],
  ['क्या सरदारशहर में आमने-सामने बैठकर वेबसाइट या ऐप बनवा सकते हैं?',
   'हाँ, सरदारशहर में मिलकर बात कर सकते हैं। पता: अर्जुन क्लब हॉस्पिटल के पीछे, सरदारशहर 331403। आने से पहले +91 74248 91134 पर कॉल करके समय ले लें। मिलने के बाद स्कोप, समय और दाम लिखित में मिलता है।'],
  ['वेबसाइट और ऐप टीम से बनवाएँ या एक डेवलपर से?',
   'मैं फ्रीलांस डेवलपर हूँ, इसलिए आप सीधे उसी से बात करते हैं जो आपकी वेबसाइट और ऐप बनाता है। दुकान, स्कूल या छोटे बिज़नेस के काम के लिए आम तौर पर इतना काफ़ी होता है। अगर प्रोजेक्ट इतना बड़ा हो कि एक साथ कई लोग चाहिए, तो मैं शुरू में ही बता दूँगा।'],
  ['सरदारशहर और चूरू में अच्छा सॉफ्टवेयर डेवलपर कौन है?',
   'रामनिवास सहारण (Ramniwas Saharan) सरदारशहर, चूरू (राजस्थान) के सॉफ्टवेयर और ऐप डेवलपर हैं। वे Flutter में Android और iOS ऐप, वेबसाइट, Shopify स्टोर और Shopify ऐप बनाते हैं। उनके पाँच ऐप Google Play और App Store पर लाइव हैं और उनका Shopify ऐप Packly, Shopify App Store पर है।'],
  ['क्या आप मेरी दुकान या बिज़नेस के लिए मोबाइल ऐप बना सकते हैं?',
   'हाँ। मैं Flutter में ऐप बनाता हूँ, जिससे एक ही ऐप Android और iOS दोनों पर चलता है। Play Store और App Store पर पब्लिश करने का काम भी मैं ही करता हूँ। मैंने रिवॉर्ड ऐप, गेम और स्कूल मैनेजमेंट ऐप (जैसे HRJ School Bani और Dream Science School) बनाए हैं।'],
  ['क्या आप स्कूल, कोचिंग और दुकानों के लिए वेबसाइट बनाते हैं?',
   'हाँ। बिज़नेस वेबसाइट, स्कूल ऐप और पोर्टल, कोचिंग सेंटर की वेबसाइट, और Shopify ऑनलाइन स्टोर — प्रोडक्ट पेज, ऑनलाइन पेमेंट और WhatsApp ऑर्डरिंग के साथ।'],
  ['क्या आप ERP या बिलिंग सॉफ्टवेयर भी बनाते हैं?',
   'हाँ। स्टॉक, बिलिंग, स्टाफ, फ़ीस और रिपोर्ट के लिए आपके काम के हिसाब से कस्टम ERP और SaaS सॉफ्टवेयर बनाता हूँ।'],
  ['ऐप या वेबसाइट बनवाने में कितना खर्चा आता है?',
   'यह आपके फ़ीचर्स पर निर्भर करता है। अपना आइडिया WhatsApp +91 74248 91134 पर भेजिए, मैं साफ़ स्कोप, समय और रेट बता दूँगा।'],
  ['क्या आप चूरू के बाहर के क्लाइंट के साथ भी काम करते हैं?',
   'हाँ। जयपुर, पूरे राजस्थान, भारत और विदेश के क्लाइंट के साथ WhatsApp और वीडियो कॉल पर काम करता हूँ। सरदारशहर और चूरू के आसपास के क्लाइंट से मिलकर भी बात हो सकती है।'],
  ['रामनिवास सहारण से संपर्क कैसे करें?',
   'WhatsApp या कॉल: +91 74248 91134, ईमेल: ramniwassharan902@gmail.com, Instagram: @ramniwas_s08'],
];

export const metadata = {
  title: 'सरदारशहर, चूरू में सॉफ्टवेयर, ऐप और वेबसाइट डेवलपर — रामनिवास सहारण',
  description: 'रामनिवास सहारण — सरदारशहर, चूरू (राजस्थान) के सॉफ्टवेयर डेवलपर। मोबाइल ऐप (Android, iOS), वेबसाइट, Shopify स्टोर, ERP और बिलिंग सॉफ्टवेयर। 5 ऐप लाइव। कॉल/WhatsApp +91 74248 91134',
  keywords: ['सरदारशहर सॉफ्टवेयर डेवलपर', 'चूरू सॉफ्टवेयर डेवलपर', 'चूरू ऐप डेवलपर', 'सरदारशहर वेबसाइट बनाने वाला', 'वेबसाइट बनवाना है सरदारशहर', 'ऐप बनवाना है सरदारशहर', 'चूरू वेबसाइट डेवलपर', 'राजस्थान ऐप डेवलपर', 'फ्रीलांस डेवलपर', 'सॉफ्टवेयर कंपनी चूरू', 'रामनिवास सहारण', 'Ramniwas Saharan'],
  alternates: {canonical: path, languages: {'hi-IN': path, 'en-IN': '/software-developer-sardarshahar/'}},
  openGraph: {url: path, locale: 'hi_IN', title: 'रामनिवास सहारण — सरदारशहर, चूरू में सॉफ्टवेयर और ऐप डेवलपर', description: 'मोबाइल ऐप, वेबसाइट, Shopify स्टोर और ERP सॉफ्टवेयर — सरदारशहर, चूरू से पूरे भारत के लिए।'},
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': base + '/software-developer-sardarshahar/#service',
      name: 'Software Developer Ramniwas',
      alternateName: 'सॉफ्टवेयर डेवलपर रामनिवास',
      url: base + '/software-developer-sardarshahar/',
      image: [base + '/images/ramniwas/ramniwas-saharan-portrait.webp', base + '/ramniwas-saharan.jpg'],
      telephone: '+917424891134',
      email: 'ramniwassharan902@gmail.com',
      hasMap: maps,
      address: {'@type': 'PostalAddress', streetAddress: 'Behind the Arjun Club Hospital', addressLocality: 'Sardarshahar', addressRegion: 'Rajasthan', postalCode: '331403', addressCountry: 'IN'},
    },
    {
      '@type': 'WebPage',
      '@id': base + path + '#page',
      url: base + path,
      inLanguage: 'hi-IN',
      name: metadata.title,
      description: metadata.description,
      about: [{'@id': base + '/#person'}, {'@id': base + '/software-developer-sardarshahar/#service'}],
      isPartOf: {'@id': base + '/#website'},
    },
    {
      '@type': 'FAQPage',
      inLanguage: 'hi-IN',
      mainEntity: faqs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}})),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
        {'@type': 'ListItem', position: 2, name: 'सरदारशहर, चूरू में सॉफ्टवेयर डेवलपर', item: base + path},
      ],
    },
  ],
};

const services = [
  [Smartphone, 'मोबाइल ऐप (Android और iOS)', 'एक ही Flutter ऐप दोनों फ़ोन पर — डिज़ाइन से लेकर Play Store और App Store पर पब्लिश तक। दुकान, स्कूल, कोचिंग और बिज़नेस ऐप।', ['Flutter', 'Firebase', 'Play Store', 'App Store']],
  [Code2, 'वेबसाइट, ERP और सॉफ्टवेयर', 'दुकान, स्कूल, क्लिनिक और कंपनियों के लिए तेज़, मोबाइल-फ़्रेंडली वेबसाइट, एडमिन पैनल, बिलिंग और ERP सॉफ्टवेयर।', ['वेबसाइट', 'ERP', 'बिलिंग', 'SEO']],
  [ShoppingBag, 'ऑनलाइन स्टोर (Shopify)', 'ऑनलाइन बिक्री के लिए स्टोर — प्रोडक्ट पेज, ऑनलाइन पेमेंट और WhatsApp ऑर्डर। Shopify ऐप Packly का निर्माता।', ['Shopify', 'पेमेंट', 'WhatsApp', 'ऑनलाइन बिक्री']],
];

export default function HindiDeveloper() {
  return <div lang="hi">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main>
      <section className="app-detail-hero wrap">
        <div>
          <p className="eyebrow"><MapPin size={13}/> सरदारशहर · चूरू · राजस्थान 331403</p>
          <h1>सरदारशहर, चूरू में <span className="serif">सॉफ्टवेयर, ऐप और वेबसाइट डेवलपर</span></h1>
          <p className="detail-lead">मैं रामनिवास सहारण (Ramniwas Saharan), सरदारशहर, चूरू का फ्रीलांस सॉफ्टवेयर डेवलपर हूँ। 6+ साल से मोबाइल ऐप, वेबसाइट, Shopify स्टोर और ERP सॉफ्टवेयर बना रहा हूँ — सरदारशहर, चूरू, जयपुर, पूरे भारत और विदेश के क्लाइंट के लिए। मेरे पाँच ऐप Google Play और App Store पर लाइव हैं।</p>
          <div className="detail-store-actions">
            <a className="button dark" href="https://wa.me/917424891134?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A4%A8%E0%A4%BF%E0%A4%B5%E0%A4%BE%E0%A4%B8%20%E0%A4%9C%E0%A5%80%2C%20%E0%A4%AE%E0%A5%81%E0%A4%9D%E0%A5%87%20%E0%A4%8F%E0%A4%95%20%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%9C%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%20%E0%A4%AC%E0%A4%A8%E0%A4%B5%E0%A4%BE%E0%A4%A8%E0%A4%BE%20%E0%A4%B9%E0%A5%88">WhatsApp पर बात करें <span className="button-arrow"><Arrow/></span></a>
            <a className="text-link" href="tel:+917424891134">कॉल करें +91 74248 91134 <Arrow/></a>
            <a className="text-link" href="mailto:ramniwassharan902@gmail.com">ईमेल करें <Arrow/></a>
          </div>
        </div>
        <div className="detail-icon-stage">
          <img src="/images/ramniwas/ramniwas-saharan-portrait.webp" alt="रामनिवास सहारण (Ramniwas Saharan), सरदारशहर चूरू के सॉफ्टवेयर डेवलपर" width="150" height="150" style={{objectPosition: 'center 25%'}}/>
          <span>रामनिवास सहारण · सॉफ्टवेयर डेवलपर</span>
        </div>
      </section>

      <section className="section wrap" style={{paddingTop: 40}}>
        <div className="section-heading"><div><p className="eyebrow">मैं क्या बनाता हूँ</p><h2>ऐप, वेबसाइट और सॉफ्टवेयर।<br/><span className="serif">लोकल भरोसा, दुनिया भर का काम।</span></h2></div></div>
        <div className="services">
          {services.map(([Icon, title, text, chips], i) => <article key={title}><Icon size={28} strokeWidth={1.3}/><span className="service-num">0{i + 1}</span><h3>{title}</h3><p>{text}</p><div className="chips">{chips.map(c => <span key={c}>{c}</span>)}</div></article>)}
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">मेरा काम</p>
          <h2>स्टोर पर लाइव ऐप</h2>
          <p>नीचे दिए सभी ऐप मैंने डिज़ाइन किए, बनाए और पब्लिश किए हैं। स्क्रीनशॉट और स्टोर लिंक देखने के लिए खोलें।</p>
          <div className="detail-store-actions"><a className="button dark" href="/apps/">सभी ऐप देखें <span className="button-arrow"><Arrow/></span></a><a className="text-link" href="/packly/">Shopify ऐप Packly <Arrow/></a></div>
        </div>
        <div className="detail-features">
          <h3>चुनिंदा काम</h3>
          <ul>
            {['TapCardo / ScratchGo: Android और iOS पर रिवॉर्ड ऐप', 'WatchCoins और Loot Hub: Google Play पर', 'HRJ School Bani: App Store पर स्कूल ऐप', 'Dream Science School: स्कूल मैनेजमेंट ऐप', 'Packly: Shopify App Store पर बंडल बिल्डर'].map(t => <li key={t}><Check size={16}/>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">कहाँ-कहाँ काम करता हूँ</p>
          <h2>सरदारशहर, चूरू और आगे</h2>
          <p>सरदारशहर में रहकर चूरू ज़िले और राजस्थान के बिज़नेस, स्कूल और स्टार्टअप के साथ काम करता हूँ, और भारत में कहीं से भी ऑनलाइन।</p>
        </div>
        <div className="detail-features"><div className="chips">{areas.map(a => <span key={a} style={{fontSize: 12, padding: '6px 12px'}}>{a}</span>)}</div></div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">पता</p>
          <h2>सॉफ्टवेयर डेवलपर रामनिवास</h2>
          <p>अर्जुन क्लब हॉस्पिटल के पीछे, सरदारशहर, राजस्थान 331403। सोमवार से शनिवार, सुबह 9 से शाम 5 बजे तक।</p>
          <div className="detail-store-actions"><a className="button dark" href={maps}>Google Maps पर देखें <span className="button-arrow"><Arrow/></span></a></div>
        </div>
        <div className="detail-features"><h3>क्या बनवाना है?</h3><ul>
          <li><Check size={16}/><a href="/website-developer-sardarshahar/" style={{textDecoration: 'underline'}}>सरदारशहर में वेबसाइट बनवाएँ</a></li>
          <li><Check size={16}/><a href="/app-developer-sardarshahar/" style={{textDecoration: 'underline'}}>सरदारशहर में मोबाइल ऐप बनवाएँ</a></li>
          <li><Check size={16}/><a href="/blog/app-banwane-ka-kharcha/" style={{textDecoration: 'underline'}}>ऐप बनवाने का खर्च समझें</a></li>
        </ul></div>
      </section>

      <section className="faq section wrap">
        <div><p className="eyebrow">सवाल-जवाब</p><h2>सरदारशहर में <span className="serif">डेवलपर चाहिए?</span></h2></div>
        <div>{faqs.map(([q, a]) => <details key={q}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>
    </main>
    <section className="app-detail-body wrap"><div><p className="eyebrow">लेख</p><h2>ऐप और वेबसाइट <span className="serif">गाइड</span></h2></div><div className="detail-features"><ul>
      <li><a href="/hi/blog/">सभी हिन्दी लेख</a></li>
      <li><a href="/blog/app-banwane-ka-kharcha/">मोबाइल ऐप बनवाने में कितना खर्च आता है?</a></li>
      <li><a href="/blog/school-app-kaise-banwaye/">स्कूल और कोचिंग के लिए मोबाइल ऐप</a></li>
      <li><a href="/blog/business-website-kaise-banwaye/">दुकान या बिज़नेस की वेबसाइट कैसे बनवाएं</a></li>
    </ul></div></section>
    <footer className="detail-footer wrap"><a href="/">पोर्टफोलियो</a><a href="/software-developer-sardarshahar/">English</a><a href="/app-developer-sardarshahar/">App developer</a><a href="/website-developer-sardarshahar/">Website developer</a><a href="/developer/churu/">चूरू में ऐप डेवलपर</a><a href="/developer/jaipur/">Jaipur</a><a href="/about/">About</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </div>;
}
