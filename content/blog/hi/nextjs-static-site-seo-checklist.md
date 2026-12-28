---
title: "स्टैटिक Next.js साइट का SEO: ramniwas.in के पीछे की चेकलिस्ट"
description: "अपनी Next.js स्टैटिक साइट पर मैंने क्या सेट किया ताकि Google, Bing और AI सर्च उसे पढ़ सकें: canonical URL, sitemap, structured data, hreflang, html lang, IndexNow और Search Console।"
date: 2026-12-28
tags: nextjs, seo, webdev, react
cover_image: https://ramniwas.in/blog/covers/nextjs-static-site-seo-checklist.webp
cover_alt: "स्टैटिक Next.js साइट की चेकलिस्ट: metadata, sitemap, JSON-LD, hreflang, html lang और IndexNow, साथ में ramniwas.in का सर्च रिज़ल्ट"
lang: hi
---

यह वेबसाइट GitHub Pages पर होस्ट की गई Next.js स्टैटिक export है। न सर्वर, न डेटाबेस, न महीने का होस्टिंग बिल। फिर भी मेरे नाम पर यह पहले नंबर पर आती है, और जब मैंने इसे ramniwas.in डोमेन पर शिफ़्ट किया तो Google ने लगभग दो दिन में इसके 99 पेज दिखा दिए। स्टैटिक साइट अपने आप तेज़ होती है; बाकी काम एक चेकलिस्ट है।

## 1. स्टैटिक export की सेटिंग

```js
// next.config.mjs
export default {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
```

`trailingSlash: true` से हर पेज `index.html` वाला फ़ोल्डर बनता है, जिसे GitHub Pages बिना redirect के खोलता है। एक ही URL स्टाइल रखें और लिंक में `/about` और `/about/` कभी न मिलाएँ।

## 2. हर पेज पर canonical URL और असली metadata

App Router में हर पेज `metadata` या `generateMetadata` export करता है। root layout में एक बार `metadataBase` सेट करें, फिर हर पेज को अपना title, description और canonical दें:

```js
export const metadata = {
  title: { absolute: 'Flutter App Developer in India — Ramniwas Saharan' },
  description: 'Senior Flutter developer with 10+ apps on Google Play and the App Store.',
  alternates: { canonical: '/services/flutter-app-developer/' },
};
```

जो title लोगों की सर्च से शुरू होते हैं, ब्रांड के नाम से नहीं, उन पर ज़्यादा क्लिक आते हैं।

## 3. पेजों वाले डेटा से ही बना sitemap

`app/sitemap.js` उन्हीं arrays से sitemap बनाता है जिनसे सर्विस, लोकेशन और ब्लॉग पेज बनते हैं। नया पेज जोड़ते ही वह sitemap में आ जाता है, और कोई पेज छूट जाए तो build check फ़ेल हो जाता है।

## 4. आपके बारे में बताने वाला structured data

root layout का JSON-LD एक `Person` बताता है: नाम, फ़ोटो, काम, लोकेशन, स्किल और प्रोफ़ाइल लिंक (`sameAs`: GitHub, LinkedIn, Play Store, App Store)। सर्विस पेज `ProfessionalService` और `FAQPage` जोड़ते हैं, और ब्लॉग पोस्ट लेखक के साथ `BlogPosting`। इसी से Google और AI असिस्टेंट नाम, साइट और काम को आपस में जोड़ पाते हैं।

## 5. दो भाषाएँ, सही तरीके से

हर अंग्रेज़ी पोस्ट का हिंदी वर्ज़न है, और दोनों `alternates.languages` से एक-दूसरे को बताते हैं, जो `hreflang` लिंक बनते हैं। स्टैटिक export में एक दिक्कत है: root layout हर पेज पर `<html lang="en">` लिखता है। `next build` के बाद एक छोटी स्क्रिप्ट हिंदी पेजों पर `lang="hi"` लगाती है, और कोई हिंदी पेज छूट जाए तो build check फ़ेल होता है।

## 6. Robots, llms.txt और AI crawler

`robots.txt` सर्च और AI crawler को अनुमति देता है और sitemap बताता है। एक सादी `llms.txt` फ़ाइल बताती है कि मैं कौन हूँ, क्या बनाता हूँ और मुख्य पेज कौन से हैं, ताकि उसे पढ़ने वाले AI टूल सही जानकारी लें।

## 7. कुछ बदले तो सर्च इंजन को बताएँ

- **IndexNow:** हर push के बाद deploy workflow बदले हुए URL Bing और दूसरे IndexNow इंजन को भेजता है।
- **Search Console:** Domain property साइट के हर वर्ज़न को कवर करती है। बड़े बदलाव के बाद मैं sitemap दोबारा जमा करता हूँ और सबसे ज़रूरी पेजों की indexing रिक्वेस्ट भेजता हूँ (Google रोज़ लगभग दस लेता है)।

## 8. deploy से पहले जाँच

build एक स्क्रिप्ट चलाता है जो export हुआ HTML खोलकर देखती है, और गलत canonical, sitemap से ग़ायब पेज, टूटा भाषा लिंक या गलत `lang` मिलने पर फ़ेल हो जाती है। SEO की गलती CI में पकड़ना तीन हफ़्ते बाद Search Console में पकड़ने से सस्ता है।

इनमें से कुछ भी काम के कंटेंट की जगह नहीं लेता। यह बस पक्का करता है कि जब आप कुछ काम का लिखें, तो सर्च इंजन उसे ढूँढ, पढ़ और दिखा सकें।

अगर आपको इसी तरह बनी तेज़ वेबसाइट चाहिए, तो मेरे [Next.js](https://ramniwas.in/services/nextjs-developer/), [वेबसाइट डेवलपमेंट](https://ramniwas.in/services/website-developer/) और [SEO](https://ramniwas.in/services/seo-services/) पेज देखें।
