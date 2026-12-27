---
title: "Flutter ऐप से AWS Lambda के ज़रिए Amazon S3 पर फ़ाइल अपलोड करना"
description: "Flutter फ़ाइल अपलोड का सुरक्षित तरीका: AWS Lambda यूज़र जाँचकर कुछ मिनट चलने वाला presigned URL देता है, और ऐप बिना AWS key रखे सीधे Amazon S3 पर अपलोड करता है।"
date: 2026-12-26
tags: flutter, aws, s3, serverless
cover_image: https://ramniwas.in/blog/covers/flutter-upload-files-amazon-s3-lambda.webp
cover_alt: "Flutter ऐप AWS Lambda से presigned URL लेता है और फ़ाइल सीधे Amazon S3 पर भेजता है"
lang: hi
---

मैंने एक क्लाइंट के मेडिटेशन और म्यूज़िक ऐप में Amazon S3 और AWS Lambda इस्तेमाल किए हैं, जहाँ ऐप म्यूज़िक, कोर्स कंटेंट और यूज़र फ़ाइलें अपलोड और डाउनलोड करता है। सबसे ज़रूरी नियम: AWS access key कभी ऐप के अंदर न रखें। कोई भी उन्हें build से निकाल सकता है।

नीचे का तरीका key को सर्वर पर रखता है। एक छोटा Lambda फ़ंक्शन जाँचता है कि कौन माँग रहा है, तय करता है कि फ़ाइल कहाँ जा सकती है, और कुछ मिनट चलने वाला presigned URL लौटाता है। फिर ऐप सीधे S3 पर अपलोड करता है।

## सब कुछ कैसे जुड़ता है

1. लॉगिन किया हुआ ऐप आपके API से अपलोड URL माँगता है और बताता है कि फ़ाइल किस प्रकार की है।
2. API Gateway यूज़र का लॉगिन token जाँचकर Lambda को बुलाता है।
3. Lambda S3 key चुनता है, जैसे `uploads/<userId>/<random id>`, और पाँच मिनट में खत्म होने वाला `PUT` URL sign करता है।
4. ऐप फ़ाइल उसी URL पर भेजता है। फ़ाइल Lambda से होकर नहीं जाती, इसलिए बड़ी फ़ाइलें Lambda की सीमा से नहीं टकरातीं।

## Lambda फ़ंक्शन (Node.js)

इसमें JavaScript के लिए AWS SDK v3 और JWT authorizer वाला API Gateway HTTP API है, जो यूज़र की जानकारी request में डाल देता है।

```js
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";

const s3 = new S3Client({});
const BUCKET = process.env.BUCKET;
const ALLOWED = new Set(["audio/mpeg", "image/jpeg", "image/png"]);

export const handler = async (event) => {
  const userId = event.requestContext?.authorizer?.jwt?.claims?.sub;
  if (!userId) return { statusCode: 401, body: "" };

  const { contentType } = JSON.parse(event.body ?? "{}");
  if (!ALLOWED.has(contentType)) {
    return { statusCode: 400, body: JSON.stringify({ error: "File type not allowed" }) };
  }

  const key = `uploads/${userId}/${randomUUID()}`;
  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }),
    { expiresIn: 300 },
  );
  return { statusCode: 200, body: JSON.stringify({ url, key }) };
};
```

Lambda के IAM role को सिर्फ़ `arn:aws:s3:::your-bucket/uploads/*` पर `s3:PutObject` दें। फ़ंक्शन कुछ और नहीं छू सकता, और यूज़र किसी दूसरे यूज़र का फ़ोल्डर नहीं चुन सकता, क्योंकि key सर्वर बनाता है।

## Flutter की तरफ़

ऐप `http` पैकेज इस्तेमाल करता है। अपलोड का `Content-Type` header उसी प्रकार से मेल खाना चाहिए जिसके लिए URL sign हुआ था, नहीं तो S3 request ठुकरा देता है।

```dart
import 'dart:convert';
import 'dart:io';
import 'package:http/http.dart' as http;

Future<String> uploadToS3(File file, String contentType, String idToken) async {
  final res = await http.post(
    Uri.parse('https://api.example.com/upload-url'),
    headers: {
      'Authorization': 'Bearer $idToken',
      'Content-Type': 'application/json',
    },
    body: jsonEncode({'contentType': contentType}),
  );
  if (res.statusCode != 200) {
    throw Exception('Could not get an upload URL (${res.statusCode})');
  }
  final data = jsonDecode(res.body) as Map<String, dynamic>;

  final put = await http.put(
    Uri.parse(data['url'] as String),
    headers: {'Content-Type': contentType},
    body: await file.readAsBytes(),
  );
  if (put.statusCode != 200) {
    throw Exception('Upload failed (${put.statusCode})');
  }
  return data['key'] as String;
}
```

लौटाई गई `key` को अपने डेटाबेस में यूज़र या कोर्स के साथ सेव करें। presigned URL सेव न करें; वह खत्म हो जाता है।

## फ़ाइलें वापस लाना

यही तरीका उल्टा इस्तेमाल करें: एक Lambda फ़ंक्शन जाँचता है कि यूज़र फ़ाइल देख सकता है, और `GetObjectCommand` से presigned `GET` URL लौटाता है। कोर्स ऑडियो जैसी पब्लिक मीडिया, जिसे कई यूज़र stream करते हैं, उसके लिए bucket के आगे CloudFront लगाएँ ताकि फ़ाइलें यूज़र के पास cache हों।

## प्रोडक्शन में जोड़ने लायक बातें

- **साइज़ सीमा:** ऐप में फ़ाइल का साइज़ जाँचें, और अधूरे अपलोड हटाने के लिए S3 lifecycle rule लगाएँ।
- **बड़ी फ़ाइलें:** लगभग 100 MB से ऊपर multipart अपलोड इस्तेमाल करें, ताकि कनेक्शन टूटने पर पूरी फ़ाइल दोबारा न भेजनी पड़े।
- **डिफ़ॉल्ट रूप से निजी:** Block Public Access चालू रखें, और फ़ाइलें सिर्फ़ presigned URL या CloudFront से दें।
- **खर्च:** S3 स्टोरेज सस्ता है, पर ऑडियो और वीडियो का डेटा ट्रांसफ़र बढ़ता जाता है। CDN से अक्सर यह कम होता है।

अगर आपको अपने ऐप के लिए AWS स्टोरेज या बैकएंड चाहिए, तो मेरे [AWS](https://ramniwas.in/services/aws-developer/) और [बैकएंड](https://ramniwas.in/services/backend-developer/) पेज देखें।
