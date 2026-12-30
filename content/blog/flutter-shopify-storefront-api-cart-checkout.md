---
title: "Building a Shopify shopping app in Flutter with the Storefront API"
description: "How a Flutter app lists Shopify products, builds a cart and hands off to Shopify checkout with the Storefront API: tokens, GraphQL queries, cart mutations and the mistakes to avoid."
date: 2026-12-28
tags: flutter, shopify, graphql, mobile
cover_image: https://ramniwas.in/blog/covers/flutter-shopify-storefront-api-cart-checkout.webp
cover_alt: "Flow diagram: Flutter app reads products from the Shopify Storefront API, creates a cart and opens Shopify checkout"
---

When a brand already sells on Shopify and asks me for a mobile app, the first thing I tell them is: you don't need a new backend. Your products, prices, stock, discounts and checkout are already sitting in Shopify. The Storefront API just lets the app read them.

I've built Shopify-powered shopping apps in Flutter for brands like The Perfumebox and Trending Fragrances, and the setup ends up looking pretty much the same each time. Here's how it fits together.

## Three pieces, that's it

The **Storefront API** is a GraphQL endpoint:

```
https://YOUR-SHOP.myshopify.com/api/VERSION/graphql.json
```

Use a version Shopify still supports, and expect to bump it now and then because old versions get retired.

The **public access token** comes from the Headless channel (or a custom app with Storefront access). It's designed to live inside apps and can only read public store data, so it's fine in the build.

What is *not* fine: putting an Admin API token in a mobile app. That token can edit orders and products, and pulling strings out of an APK takes about five minutes. Don't.

**Checkout** stays with Shopify. The app never touches card details. It builds a cart, Shopify hands back a `checkoutUrl`, and you open that.

## A tiny client in Dart

You don't need a big GraphQL package for this. Plain `http` works:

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

## Showing products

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

Load 20 at a time and use `endCursor` when the user scrolls near the bottom. Loading the whole catalogue upfront is how you get a slow first screen.

The other thing: hold on to the **variant ID**. The cart works with variants (this size, that colour), not products. Even a product with a single option has a variant, and that's the ID the cart wants. It's an easy one to miss.

## The cart

```graphql
mutation CartCreate($lines: [CartLineInput!]) {
  cartCreate(input: { lines: $lines }) {
    cart { id checkoutUrl cost { totalAmount { amount currencyCode } } }
    userErrors { field message }
  }
}
```

Pass lines like `[{"merchandiseId": variantId, "quantity": 1}]`, save the cart ID on the phone, and from then on use `cartLinesAdd`, `cartLinesUpdate` and `cartLinesRemove` with it.

Always check `userErrors`. Out of stock, bad quantity, all of that comes back there with a normal HTTP 200. If you only catch exceptions, the user just sees nothing happen.

## Checkout

Open `cart.checkoutUrl` in an in-app browser tab. With `url_launcher` that's `LaunchMode.inAppBrowserView`. Payment, shipping, discounts and tax are Shopify's problem, and the order shows up in the admin like any website order.

If you find old tutorials using `checkoutCreate`, skip them. That Checkout API is gone. Cart is the way now.

## Things worth fixing early

- Prices formatted by hand. Use the `currencyCode` the API gives you and the phone's locale.
- No plan for expired carts. If the saved cart comes back `null`, quietly make a new one instead of showing an empty screen.
- Full-size product images on a small phone. Ask for what you need with `url(transform: { maxWidth: 600 })`.
- Old password-login code copied from somewhere. Check Shopify's current Customer Account API before building accounts.

If you sell on Shopify and would rather have someone build this for you, here's how I make a [Flutter app for a Shopify store](https://ramniwas.in/services/flutter-app-for-shopify-store/), with live examples and what affects the cost. I also do [Shopify development](https://ramniwas.in/services/shopify-developer/) on its own.
