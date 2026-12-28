---
title: "Firebase Cloud Messaging से Flutter में push notification"
description: "Android और iOS के लिए चलने वाला FCM सेटअप: Android 13+ पर permission, iPhone के लिए APNs, foreground और background मैसेज, टोकन रिफ़्रेश और HTTP v1 API से सर्वर से भेजना।"
date: 2026-12-28
tags: flutter, firebase, android, ios
cover_image: https://ramniwas.in/blog/covers/flutter-firebase-push-notifications-fcm.webp
cover_alt: "सर्वर Firebase Cloud Messaging के ज़रिए Android पर और APNs के ज़रिए iPhone पर Flutter ऐप को मैसेज भेजता है"
lang: hi
---

Push notification लोगों को ऐप पर वापस लाते हैं, पर जब ये फ़ेल होते हैं तो चुपचाप होते हैं: कोई error नहीं, बस मैसेज कभी नहीं पहुँचता। मैं अपने ऐप में Firebase Cloud Messaging (FCM) इस्तेमाल करता हूँ, जैसे TapCardo के रोज़ के reminder, और दोनों प्लेटफ़ॉर्म पर भरोसेमंद डिलीवरी के लिए यही स्टेप हैं।

## 1. पैकेज और Firebase सेटअप

`firebase_core` और `firebase_messaging` जोड़ें, Android और iOS ऐप को Firebase प्रोजेक्ट से जोड़ने के लिए `flutterfire configure` चलाएँ, और `runApp` से पहले `Firebase.initializeApp()` कॉल करें।

## 2. iOS को APNs चाहिए

Apple हर iPhone notification अपनी सर्विस APNs से पहुँचाता है। FCM बस उसे आगे भेजता है, इसलिए:

1. Apple डेवलपर अकाउंट में APNs authentication key (`.p8`) बनाएँ।
2. उसे Firebase Console में Project settings → Cloud Messaging में अपलोड करें।
3. Xcode में **Push Notifications** capability और **Background Modes → Remote notifications** जोड़ें।

iOS Simulator में notification डिवाइस जैसे नहीं आते, इसलिए असली iPhone पर टेस्ट करें।

## 3. सही समय पर permission माँगें

iOS हमेशा से पूछता है, और Android 13 और उसके बाद भी notification की runtime permission चाहिए। एक कॉल दोनों संभालती है:

```dart
final settings = await FirebaseMessaging.instance.requestPermission();
if (settings.authorizationStatus == AuthorizationStatus.denied) {
  // Do not ask again on every launch; explain the benefit in settings instead.
}
```

तब पूछें जब यूज़र समझ ले कि notification से क्या फ़ायदा है (जैसे पहला reminder सेट करने के बाद), पहली ही स्क्रीन पर नहीं।

## 4. टोकन सेव करें और ताज़ा रखें

```dart
final token = await FirebaseMessaging.instance.getToken();
await api.saveDeviceToken(token);

FirebaseMessaging.instance.onTokenRefresh.listen(api.saveDeviceToken);
```

टोकन दोबारा इंस्टॉल करने पर और कभी-कभी अपने आप बदल जाते हैं। इन्हें सर्वर पर हर यूज़र और हर डिवाइस के हिसाब से रखें, और FCM जिस टोकन को unregistered बताए उसे हटा दें।

## 5. ऐप की हर स्थिति में मैसेज संभालें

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

background handler एक top-level फ़ंक्शन होना चाहिए जिस पर `@pragma('vm:entry-point')` लगा हो। Android पर ऐप खुला हो तब आया notification अपने आप **नहीं** दिखता; उसे `flutter_local_notifications` या ऐप के अंदर बैनर से ख़ुद दिखाएँ। iOS पर `setForegroundNotificationPresentationOptions(alert: true, sound: true)` से दिखता है।

## 6. सर्वर से HTTP v1 के ज़रिए भेजें

server key वाला पुराना FCM legacy API बंद हो चुका है। HTTP v1 API से भेजें, या आसान तरीका, Firebase Admin SDK से, जो OAuth टोकन ख़ुद संभालता है:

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

कौन सी स्क्रीन खुलनी है, वह `data` में रखें और `openTargetScreen` में पढ़ें। सबको मैसेज भेजने के लिए डिवाइस को `subscribeToTopic('news')` से topic पर जोड़ें और टोकन पर loop चलाने की जगह topic पर भेजें।

## notification न पहुँचने की आम वजहें

- APNs key नहीं है या गलत Firebase प्रोजेक्ट में अपलोड हुई है।
- Android 13+ पर permission मना हुई और दोबारा कभी नहीं पूछी गई।
- कुछ Android ब्रांड की battery optimisation background डिलीवरी रोक देती है; समय ज़रूरी हो तो यूज़र से ऐप को allow करवाएँ।
- दोबारा इंस्टॉल के बाद सर्वर पर पुराने टोकन।

अगर आपको भरोसेमंद notification, reminder और Firebase बैकएंड वाला ऐप चाहिए, तो मेरे [Firebase और Google Cloud](https://ramniwas.in/services/google-cloud-firebase-developer/) और [Flutter ऐप डेवलपमेंट](https://ramniwas.in/services/flutter-app-developer/) पेज देखें।
