---
title: "Who decides what a spin pays in Loot Hub?"
description: "How WatchCoins explains a coin balance, how Loot Hub awards prizes through Firebase callable functions and how a JSON catalog delivers HTML5 games."
date: 2026-12-16
tags: android, firebase, flutter, gamedev
cover_image: https://ramniwas.in/blog/covers/watchcoins-loot-hub-rewards-games.webp
cover_alt: "WatchCoins and Loot Hub app screens"
---

When a player looks at their coin balance, they want to know where the coins came from. Fair enough. As the developer, I've got a nastier question: which part of the system was allowed to put them there?

Alongside [TapCardo](https://ramniwas.in/blog/tapcardo-flutter-rewards-app/), I publish two smaller Android apps that illustrate those questions from different angles.

## WatchCoins gives the player a history

[WatchCoins](https://play.google.com/store/apps/details?id=com.watchcoins.watchcoins) brings rewarded videos, a daily spin, offerwall tasks, surveys and referral bonuses into one balance. The listing describes the coins as entertainment rewards with no cash value.

Imagine completing a survey and inviting a friend on the same day. A higher balance alone tells you very little about which activity earned a reward. The coin history lets you trace the credits back to their source.

## Loot Hub gives the server the decision

[Loot Hub](https://play.google.com/store/apps/details?id=com.loot_hub.loot_hub) combines casual games with daily tasks and bonuses. Players sign in with Google and follow their progress on a dashboard.

Consider what happens when someone taps Spin. If the phone could choose a prize and write the new balance directly to Firestore, a modified client could simply claim 500 coins. A check inside the spin animation would offer little protection.

In Loot Hub, the app calls `performSpin`. The server decides the prize, checks eligibility and applies the credit. Firestore rules can then deny direct client writes to the balance.

Three other callable Cloud Functions handle the remaining reward actions.

- `claimDailyReward` checks whether the player has already claimed today's bonus.
- `claimScratchReward` credits a scratch-card prize.
- `handleReferral` credits the correct accounts once for a referral.

The daily reminder, `dailyNotification`, runs on a schedule. It has a different job from the functions a player calls to collect coins.

## A small catalog for the games

The games themselves are HTML5 files on Firebase Hosting. A file called `games.json` tells the app how to display and open each one. Here's an example entry from the catalog.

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

The two paths serve different moments. The dashboard needs the thumbnail while a player browses. Once the player chooses a game, the app opens the HTML page. To add another game that fits this format, I upload its folder and add one catalog entry. The Android client already knows how to read those fields.

Firebase Hosting also serves `app-ads.txt` for AdMob verification.

That division of work carries over to other apps I build. A catalog can describe what a player sees. A callable function can decide whether an action earns a credit. A history gives the player a way to check the result.

I'm Ramniwas Saharan, a Flutter and Firebase developer from Rajasthan, India. [See my published apps](https://ramniwas.in/apps/) or [message me on WhatsApp](https://wa.me/917424891134).
