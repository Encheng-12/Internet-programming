# Week 6 practice: a REST API with NestJS

The Campus Events API. Data is kept in memory this week (it resets when the server restarts);
week 7 moves it to PostgreSQL.

Requires Node 24 LTS (npm 11).

```bash
npm install
npm run start:dev    # http://localhost:3000, restarts when you save
npm test             # unit tests (services): 8 tests
npm run test:e2e     # HTTP tests (status codes, validation): 13 tests
```

Read `docs/api-contract.md` first: it is the specification the tests check.

- **A** `src/events/dto/create-event.dto.ts`: validation rules
- **B** `src/events/events.service.ts` and `events.controller.ts`: create, update, delete
- **C** `src/bookings/`: booking rules, including 409 when there are not enough seats

`requests.http` has ready-made requests for the VS Code REST Client extension.
You are done when both test commands pass and `npm run build` shows no errors.

## Part A
## ValidationPipe: options and behavior

`configureApp()` in `src/setup.ts` creates a global `ValidationPipe` with:

- `whitelist: true` — without this, properties not declared in the DTO are not removed. They would remain in the request object and could reach the controller or service. With it enabled, unknown properties are removed before the DTO reaches application code.
- `forbidNonWhitelisted: true` — without this, unknown properties are simply stripped because `whitelist: true` is still enabled; the request is not refused only for that unknown field. With it enabled, the unknown property produces a `400 Bad Request` instead.
- `transform: true` — without this, the incoming plain JSON object is not converted into an instance of the DTO. Primitive conversions and other DTO-instance behavior expected by the application may not occur.

### `"booked": 99` test

With `forbidNonWhitelisted: true`, the **Invalid** request in `requests.http` returns `400` because `title` and `capacity` are invalid and `booked` is not in `CreateEventDto`. The extra `booked` property is reported as a non-whitelisted property.

After removing `forbidNonWhitelisted: true` and keeping `whitelist: true`, `"booked": 99` is silently stripped from the validated DTO. The request is no longer rejected with a `property booked should not exist` message; however, the **Invalid** request still returns `400` because `title`, `category`, `startsAt`, `location`, and `capacity` are invalid or missing.

The option was put back as `forbidNonWhitelisted: true` after the test.

## Part B

- curl.exe -i -X POST "http://localhost:3000/events" -H "Content-Type: application/json" --data-raw '{"title":"Pitch Night","category":"social","startsAt":"2026-12-01T18:00:00.000Z","location":"Hall","capacity":50}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Access-Control-Allow-Origin: http://localhost:5173
Vary: Origin
Content-Type: application/json; charset=utf-8
Content-Length: 122
ETag: W/"7a-/N2fvWWrahpz7QZkVEFOEuR+u4k"
Date: Sat, 28 Nov 2026 01:21:03 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Expected property name or '}' in JSON at position 1 (line 1 column 2)","error":"Bad Request","statusCode":400}

- curl.exe -i -X POST "http://localhost:3000/events" -H "Content-Type: application/json" --data-raw '{"title":"Pitch Night","category":"social","startsAt":"2026-12-01T18:00:00.000Z","location":"Hall","capacity":50}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Access-Control-Allow-Origin: http://localhost:5173
Vary: Origin
Content-Type: application/json; charset=utf-8
Content-Length: 122
ETag: W/"7a-/N2fvWWrahpz7QZkVEFOEuR+u4k"
Date: Sat, 28 Nov 2026 01:21:21 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Expected property name or '}' in JSON at position 1 (line 1 column 2)","error":"Bad Request","statusCode":400}

