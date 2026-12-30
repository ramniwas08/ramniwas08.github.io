---
title: "Storefront API से Flutter में Shopify शॉपिंग ऐप बनाना"
description: "Flutter ऐप Storefront API से Shopify के प्रोडक्ट कैसे दिखाता है, कार्ट कैसे बनाता है और Shopify चेकआउट कैसे खोलता है: टोकन, GraphQL क्वेरी, कार्ट mutation और आम गलतियाँ।"
date: 2026-12-28
tags: flutter, shopify, graphql, mobile
cover_image: https://ramniwas.in/blog/covers/flutter-shopify-storefront-api-cart-checkout.webp
cover_alt: "Flutter ऐप Shopify Storefront API से प्रोडक्ट लेता है, कार्ट बनाता है और Shopify चेकआउट खोलता है"
lang: hi
---

जो ब्रांड पहले से Shopify पर बेचता है, उसे मोबाइल ऐप के लिए अलग बैकएंड की ज़रूरत नहीं। प्रोडक्ट, कीमत, स्टॉक, डिस्काउंट और चेकआउट पहले से Shopify में हैं, और Storefront API इन्हें किसी भी ऐप को देता है। मैंने The Perfumebox और Trending Fragrances जैसे ब्रांड के लिए Flutter में Shopify वाले शॉपिंग ऐप बनाए हैं, और हर बार यही ढाँचा काम करता है।

## ऐप किससे बात करता है

- **Storefront API:** `https://YOUR-SHOP.myshopify.com/api/VERSION/graphql.json` पर एक GraphQL endpoint। सपोर्टेड API वर्ज़न इस्तेमाल करें और Shopify पुराना वर्ज़न बंद करे तो आगे बढ़ें।
- **Public access token:** इसे Headless चैनल या Storefront API वाले custom app में बनाएँ। यह ऐप के अंदर रखने के लिए ही बना है और सिर्फ़ स्टोर का पब्लिक डेटा पढ़ता है, इसलिए यह Admin API टोकन जैसा सीक्रेट नहीं है।
- **चेकआउट:** ऐप कभी कार्ड की जानकारी नहीं लेता। वह कार्ट बनाता है, और Shopify एक `checkoutUrl` लौटाता है जो Shopify का अपना चेकआउट खोलता है।

मोबाइल ऐप में Admin API टोकन कभी न रखें। वह ऑर्डर और प्रोडक्ट बदल सकता है, और कोई भी उसे build से निकाल सकता है।

## Dart में छोटा GraphQL क्लाइंट

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

const shop = 'your-shop.myshopify.com';
const apiVersion = '2026-10'; // use a currently supported version
const storefrontToken = 'PUBLIC_STOREFRONT_TOKEN';

Future<Map<String, dynamic>> storefront(String query, [Map<String, dynamic>? variables]) async {
  final res = await http.post(
    Uri.https(shop, '/api/$apiVersion/graphql.json'),
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontToken,
    },
    body: jsonEncode({'query': query, 'variables': variables ?? {}}),
  );
  final body = jsonDecode(res.body) as Map<String, dynamic>;
  if (res.statusCode != 200 || body['errors'] != null) {
    throw Exception('Storefront error: ${body['errors'] ?? res.statusCode}');
  }
  return body['data'] as Map<String, dynamic>;
}
```

## प्रोडक्ट दिखाना

```graphql
query Products($cursor: String) {
  products(first: 20, after: $cursor) {
    pageInfo { hasNextPage endCursor }
    nodes {
      id
      title
      featuredImage { url altText }
      variants(first: 10) {
        nodes { id title availableForSale price { amount currencyCode } }
      }
    }
  }
}
```

यहाँ दो बातें ज़रूरी हैं। सब कुछ एक साथ लोड करने की जगह infinite scroll के लिए `endCursor` इस्तेमाल करें। और प्रोडक्ट ID नहीं, **variant ID** रखें: कार्ट में variant (साइज़ या रंग) जुड़ता है, इसलिए एक variant वाले प्रोडक्ट का भी variant ID चाहिए।

## कार्ट बनाना और बदलना

```graphql
mutation CartCreate($lines: [CartLineInput!]) {
  cartCreate(input: { lines: $lines }) {
    cart { id checkoutUrl cost { totalAmount { amount currencyCode } } }
    userErrors { field message }
  }
}
```

`lines` को `[{"merchandiseId": variantId, "quantity": 1}]` की तरह भेजें। लौटा हुआ cart ID डिवाइस पर सेव करें, फिर उसी ID के साथ `cartLinesAdd`, `cartLinesUpdate` और `cartLinesRemove` इस्तेमाल करें। `userErrors` हमेशा पढ़ें: स्टॉक ख़त्म या गलत quantity की गलती HTTP 200 के साथ यहीं आती है, exception बनकर नहीं।

## चेकआउट पर भेजना

`cart.checkoutUrl` को ऐप के अंदर ब्राउज़र टैब में खोलें (जैसे `url_launcher` में `LaunchMode.inAppBrowserView`)। पेमेंट, शिपिंग, डिस्काउंट और टैक्स Shopify संभालता है, और ऑर्डर Shopify admin में वेब ऑर्डर की तरह दिखता है। पुराना Checkout API और उसका `checkoutCreate` mutation बंद हो चुके हैं, इसलिए नए ऐप सिर्फ़ cart इस्तेमाल करें।

## Shopify ऐप में दिखने वाली गलतियाँ

- **हाथ से फ़ॉर्मेट की गई कीमत।** API का `currencyCode` और यूज़र का locale इस्तेमाल करें।
- **पुराना कार्ट।** सेव किया कार्ट एक्सपायर हो सकता है। कार्ट क्वेरी `null` लौटाए तो ख़ाली स्क्रीन दिखाने की जगह नया कार्ट बनाएँ।
- **पूरे साइज़ की इमेज।** क्वेरी में `url(transform: { maxWidth: 600 })` से उतनी ही बड़ी इमेज माँगें जितनी स्क्रीन को चाहिए।
- **गलत API पर बना लॉगिन।** ग्राहक अकाउंट के लिए पुराना पासवर्ड वाला लॉगिन कोड दोहराने से पहले Shopify का मौजूदा Customer Account API देखें।

अगर आप Shopify पर बेचते हैं और उसके ऊपर Android और iOS ऐप चाहते हैं, तो मेरा [Shopify स्टोर के लिए Flutter ऐप](https://ramniwas.in/services/flutter-app-for-shopify-store/) वाला पेज देखें। सिर्फ़ स्टोर का काम हो तो [Shopify डेवलपमेंट](https://ramniwas.in/services/shopify-developer/) पेज देखें।
