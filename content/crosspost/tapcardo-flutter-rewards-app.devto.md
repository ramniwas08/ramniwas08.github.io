---
title: "Building TapCardo: a Flutter rewards app with Firebase, scratch cards and daily streaks"
published: false
description: "How TapCardo (ScratchGo on Android) is built: Flutter, Provider, Firestore, AdMob rewarded ads, Sign in with Apple, timezone-aware push notifications, and the small bugs that quietly give away coins."
tags: flutter, firebase, mobile, android
canonical_url: https://ramniwas08.github.io/blog/tapcardo-flutter-rewards-app/
---

[TapCardo](https://tapcardo.com) is a free rewards app I built and publish myself. It is called **TapCardo: Gift & Rewards** on the [App Store](https://apps.apple.com/app/id6758565065) and **ScratchGo** on [Google Play](https://play.google.com/store/apps/details?id=com.scratchgo.rewards). Users play short daily activities, collect virtual coins and redeem them for gift cards. Both stores' listings describe the current rules.

This post covers how it is built and what I learned running a rewards app, where every bug can end up costing real money.

## What the app does

- **Scratch cards** in Bronze, Silver and Gold tiers, unlocked with a rewarded ad
- **A daily spin wheel** with weighted prizes
- **A daily maths championship:** five timed questions, with a leaderboard of the day's top three
- **Watch and earn:** a capped number of rewarded ads a day
- **Daily streaks** with milestone bonuses
- **Referrals** with a personal invite code
- **Redemption:** a gift-card marketplace filtered by the user's country, with every request approved by an admin

## The stack

| Part | Choice |
|---|---|
| App | Flutter (one codebase for Android and iOS), Material 3 |
| State | Provider + `ChangeNotifier` (auth, rewards, championship) |
| Data | Cloud Firestore with security rules |
| Sign-in | Firebase Auth with Google Sign-In and Sign in with Apple |
| Ads | Google Mobile Ads: banner, rewarded and app-open |
| Backend jobs | Cloud Functions for Firebase (scheduled and triggered) |
| Notifications | Firebase Cloud Messaging + local notifications |
| iOS privacy | App Tracking Transparency prompt before ads |

Three providers hold most of the logic: one for auth and account health, one for coins, streaks and daily limits, and one for the championship quiz and leaderboard. The screens stay thin.

## Notifications at the right local hour

A daily reminder at 9 a.m. UTC lands at 2:30 p.m. in India and 4 a.m. in California. So the reminder function is scheduled **every hour in UTC**, and on each run it picks the users whose *local* time matches the send window. Each user's timezone is saved on the device with `flutter_timezone`. One function, one schedule, and everyone gets the message in their own morning.

The same pattern runs the daily jobs: a scheduled function gives out the championship prizes, another sends a daily-missions reminder, and a queue-triggered function sends emails.

## The bugs that cost coins

In a rewards app, a bug in a UI state flag is a money bug. Two real examples from a review pass:

**An ad-unlocked spin that never re-locked.** Watching a rewarded ad set `_adSpinUnlocked = true` for one extra spin. Nothing set it back to `false` when the spin finished, so one ad gave unlimited spins. The fix was one line in the spin-complete handler. The lesson: **every "unlocked" flag needs an explicit point where it locks again,** and that point needs a test.

**Masking an email crashed on short addresses.** The support screen showed a masked email using `substring(0, 2)` and `substring(length - 2)`. A two-letter address like `ab@x.com` came back unmasked, and a one-letter one threw a `RangeError`. Masking now depends on the length of the part before the `@`.

Other fixes in the same pass were ordinary: initialise Firebase with `DefaultFirebaseOptions.currentPlatform` everywhere, and a redeem button that showed the country picker every time instead of only on the first redemption.

## What I'd tell anyone building a rewards app

1. **Treat coins like money.** Cap daily earnings, and check reward rules again wherever the coins are actually granted, not only in the UI.
2. **Approve redemptions by hand at first.** A human check on gift-card requests catches abuse that rules miss.
3. **Write the store listing as carefully as the code.** Apple and Google both review rewards apps closely. Coins with no cash value, clear terms and a working privacy policy matter.
4. **Ask for tracking consent before loading ads on iOS.** The App Tracking Transparency prompt has to come first.

TapCardo is my own product, and building it is where I learned most of what I now use in client apps: Firebase security rules, ad mediation, scheduled backend jobs and getting through store review.

*I'm Ramniwas Saharan, a Flutter and Shopify developer from Rajasthan, India. Need an Android and iOS app built? [See my apps](https://ramniwas08.github.io/apps/) or [message me on WhatsApp](https://wa.me/917424891134).*
