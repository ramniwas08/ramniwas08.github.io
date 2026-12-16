---
title: "WatchCoins and Loot Hub: two small Android apps, and why rewards belong in Cloud Functions"
published: false
description: "Two of my Google Play apps, WatchCoins and Loot Hub: what they do, how Loot Hub hands out daily rewards, spins and scratch cards through callable Cloud Functions, and how it serves HTML5 mini-games from Firebase Hosting."
tags: android, firebase, flutter, gamedev
canonical_url: https://ramniwas08.github.io/blog/watchcoins-loot-hub-rewards-games/
---

Besides [TapCardo](https://ramniwas08.github.io/blog/tapcardo-flutter-rewards-app/), I publish two smaller apps on Google Play: **WatchCoins** and **Loot Hub**. Both use virtual coins, and both taught me something about where reward logic should live.

## WatchCoins

[WatchCoins on Google Play](https://play.google.com/store/apps/details?id=com.watchcoins.watchcoins) puts several everyday activities into one coin balance:

- Rewarded videos
- A daily spin
- Offerwall tasks and surveys
- Referral bonuses
- A coin history, so users can see where every coin came from

The listing says plainly that the coins are entertainment rewards with no cash value. Saying that clearly is part of getting a rewards app through Play review.

## Loot Hub

[Loot Hub on Google Play](https://play.google.com/store/apps/details?id=com.loot_hub.loot_hub) mixes casual mini-games with daily tasks and bonuses. Users sign in with Google, and a dashboard shows their progress.

### Rewards are decided on the server

Every action that grants coins in Loot Hub is a **callable Cloud Function**, not a Firestore write from the app:

| Function | What it does |
|---|---|
| `claimDailyReward` | Grants the daily bonus once per day |
| `performSpin` | Runs the spin and decides the prize on the server |
| `claimScratchReward` | Grants a scratch-card prize |
| `handleReferral` | Credits a referral once, to the right accounts |
| `dailyNotification` | Scheduled daily reminder |

The reason is simple. Anything the app can write, a modified app can write too. If the client decides "you won 500 coins" and writes it to Firestore, someone will eventually send 500 coins without spinning. When the server picks the prize, checks the daily limit and writes the balance, the app can only *ask*. Firestore rules can then block direct balance writes from clients completely.

### Mini-games from Firebase Hosting

The games are plain HTML5 games served from Firebase Hosting, listed in a small `games.json` catalog:

```json
[
  {
    "title": "Flappy Bird",
    "thumb": "flappy/assets/thumb.png",
    "url": "flappy/index.html",
    "desc": "Tap to fly between pipes!"
  }
]
```

Adding a game means dropping its folder next to the catalog and adding one entry, with no app release and no store review. The same hosting serves `app-ads.txt`, which AdMob uses to verify that the app is allowed to show ads.

## What carried over to client work

- **Server-side reward and payment logic** is now my default for any app with coins, credits, wallets or referrals.
- **A JSON catalog on hosting** is a cheap way to change app content without shipping a new build.
- **Honest store listings** that state clearly what users get save a lot of back and forth with reviewers.

*I'm Ramniwas Saharan, a Flutter and Firebase developer from Rajasthan, India. [See all my published apps](https://ramniwas08.github.io/apps/) or [message me on WhatsApp](https://wa.me/917424891134).*
