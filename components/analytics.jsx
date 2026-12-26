import Script from 'next/script';

// Google Analytics 4. The measurement ID comes from the GA_ID repository variable at build time,
// so nothing loads until it is set. gtag.js is fetched after hydration to keep the page fast.
const id = process.env.NEXT_PUBLIC_GA_ID;

export default function Analytics() {
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive"/>
    <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');`}</Script>
  </>;
}
