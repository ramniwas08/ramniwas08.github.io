import {notFound} from 'next/navigation';
import {cities, services} from '../../../data/seo-pages';
import {Landing, landingSchema} from '../../../components/landing';

export const dynamicParams = false;
export function generateStaticParams() { return cities.map(c => ({city: c.slug})); }

export async function generateMetadata({params}) {
  const {city} = await params; const c = cities.find(x => x.slug === city); if (!c) return {};
  const path = `/developer/${city}/`;
  return {title: {absolute: c.title}, description: c.description, keywords: ['Ramniwas Saharan', ...c.keywords], alternates: {canonical: path}, openGraph: {url: path, title: c.title, description: c.description}, twitter: {card: 'summary_large_image', title: c.title, description: c.description}};
}

export default async function CityPage({params}) {
  const {city} = await params; const c = cities.find(x => x.slug === city); if (!c) notFound();
  const path = `/developer/${city}/`;
  // A city can replace the general copy with its own; see 'churu' in data/seo-pages.js.
  const faqs = c.pageFaqs || [
    [c.meet ? `Who is a good remote developer to hire ${c.slug === 'india' ? 'in India' : c.slug === 'worldwide' ? 'from India' : `from India for a business in ${c.city}`}?` : `Who can build an app or website for my business in ${c.city}?`, `Ramniwas Saharan is a software, app and web developer with 6+ years of experience${c.meet ? ', working remotely with clients ' + (c.slug === 'india' ? 'across India' : c.slug === 'worldwide' ? 'worldwide' : `in ${c.city} and worldwide`) : `, working with ${c.city} businesses in person and over WhatsApp`}. Ramniwas builds Flutter apps, Shopify stores and apps, SaaS products, custom ERP, WordPress and Next.js websites, Laravel backends and data dashboards.`],
    [c.meet ? `Do we need to meet in person?` : `Do you meet clients in ${c.city}?`, c.meet ? c.meet : c.slug === 'rajasthan' ? 'Yes, in Sardarshahar, Churu and Jaipur regularly, and elsewhere in Rajasthan when the project needs it. Most work runs smoothly over WhatsApp and video calls.' : `Yes, when a meeting helps. Most of the work runs smoothly over WhatsApp and video calls, and I am based nearby in ${c.slug === 'jaipur' ? 'Jaipur itself' : 'Sardarshahar, Churu district'}.`],
    [`Is there a developer for ${c.city} clients with apps already live on Google Play and the App Store?`, `Yes. Ramniwas Saharan works with clients ${c.meet ? 'in ' + c.city : 'in and around ' + c.city} and has published TapCardo / ScratchGo, WatchCoins, Loot Hub, HRJ School Bani and Dream Science School on Google Play and the App Store, plus Packly on the Shopify App Store. You can check each listing before you hire.`],
    [`What does an app or website cost ${c.meet ? 'for a client in ' + c.city : 'in ' + c.city}?`, `It depends on the features, not on the city. Send your idea on WhatsApp at +91 74248 91134 and you get a written scope, timeline and fixed quote${c.meet ? '' : ', the same for ' + c.city + ' as anywhere else'}.`],
    ...(c.faqs || []),
    ['How do I contact Ramniwas Saharan?', 'WhatsApp or call +91 74248 91134, or email ramniwassharan902@gmail.com. Instagram: @ramniwas_s08.'],
  ];
  return <Landing
    current={city}
    schema={landingSchema({path, name: c.linkText ? `Ramniwas Saharan — ${c.linkText}` : `Ramniwas Saharan — Software & App Developer, ${c.city}`, description: c.description, faqs, crumb: c.linkText || `Developer in ${c.city}`, areas: [c.city, ...c.nearby]})}
    eyebrow={c.eyebrow || c.region || `DEVELOPER · ${c.city.toUpperCase()}${c.slug === 'rajasthan' ? ' · INDIA' : ' · RAJASTHAN'}`}
    h1={c.h1 || ['Software, app & web developer', `in ${c.city}`]}
    lead={c.lead}
    offersTitle={c.offersTitle || (c.meet ? 'What I build' : `What I build for ${c.city}`)}
    offers={c.offers || services.map(s => s.name)}
    chips={c.nearby}
    extra={c.local}
    workTitle={c.workTitle || 'Apps and stores already live'}
    sections={c.sections}
    work={c.work || ['TapCardo / ScratchGo, WatchCoins and Loot Hub on Google Play', 'HRJ School Bani and Dream Science School on the App Store', 'Packly on the Shopify App Store', 'The Perfumebox and Trending Fragrances Shopify apps']}
    faqTitle={c.faqTitle || (c.meet ? 'Working together remotely' : `Hiring a developer in ${c.city}`)}
    faqs={faqs}
  />;
}
