import {notFound} from 'next/navigation';
import {services} from '../../../data/seo-pages';
import {Landing, landingSchema} from '../../../components/landing';

export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({slug: s.slug})); }
const areas = ['Sardarshahar', 'Churu', 'Jaipur', 'Bikaner', 'Sikar', 'Rajasthan', 'United States', 'United Kingdom', 'United Arab Emirates', 'Australia', 'Canada'];
const lower = t => t.split(' ').map(w => /^[A-Z]{2,}|^SaaS$|^Next\.js$|^Node\.js$|^Claude$|^Shopify$|^WordPress$|^Laravel$|^Firebase$|^Flutter$/.test(w) ? w : w.toLowerCase()).join(' ');
const article = t => /^([AEIOU]|SEO)/i.test(t) ? 'an' : 'a';
// Pages whose own copy already targets hiring searches skip the generated hiring block.
const ownHireCopy = new Set(['hire-flutter-developer', 'freelance-developer', 'social-media-manager']);

// Buyer-intent searches ("need a ... developer", "hire ...") for each service, built from its role name.
function hireKeywords(s) {
  if (ownHireCopy.has(s.slug)) return [];
  const r = lower(s.short);
  return [`need ${article(r)} ${r}`, `looking for ${article(r)} ${r}`, `hire ${article(r)} ${r}`, `best ${r} in India`, `affordable ${r}`, `${r} India`, `${r} near me`, `${r} for hire`, `hire remote ${r}`, `freelance ${r}`, `${r} USA`, `${r} UK`, `${r} Canada`, `${r} Australia`];
}

function hireFaqs(s) {
  if (ownHireCopy.has(s.slug)) return [];
  const r = lower(s.short);
  return [
    [`I need ${article(r)} ${r}. How do I hire you?`, `Send a short brief on WhatsApp (+91 74248 91134) or email. I reply with questions and a written plan with scope, timeline and price before any payment. Work can be a fixed price per milestone or ongoing monthly support.`],
    [`Can clients in the USA, UK, Canada or Australia hire you as a remote ${r}?`, `Yes. I work remotely from India (IST) with clients abroad: calls in your working hours or my evening, written updates, code in your GitHub and accounts in your name.`],
  ];
}

export async function generateMetadata({params}) {
  const {slug} = await params; const s = services.find(x => x.slug === slug); if (!s) return {};
  const path = `/services/${slug}/`;
  return {title: {absolute: s.title}, description: s.description, keywords: ['Ramniwas Saharan', ...s.keywords, ...hireKeywords(s)], alternates: {canonical: path}, openGraph: {url: path, title: s.title, description: s.description}, twitter: {card: 'summary_large_image', title: s.title, description: s.description}};
}

export default async function ServicePage({params}) {
  const {slug} = await params; const s = services.find(x => x.slug === slug); if (!s) notFound();
  const path = `/services/${slug}/`;
  return <Landing
    current={slug}
    schema={landingSchema({path, name: `Ramniwas Saharan — ${s.name}`, description: s.description, faqs: [...s.faqs, ...hireFaqs(s)], crumb: s.name, serviceType: s.name, areas})}
    eyebrow={`${s.short.toUpperCase()} · INDIA · WORLDWIDE`}
    h1={s.h1} lead={s.lead}
    offersTitle={s.offersTitle || `What I build as ${article(s.short)} ${lower(s.short)}`}
    offers={s.offers} chips={s.stack}
    extra={s.extra || `I work from Sardarshahar (Churu) and Jaipur with clients in ${areas.slice(1, 5).join(', ')}, across India and remotely worldwide — USA, UK, UAE, Australia and beyond — in English or Hindi.`}
    workTitle={s.workTitle || 'Real projects, live today'}
    work={s.work} workNote={s.workNote} sections={s.sections}
    faqTitle={s.faqTitle || `Hiring ${article(s.short)} ${lower(s.short)}`}
    faqs={[...s.faqs, ...hireFaqs(s), ['How do I contact Ramniwas Saharan?', 'WhatsApp or call +91 74248 91134, or email ramniwassharan902@gmail.com. Instagram: @ramniwas_s08.']]}
  />;
}
