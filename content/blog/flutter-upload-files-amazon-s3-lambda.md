---
title: "Uploading files from a Flutter app to Amazon S3 with AWS Lambda"
description: "A safe pattern for Flutter file uploads: AWS Lambda checks the user and returns a short-lived presigned URL, and the app uploads straight to Amazon S3 without storing AWS keys."
date: 2026-12-26
tags: flutter, aws, s3, serverless
cover_image: https://ramniwas.in/blog/covers/flutter-upload-files-amazon-s3-lambda.webp
cover_alt: "Flow diagram: Flutter app asks AWS Lambda for a presigned URL, then uploads the file straight to Amazon S3"
---

I used Amazon S3 and AWS Lambda in a client's meditation and music app. The app had to upload and fetch music, course content and user files, so storage was a big part of the job.

If you take one thing from this post, take this: never put AWS access keys inside a mobile app. Anyone with a bit of patience can pull them out of the build, and then your bucket is their bucket.

What I do instead keeps the keys on the server. A small Lambda function checks who's asking, decides where the file is allowed to go, and hands back a presigned URL that only works for a few minutes. The app uploads straight to S3 with it. Simple, and it scales without you thinking about it.

## How the pieces fit

1. The signed-in app asks your API for an upload URL and says what type of file it is.
2. API Gateway checks the user's login token and calls Lambda.
3. Lambda picks the S3 key, for example `uploads/<userId>/<random id>`, and signs a `PUT` URL that expires in five minutes.
4. The app sends the file bytes to that URL. The file never passes through Lambda, so large files do not hit Lambda's limits.

## The Lambda function (Node.js)

This uses the AWS SDK for JavaScript v3 and an API Gateway HTTP API with a JWT authorizer, which puts the user's claims on the request.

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

Give the Lambda's IAM role `s3:PutObject` on `arn:aws:s3:::your-bucket/uploads/*` only. The function cannot touch anything else, and the user cannot choose another user's folder because the server builds the key.

## The Flutter side

The app uses the `http` package. The `Content-Type` header on the upload must match the type the URL was signed for, or S3 rejects the request.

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

Save the returned `key` in your database next to the user or the course. Not the presigned URL, that one expires in minutes and you'll be confused later about why your links are dead.

## Fetching files back

Use the same idea in reverse: a Lambda function checks that the user may see a file and returns a presigned `GET` URL from `GetObjectCommand`. For public media that many users stream, such as course audio, put CloudFront in front of the bucket so files are cached close to users.

## Things worth adding in production

- **Size limits:** check the file size in the app, and use S3 lifecycle rules to delete unfinished uploads.
- **Large files:** above roughly 100 MB, switch to multipart uploads so a dropped connection does not restart the whole file.
- **Private by default:** keep Block Public Access on, and serve files only through presigned URLs or CloudFront.
- **Cost:** S3 storage is cheap, but data transfer adds up for audio and video. A CDN usually lowers it.

If you need AWS storage or a backend for your app, see my [AWS](https://ramniwas.in/services/aws-developer/) and [backend](https://ramniwas.in/services/backend-developer/) pages.
