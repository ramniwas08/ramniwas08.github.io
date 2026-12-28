---
title: "Flutter ऐप के लिए Laravel API: Sanctum लॉगिन, साफ़ JSON और pagination"
description: "Flutter ऐप के पीछे मैं Laravel कैसे सेट करता हूँ: लॉगिन के लिए Sanctum टोकन, स्थिर JSON के लिए API Resources, ऐप में दिखने लायक validation errors और लंबी लिस्ट के लिए pagination।"
date: 2026-12-28
tags: laravel, php, flutter, api
cover_image: https://ramniwas.in/blog/covers/laravel-api-for-flutter-app-sanctum.webp
cover_alt: "Flutter ऐप Bearer टोकन के साथ Sanctum से सुरक्षित Laravel API को रिक्वेस्ट भेजता है और JSON वापस आता है"
lang: hi
---

मैंने जिन Flutter ऐप पर काम किया है, उनमें से कई Laravel बैकएंड से बात करते हैं, जैसे Factory Cart और मेडिटेशन व म्यूज़िक ऐप Heal with Lark। मोबाइल बैकएंड के लिए Laravel अच्छा है: एक ही कोडबेस में API, admin panel और डेटाबेस migrations मिल जाते हैं। ऐप बनाना आसान होगा या मुश्किल, यह तीन चीज़ें तय करती हैं: लॉगिन, JSON का ढाँचा और errors का फ़ॉर्मेट।

## 1. Sanctum टोकन से लॉगिन

Laravel Sanctum सीधे API टोकन देता है, जो मोबाइल ऐप के लिए cookies से बेहतर हैं। नए Laravel वर्ज़न पर `php artisan install:api` Sanctum और `routes/api.php` सेट कर देता है। `User` मॉडल में `HasApiTokens` trait जोड़ें, फिर:

```php
// routes/api.php
Route::post('/login', function (Request $request) {
    $data = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
        'device' => ['required', 'string', 'max:100'],
    ]);

    $user = User::where('email', $data['email'])->first();
    if (! $user || ! Hash::check($data['password'], $user->password)) {
        throw ValidationException::withMessages(['email' => 'These details do not match our records.']);
    }

    return ['token' => $user->createToken($data['device'])->plainTextToken, 'user' => new UserResource($user)];
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', fn (Request $r) => new UserResource($r->user()));
    Route::post('/logout', function (Request $r) {
        $r->user()->currentAccessToken()->delete();
        return response()->noContent();
    });
    Route::get('/orders', [OrderController::class, 'index']);
});
```

टोकन का नाम डिवाइस पर रखने से यूज़र बाद में अपने सेशन देख और हटा सकते हैं, और logout सिर्फ़ उसी फ़ोन का टोकन मिटाता है।

## 2. API Resources से स्थिर JSON

Eloquent मॉडल सीधे लौटाने से अंदर के कॉलम बाहर दिखते हैं और टेबल बदलते ही JSON बदल जाता है। API Resource वह ढाँचा तय कर देता है जिस पर ऐप चलता है:

```php
class OrderResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'total' => (float) $this->total,
            'placed_at' => $this->created_at->toIso8601String(),
            'items' => OrderItemResource::collection($this->whenLoaded('items')),
        ];
    }
}
```

तारीख़ें ISO 8601 में और पैसे नंबर के रूप में currency फ़ील्ड के साथ भेजें। तब Flutter बिना अंदाज़ा लगाए इन्हें पढ़ लेता है।

## 3. लंबी लिस्ट के लिए pagination

```php
public function index(Request $request)
{
    return OrderResource::collection(
        $request->user()->orders()->with('items')->latest()->paginate(20)
    );
}
```

जवाब में `data`, `links` और `meta` (`current_page` और `last_page` के साथ) आते हैं। Flutter में लिस्ट ख़त्म होने के पास अगला पेज लोड करें और `current_page` बराबर `last_page` होने पर रुक जाएँ।

## 4. ऐसे errors जो ऐप दिखा सके

रिक्वेस्ट में `Accept: application/json` हो तो Laravel validation की गलतियाँ HTTP 422 के साथ फ़ील्ड के हिसाब से `errors` ऑब्जेक्ट में देता है। ये मैसेज फ़ॉर्म के सही फ़ील्ड के पास दिखाएँ। एक्सपायर या ग़ायब टोकन पर 401 दें और यूज़र को लॉगिन पर भेजें।

## Flutter की तरफ़

```dart
final res = await http.get(
  Uri.parse('$baseUrl/api/orders?page=$page'),
  headers: {'Accept': 'application/json', 'Authorization': 'Bearer $token'},
);
if (res.statusCode == 401) return goToLogin();
final body = jsonDecode(res.body);
final orders = (body['data'] as List).map((j) => Order.fromJson(j)).toList();
final hasMore = body['meta']['current_page'] < body['meta']['last_page'];
```

टोकन सामान्य shared preferences में नहीं, `flutter_secure_storage` में रखें।

## लाइव करने से पहले

- API सिर्फ़ HTTPS पर चलाएँ।
- `/login` पर rate limiting लगाएँ (Laravel का `throttle` middleware)।
- routes का वर्ज़न रखें (`/api/v1/...`) ताकि API बदलने पर पुराने ऐप वर्ज़न चलते रहें।
- ईमेल और push notification जैसे भारी काम queue पर डालें ताकि रिक्वेस्ट तेज़ रहें।

अगर आपके ऐप को बैकएंड या admin panel चाहिए, तो मेरे [Laravel और PHP](https://ramniwas.in/services/laravel-developer/) और [बैकएंड](https://ramniwas.in/services/backend-developer/) पेज देखें।
