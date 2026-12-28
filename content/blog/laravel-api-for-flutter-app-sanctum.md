---
title: "A Laravel API for a Flutter app: Sanctum login, clean JSON and pagination"
description: "The Laravel setup I use behind Flutter apps: Sanctum tokens for login, API Resources for stable JSON, validation errors the app can show, and pagination for long lists."
date: 2026-12-28
tags: laravel, php, flutter, api
cover_image: https://ramniwas.in/blog/covers/laravel-api-for-flutter-app-sanctum.webp
cover_alt: "Diagram of a Flutter app sending a Bearer token to a Laravel API protected by Sanctum, which returns JSON resources"
---

A lot of the Flutter apps I've worked on sit on top of Laravel. Factory Cart did, and so did Heal with Lark, the meditation and music app. I like Laravel for this job because one project gives you the API, the admin panel and the database migrations, and PHP hosting is cheap and everywhere in India.

But a Laravel backend can be lovely or painful to build an app against. In my experience it comes down to three things: how login works, what the JSON looks like, and what happens when something goes wrong.

## Login: just use Sanctum tokens

For a mobile app, cookies are more trouble than they're worth. Sanctum gives you plain API tokens instead. On a recent Laravel, `php artisan install:api` sets up Sanctum and `routes/api.php` for you. Add `HasApiTokens` to the `User` model and write something like this:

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

Small thing, but I name the token after the device ("Pixel 7", "iPhone 13"). Later you can show users their active sessions, and logout only kills the token on the phone they're holding.

## JSON: don't return models directly

It's tempting to `return $order;` and move on. Then someone adds a column, or renames one, and the app breaks on a Friday evening. API Resources stop that from happening, because the Resource *is* the contract:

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

Dates as ISO 8601. Money as a number, with the currency next to it. The Flutter side shouldn't have to guess formats.

## Lists: paginate from day one

```php
public function index(Request $request)
{
    return OrderResource::collection(
        $request->user()->orders()->with('items')->latest()->paginate(20)
    );
}
```

You get `data`, `links` and `meta` back, and `meta` has `current_page` and `last_page`. That's all the app needs for infinite scroll. Ten orders in testing becomes two thousand in production faster than you'd think.

## Errors the app can actually show

Send `Accept: application/json` from the app and Laravel returns validation failures as a 422 with an `errors` object, one key per field. Show those messages under the right input. That alone makes forms feel ten times better.

For a missing or expired token, return 401 and send the user back to the login screen. Don't let the app sit there with a spinner.

## The Flutter side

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

Keep the token in `flutter_secure_storage`. Plain shared preferences is not the place for it.

## Before you go live

- HTTPS only. No exceptions.
- Put the `throttle` middleware on `/login` so nobody can hammer it.
- Version your routes, `/api/v1/...`. Old app versions stay installed for months, and they need to keep working when you change things.
- Push slow work like emails and notifications onto a queue, so the app isn't waiting on them.

If you need a backend or an admin panel for your app, take a look at my [Laravel & PHP](https://ramniwas.in/services/laravel-developer/) and [backend](https://ramniwas.in/services/backend-developer/) pages.
