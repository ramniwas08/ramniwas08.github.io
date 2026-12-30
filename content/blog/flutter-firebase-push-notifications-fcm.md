---
title: "Push notifications in Flutter with Firebase Cloud Messaging"
description: "A working FCM setup for Android and iOS: permissions on Android 13+, APNs for iPhone, foreground and background messages, token refresh and sending from your server with the HTTP v1 API."
date: 2026-12-28
tags: flutter, firebase, android, ios
cover_image: https://ramniwas.in/blog/covers/flutter-firebase-push-notifications-fcm.webp
cover_alt: "Flow diagram: server sends a message through Firebase Cloud Messaging to a Flutter app on Android and on iPhone through APNs"
---

The annoying thing about push notifications is how they fail. There's no crash and no red error. The message just never shows up, and you're left wondering whether it's the phone, the token, Apple or your server.

I use Firebase Cloud Messaging in my own apps, TapCardo's daily reminders run on it, so this is the setup I go with now. Follow it in order and most of the "why isn't it arriving" problems go away.

## Start with Firebase

Add `firebase_core` and `firebase_messaging`, run `flutterfire configure` to hook both apps up to your Firebase project, and call `Firebase.initializeApp()` before `runApp`. Nothing clever yet.

## iPhone: sort out APNs first

Every notification on an iPhone goes through Apple's own service, APNs. FCM doesn't deliver to iPhones itself, it hands the message to Apple. So before you write any Dart:

1. Create an APNs auth key (the `.p8` file) in your Apple developer account.
2. Upload it in the Firebase Console, under Project settings → Cloud Messaging.
3. In Xcode, turn on **Push Notifications** and **Background Modes → Remote notifications**.

If iOS notifications don't work at all, it's almost always one of these three. And test on a real iPhone, the simulator isn't a fair test here.

## Ask for permission when it makes sense

iOS has always asked. Since Android 13, Android asks too. The same call handles both:

```dart
final settings = await FirebaseMessaging.instance.requestPermission();
if (settings.authorizationStatus == AuthorizationStatus.denied) {
  // Do not ask again on every launch; explain the benefit in settings instead.
}
```

Timing matters more than the code. Asking on the very first screen, before the user knows what the app even does, gets a lot of "Don't allow". Ask right after they do something where a notification obviously helps, like setting their first reminder.

## Save the token, and keep listening for new ones

```dart
final token = await FirebaseMessaging.instance.getToken();
await api.saveDeviceToken(token);

FirebaseMessaging.instance.onTokenRefresh.listen(api.saveDeviceToken);
```

Tokens change. Reinstall the app and you get a new one, and sometimes they rotate on their own. Store them per user and per device on the server, and clean up any token FCM tells you is unregistered.

## The app has three states, handle all of them

```dart
@pragma('vm:entry-point')
Future<void> onBackgroundMessage(RemoteMessage message) async {
  await Firebase.initializeApp();
  // Keep this short: update local data, no UI.
}

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  FirebaseMessaging.onBackgroundMessage(onBackgroundMessage);
  runApp(const App());
}

// In the app:
FirebaseMessaging.onMessage.listen(showInAppBanner);           // app open
FirebaseMessaging.onMessageOpenedApp.listen(openTargetScreen);  // tapped from background
final initial = await FirebaseMessaging.instance.getInitialMessage(); // tapped when closed
if (initial != null) openTargetScreen(initial);
```

Two gotchas. The background handler has to be a top-level function with `@pragma('vm:entry-point')`, or release builds can strip it out. And on Android, a notification that arrives while the app is open does **not** pop up by itself. You have to show it, either with `flutter_local_notifications` or your own banner. On iOS, `setForegroundNotificationPresentationOptions(alert: true, sound: true)` takes care of it.

## Sending from your server

The old legacy API with a server key is shut down, so a lot of older tutorials no longer work. Use the HTTP v1 API, or the easier route, the Firebase Admin SDK, which deals with the auth tokens for you:

```js
import { initializeApp } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';

initializeApp(); // uses a service account
await getMessaging().send({
  token: deviceToken,
  notification: { title: 'Your daily spin is ready', body: 'Open the app to play.' },
  data: { screen: 'spin' },
});
```

I put the target screen in `data` and read it in `openTargetScreen`, so tapping a notification lands the user exactly where it should. For announcements to everyone, subscribe devices to a topic (`subscribeToTopic('news')`) and send to the topic. Looping over thousands of tokens yourself is slow and pointless.

## When notifications still don't arrive

Run down this list:

- APNs key missing, or uploaded to a different Firebase project.
- User said no on Android 13+, and the app never gave them a way to turn it back on.
- Aggressive battery savers on some Android phones killing background delivery. If timing matters, ask users to exclude your app.
- Stale tokens on the server after a reinstall.

If you want an app with dependable notifications, reminders and a Firebase backend behind it, see my [Firebase and Google Cloud](https://ramniwas.in/services/google-cloud-firebase-developer/) and [Flutter app development](https://ramniwas.in/services/flutter-app-developer/) pages. For a single feature like this in an existing app, you can also [hire me by the hour](https://ramniwas.in/services/hire-flutter-developer/).
