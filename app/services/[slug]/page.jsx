import {notFound} from 'next/navigation';
import {services} from '../../../data/seo-pages';
import {Landing, landingSchema} from '../../../components/landing';

export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({slug: s.slug})); }
const areas = ['Sardarshahar', 'Churu', 'Jaipur', 'Bikaner', 'Sikar', 'Rajasthan', 'United States', 'United Kingdom', 'United Arab Emirates', 'Australia', 'Canada'];
const lower = t => t.split(' ').map(w => /^[A-Z]{2,}|^SaaS$/.test(w) ? w : w.toLowerCase()).join(' ');

export async function generateMetadata({params}) {
  const {slug} = await params; const s = services.find(x => x.slug === slug); if (!s) return {};
  const path = `/services/${slug}/`;
  return {title: {absolute: s.title}, description: s.description, keywords: ['Ramniwas Saharan', ...s.keywords], alternates: {canonical: path}, openGraph: {url: path, title: s.title, description: s.description}, twitter: {card: 'summary_large_image', title: s.title, description: s.description}};
}

export default async function ServicePage({params}) {
  const {slug} = await params; const s = services.find(x => x.slug === slug); if (!s) notFound();
  const path = `/services/${slug}/`;
  return <Landing
    current={slug}
    schema={landingSchema({path, name: `Ramniwas Saharan — ${s.name}`, description: s.description, faqs: s.faqs, crumb: s.name, serviceType: s.name, areas})}
    eyebrow={`${s.short.toUpperCase()} · INDIA · WORLDWIDE`}
    h1={s.h1} lead={s.lead}
    offersTitle={`What I build as ${/^[AEIOU]/.test(s.short) ? 'an' : 'a'} ${lower(s.short)}`}
    offers={s.offers} chips={s.stack}
    extra={`I work from Sardarshahar (Churu) and Jaipur with clients in ${areas.slice(1, 5).join(', ')}, across India and remotely worldwide — USA, UK, UAE, Australia and beyond — in English or Hindi.`}
    workTitle="Real projects, live today"
    work={s.work}
    faqTitle={`Hiring ${/^[AEIOU]/.test(s.short) ? 'an' : 'a'} ${lower(s.short)}`}
    faqs={[...s.faqs, ['How do I contact Ramniwas Saharan?', 'WhatsApp or call +91 74248 91134, or email ramniwassharan902@gmail.com. Instagram: @ramniwas_s08.']]}
  />;
}
