---
title: "Google रैंकिंग खोए बिना GitHub Pages साइट को अपने डोमेन पर कैसे ले जाएँ"
description: "ramniwas08.github.io से ramniwas.in पर जाने का मेरा सही क्रम: DNS रिकॉर्ड, GitHub Pages सेटिंग, HTTPS, canonical, Search Console का change of address और Bing।"
date: 2026-12-26
tags: github, seo, dns, webdev
cover_image: https://ramniwas.in/blog/covers/github-pages-custom-domain-without-losing-rankings.webp
cover_alt: "GitHub Pages के DNS रिकॉर्ड और ramniwas08.github.io से ramniwas.in पर 301 रीडायरेक्ट"
lang: hi
---

मेरा पोर्टफ़ोलियो Google पर `ramniwas08.github.io` के नाम से रैंक करता था, मेरे अपने नाम की सर्च में पहले नंबर पर भी। मुझे अपना डोमेन `ramniwas.in` चाहिए था, पर वह रैंकिंग खोए बिना। यह काम एक दोपहर में हुआ। किसी एक कदम से ज़्यादा ज़रूरी कदमों का क्रम था।

## 1. पहले DNS सेट करें, और उसका इंतज़ार करें

GitHub Pages मुख्य डोमेन को चार IP से चलाता है। रजिस्ट्रार पर मैंने पार्किंग रिकॉर्ड हटाकर `@` के लिए चार `A` रिकॉर्ड डाले:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | ramniwas08.github.io |

फिर `dig +short ramniwas.in A @8.8.8.8` से तब तक जाँचा जब तक public resolver ये पते नहीं दिखाने लगे। नए `.in` डोमेन को रजिस्ट्री में आने में कुछ मिनट लगे। अगर DNS चलने से पहले साइट बदल दी, तो GitHub पुराना URL ऐसे डोमेन पर भेजेगा जो अभी खुलता ही नहीं, और Google को error मिलेंगे।

## 2. बदलने से पहले कोड में हर URL बदलें

सर्च इंजन canonical URL, sitemap और structured data पढ़ते हैं। मैंने एक ही commit में पुराना host हर जगह बदला: `metadataBase`, canonical, `sitemap.xml`, `robots.txt`, JSON-LD, RSS feed, `llms.txt` और deploy workflow का IndexNow स्टेप। एक build check पक्का करता है कि हर पेज पर नया canonical है और वह sitemap में है।

## 3. कस्टम डोमेन और HTTPS चालू करें

मेरी साइट GitHub Actions से deploy होती है, इसलिए repository की `CNAME` फ़ाइल इस्तेमाल नहीं होती। मैंने डोमेन Pages सेटिंग में डाला, जो कमांड लाइन से भी हो सकता है:

```bash
gh api -X PUT repos/OWNER/OWNER.github.io/pages -f cname=ramniwas.in
gh api -X PUT repos/OWNER/OWNER.github.io/pages -F https_enforced=true
```

GitHub ने कुछ ही मिनट में `ramniwas.in` और `www.ramniwas.in` दोनों के लिए certificate बना दिया। HTTPS चालू करने के कुछ मिनट बाद सादे `http://` पर 301 से `https://` पर भेजना शुरू हो गया।

## 4. हर पेज का redirect जाँचें

User site के लिए GitHub अब हर पुराने URL को 301 से नए डोमेन के उसी path पर भेजता है। मैंने होम पेज, एक ब्लॉग पोस्ट और उसी अकाउंट की दो प्रोजेक्ट साइटें जाँचीं:

```bash
curl -sL -o /dev/null -w "%{url_effective}\n" https://ramniwas08.github.io/blog/app-banwane-ka-kharcha/
```

हर एक `ramniwas.in` के सही पेज पर पहुँचा। पुरानी repository और उसका नाम बनाए रखें, क्योंकि redirect वही चलाती है।

## 5. Google और Bing को बताएँ

- **Google Search Console:** मैंने `ramniwas.in` को Domain property के रूप में जोड़ा और DNS TXT रिकॉर्ड से verify किया। पहली कोशिश fail हुई क्योंकि Google के resolver में पुराने रिकॉर्ड cache थे; कुछ मिनट बाद pass हो गई। फिर sitemap जमा किया और पुरानी property से **Change of address** चलाया। इसकी validation होम पेज का redirect और दोनों साइटों की ownership जाँचती है।
- **Bing Webmaster Tools:** नई साइट जोड़ी और उसी `BingSiteAuth.xml` फ़ाइल से verify की जो पुरानी साइट पर पहले से थी, फिर sitemap जमा किया। हर deploy पर IndexNow सारे URL Bing को भेजता है।
- **URL Inspection:** सबसे ज़रूरी पेजों के लिए **Request indexing** किया। Google इसे दिन में लगभग दस तक सीमित रखता है।

## 6. जो लिंक आपके हाथ में हैं, उन्हें बदलें

पुराने लिंक redirect से चलते रहते हैं, पर सीधे लिंक ज़्यादा मज़बूत होते हैं। मैंने Google Business Profile, GitHub प्रोफ़ाइल, LinkedIn और GitHub profile README में वेबसाइट बदली।

## क्या उम्मीद रखें

कुछ हफ़्तों तक Google पुराने और नए दोनों URL दिखाता है। पुराने redirect होते हैं, इसलिए विज़िटर सही जगह ही पहुँचते हैं, और Google के दोबारा crawl करने के साथ रैंकिंग नए डोमेन पर चली जाती है।

अगर आपको अपनी साइट के लिए यही काम चाहिए, तो मेरी [SEO सर्विस](https://ramniwas.in/services/seo-services/) देखें।
