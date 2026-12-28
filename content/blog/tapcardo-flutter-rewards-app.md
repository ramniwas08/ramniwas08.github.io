---
title: "One ad, unlimited spins and the Flutter flag behind it"
description: "Inside TapCardo and ScratchGo, from a missing reset in a rewarded spin to Firebase reminders, country-specific gift cards and daily maths prizes."
date: 2026-12-16
tags: flutter, firebase, mobile, android
cover_image: https://ramniwas.in/blog/covers/tapcardo-flutter-rewards-app.webp
cover_alt: "Three TapCardo app screens: dashboard, refer and earn, and profile"
---

Watching a rewarded ad in my app was supposed to unlock one extra spin. One spin. During a review pass I found that a single ad could keep the wheel going forever. Not my proudest moment.

The ad callback did its job. It set `_adSpinUnlocked = true`. The spin-complete handler never cleared that flag. Every subsequent check found a player who still qualified for an extra turn.

The fix? One line in the completion handler. Embarrassingly small. The regression test I'd want for it takes three steps. Watch an ad, use the extra spin, then try to spin again without watching another ad. That last tap tells you whether the fix holds.

## What a spin is worth

I build and publish [TapCardo](https://tapcardo.com), a free Flutter app listed as **TapCardo: Gift & Rewards** on the [App Store](https://apps.apple.com/app/id6758565065) and **ScratchGo** on [Google Play](https://play.google.com/store/apps/details?id=com.scratchgo.rewards).

The daily wheel uses weighted prizes. Players can also unlock Bronze, Silver and Gold scratch cards with rewarded ads. Watch and Earn has a daily ad cap. Streak milestones and personal referral codes offer other ways to collect virtual coins.

Players can spend those coins on gift cards available in their country. An admin reviews each redemption request. Even though the coins have no cash value, an unintended supply of them can change how quickly a player qualifies for a gift card. That's why I check earning limits where rewards are granted as well as in the interface.

## Where the state lives

The Android and iOS apps share a Flutter codebase and Material 3 screens. I use Provider with three main `ChangeNotifier` objects.

| Responsibility | State it owns |
|---|---|
| Account | Sign-in and account health |
| Rewards | Coin balance, streaks and daily limits |
| Championship | Timed quiz and leaderboard |

The daily maths championship gives players five timed questions. The leaderboard displays the day's top three. A scheduled Cloud Function awards the prizes, so the player doesn't need to leave the quiz screen open.

Firebase Auth handles Google Sign-In and Sign in with Apple. Cloud Firestore stores data under security rules. Google Mobile Ads supplies banner, rewarded and app-open ads. On iOS, TapCardo presents its App Tracking Transparency prompt before loading ads.

## What time is morning?

A reminder sent at 9 a.m. UTC reaches a player in India at 2:30 p.m. The schedule can run perfectly and still miss the morning.

TapCardo records the device's time zone using `flutter_timezone`. A Cloud Function runs once an hour in UTC and selects the users whose local time falls within the delivery window. That gives me one schedule to maintain across time zones.

The notification stack combines Firebase Cloud Messaging with local notifications. Backend jobs also cover daily mission reminders and a queue-triggered email sender.

## Two characters were enough to break the mask

The support screen had another small assumption hidden in its email display. The masking code kept the first two and last two characters of the part before the `@`. With just two characters, it exposed the entire name. With one, the substring calculation threw a `RangeError`.

The mask now accounts for the length of that part of the address. In the same pass, I standardised Firebase initialisation on `DefaultFirebaseOptions.currentPlatform` and fixed a country picker that appeared on every redemption when it was only needed the first time.

The most useful review question for this app has become “What happens the second time?” It catches a spin that stays unlocked, a picker that keeps coming back and a daily reward that needs to enforce its limit. For current earning and redemption rules, see the listing for your platform.

I'm Ramniwas Saharan, a Flutter and Shopify developer from Rajasthan, India. [Explore my apps](https://ramniwas.in/apps/) or [message me on WhatsApp](https://wa.me/917424891134).
