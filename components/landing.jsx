import {ArrowUpRight, Check, MapPin, Plus} from 'lucide-react';
import {services, cities, proof} from '../data/seo-pages';

export const base = 'https://ramniwas.in';
const Arrow = () => <ArrowUpRight size={17} aria-hidden="true"/>;
const wa = 'https://wa.me/917424891134?text=' + encodeURIComponent('Hi Ramniwas, I want to discuss a project');

export function landingSchema({path, name, description, faqs, crumb, serviceType, areas}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': base + path + '#service',
        name, description, url: base + path,
        image: base + '/ramniwas-saharan.jpg',
        telephone: '+917424891134', email: 'ramniwassharan902@gmail.com',
        priceRange: '₹₹',
        address: {'@type': 'PostalAddress', addressLocality: 'Sardarshahar', addressRegion: 'Rajasthan', addressCountry: 'IN'},
        areaServed: areas.map(a => ({'@type': 'Place', name: a})).concat([{'@type': 'Country', name: 'India'}]),
        ...(serviceType ? {serviceType} : {}),
        provider: {'@id': base + '/#person'},
        founder: {'@id': base + '/#person'},
        knowsLanguage: ['en', 'hi'],
      },
      {'@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))},
      {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Ramniwas Saharan', item: base + '/'},
        {'@type': 'ListItem', position: 2, name: crumb, item: base + path},
      ]},
    ],
  };
}

// List items are plain text or a [text, href] pair.
const Item = ({item}) => <li><Check size={16}/>{Array.isArray(item) ? <a className="text-link" href={item[1]}>{item[0]}</a> : item}</li>;
const itemKey = item => Array.isArray(item) ? item[1] : item;

export function Landing({schema, eyebrow, h1, lead, offersTitle, offers, chips, workTitle, work, extra, faqs, faqTitle, current, sections = [], workNote}) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/>
    <header className="detail-header wrap"><a href="/">← Ramniwas Saharan</a><a href="https://wa.me/917424891134">WhatsApp +91 74248 91134 ↗</a></header>
    <main>
      <section className="app-detail-hero wrap">
        <div>
          <p className="eyebrow"><MapPin size={13}/> {eyebrow}</p>
          <h1>{h1[0]} <span className="serif">{h1[1]}</span></h1>
          <p className="detail-lead">{lead}</p>
          <div className="detail-store-actions">
            <a className="button dark" href={wa}>Chat on WhatsApp <span className="button-arrow"><Arrow/></span></a>
            <a className="text-link" href="tel:+917424891134">Call +91 74248 91134 <Arrow/></a>
            <a className="text-link" href="mailto:ramniwassharan902@gmail.com">Email me <Arrow/></a>
          </div>
        </div>
        <div className="detail-icon-stage">
          <img src="/ramniwas-saharan.jpg" alt={`Ramniwas Saharan, ${eyebrow.toLowerCase()}`} width="150" height="150" style={{objectPosition: 'center 25%'}}/>
          <span>Ramniwas Saharan · 6+ years</span>
        </div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">WHAT I DO</p>
          <h2>{offersTitle}</h2>
          {chips?.length ? <div className="chips" style={{marginTop: 18}}>{chips.map(c => <span key={c}>{c}</span>)}</div> : null}
          {extra ? <p style={{marginTop: 18}}>{extra}</p> : null}
        </div>
        <div className="detail-features"><h3>Services</h3><ul>{offers.map(t => <li key={t}><Check size={16}/>{t}</li>)}</ul></div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">PROOF OF WORK</p>
          <h2>{workTitle}</h2>
          <p>{workNote || 'Every published app has its own page with screenshots and official store links.'}</p>
          <div className="detail-store-actions"><a className="button dark" href="/apps/">See all apps <span className="button-arrow"><Arrow/></span></a><a className="text-link" href="/packly/">Packly for Shopify <Arrow/></a></div>
        </div>
        <div className="detail-features"><h3>Selected work</h3><ul>{[...work, ...proof.slice(0, 2)].map(t => <Item key={itemKey(t)} item={t}/>)}</ul></div>
      </section>

      {sections.map(s => <section key={s.title} className="app-detail-body wrap">
        <div><p className="eyebrow">{s.eyebrow}</p><h2>{s.title}</h2><p>{s.text}</p></div>
        <div className="detail-features"><h3>{s.listTitle}</h3><ul>{s.items.map(t => <Item key={itemKey(t)} item={t}/>)}</ul></div>
      </section>)}

      <section className="faq section wrap">
        <div><p className="eyebrow">QUESTIONS</p><h2>{faqTitle}</h2></div>
        <div>{faqs.map(([q, a, lang]) => <details key={q} lang={lang}><summary>{q}<Plus size={18}/></summary><p>{a}</p></details>)}</div>
      </section>

      <section className="app-detail-body wrap">
        <div>
          <p className="eyebrow">SERVICES</p>
          <nav aria-label="Services" className="chips">{services.map(s => <a key={s.slug} href={`/services/${s.slug}/`} aria-current={current === s.slug ? 'page' : undefined} style={{fontSize: 13, padding: '7px 13px'}}>{s.name}</a>)}</nav>
        </div>
        <div>
          <p className="eyebrow">LOCATIONS</p>
          <nav aria-label="Locations" className="chips">
            <a href="/software-developer-sardarshahar/" style={{fontSize: 13, padding: '7px 13px'}}>Sardarshahar</a>
            <a href="/website-developer-sardarshahar/" style={{fontSize: 13, padding: '7px 13px'}}>Website developer in Sardarshahar</a>
            <a href="/app-developer-sardarshahar/" style={{fontSize: 13, padding: '7px 13px'}}>App developer in Sardarshahar</a>
            {cities.map(c => <a key={c.slug} href={`/developer/${c.slug}/`} aria-current={current === c.slug ? 'page' : undefined} style={{fontSize: 13, padding: '7px 13px'}}>{c.linkText || c.city}</a>)}
          </nav>
        </div>
      </section>
    </main>
    <footer className="detail-footer wrap"><a href="/">Back to portfolio</a><a href="tel:+917424891134">+91 74248 91134</a><a href="mailto:ramniwassharan902@gmail.com">ramniwassharan902@gmail.com</a></footer>
  </>;
}
