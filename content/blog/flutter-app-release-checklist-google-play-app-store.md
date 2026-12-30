---
title: "Flutter app release checklist for Google Play and the App Store"
description: "What to prepare before you submit a Flutter app: signing, version numbers, the Play closed test, Data safety, privacy labels, account deletion and the review notes that avoid rejections."
date: 2026-12-28
tags: flutter, android, ios, mobile
cover_image: https://ramniwas.in/blog/covers/flutter-app-release-checklist-google-play-app-store.webp
cover_alt: "Release checklist for a Flutter app with Google Play and App Store columns: signing, testing, privacy forms and review notes"
---

Here's something nobody tells you when you start: the code is usually the easy part of a release. What actually holds an app back is a form you forgot, a test login the reviewer can't get into, or some Play Console rule you only find out about after you hit Submit.

I've pushed 10+ client apps and a few of my own through both stores by now. This is the list I run through before any first submission. It's not glamorous. It saves weeks.

## Sort out the boring identity stuff first

Decide the package name properly. `com.company.app` is permanent once you upload, so rushing it means living with `com.example.something` forever. I keep the Android package name and the iOS bundle ID the same, it makes analytics and support less confusing later.

Versioning lives in one line of `pubspec.yaml`:

```yaml
version: 1.2.0+12
```

1.2.0 is what users see. 12 is the build number, and both stores refuse a build number they've already seen. So bump the number after the `+` every single upload, even for a tiny fix.

And please change the icon. Reviewers notice the default Flutter logo, and so do users.

## Google Play

Build an App Bundle. APKs aren't accepted for new apps anymore.

```bash
flutter build appbundle --release
```

**The upload key.** With Play App Signing, Google keeps the real signing key and you sign uploads with your own upload key. Keep that keystore and its passwords out of git and back them up somewhere safe. If you lose it, Play support can reset it, but you'll lose a few days waiting.

**Target API level.** Google bumps the required level every year. Check the requirement in Play Console before you start, not after the upload bounces.

**The closed test (this one surprises everyone).** If you opened a personal developer account recently, Google wants a closed test with at least 12 testers who stay opted in for 14 days straight before you can go to production. Organisation accounts don't have this rule. If the app is for a business, I'd honestly just register it as an organisation.

**Data safety.** Be honest here. Firebase Analytics, Crashlytics, AdMob, payment SDKs, they all collect something, and the form has to match what the app really does.

**Account deletion.** If people can sign up, they need a way to delete the account inside the app, plus a web link where they can ask for deletion without reinstalling.

Then the listing itself: short description, full description, at least two phone screenshots, a 512×512 icon, a 1024×500 feature graphic and a privacy policy link.

## The App Store

```bash
flutter build ipa --release
```

Upload the archive through Xcode or Transporter and attach the build to a version in App Store Connect.

A few things Apple cares about more than Google does:

- **App Privacy labels.** Same idea as Data safety. Every SDK counts.
- **Tracking.** Only show the App Tracking Transparency prompt if you actually track, and write a real reason in `Info.plist`.
- **Account deletion inside the app.** Not a web link. Inside the app.
- **Login options.** Offer Google or Facebook login and Apple will ask for an equivalent privacy-friendly option too, like Sign in with Apple.
- **Subscriptions.** You need a Restore Purchases button and clear pricing on the paywall.

## Write review notes like the reviewer is in a hurry

Because they are. One of the most common rejections is plain "we couldn't log in". Give them a demo account that works and tell them what to tap.

If anything in the app could look odd, rewards, background location, health data, paid content, explain it in two or three honest lines. It's much faster than arguing after a rejection.

Also delete the test screens and the lorem ipsum. Apple rejects apps that look half finished, and they're not wrong to.

## After it's approved

On Play I almost always start with a staged rollout, around 20%, and watch the crash reports for a day before going to everyone. And I keep a small release log: version, build number, date, what changed. You'll thank yourself the next time a reviewer asks "what's new in this build?"

If you'd rather hand the whole release to someone who's done it a lot, you can [hire me for just that part](https://ramniwas.in/services/hire-flutter-developer/), or have a look at my [Flutter app development](https://ramniwas.in/services/flutter-app-developer/), [Android](https://ramniwas.in/services/android-app-developer/) and [iOS](https://ramniwas.in/services/ios-app-developer/) pages.
