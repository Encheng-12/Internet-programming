# Week 06 Answers

1. **Yes, DELETE is idempotent.** Idempotent means repeating the same request has the same effect on server state as making it once. The first call removes event 2; the second returns 404 because it is already gone, but the event remains absent, so the state is unchanged.

2. **The browser blocks the frontend from reading the response.** CORS is enforced by browsers to prevent a page from accessing responses from another origin unless the API allows that origin. `curl` is not a browser and does not enforce CORS, so it can read the API response.

3. **NestJS creates `EventsService` through dependency injection.** At application startup, Nest reads `EventsModule`'s `providers` and creates the service when it initializes the module. It is a singleton by default, so one instance is shared with `EventsController` and, through the exported provider, `BookingsModule`.

4. **`forbidNonWhitelisted: true` in `src/setup.ts` makes the global `ValidationPipe` reject `booked`.** `CreateEventDto` does not declare that property, so the pipe responds with 400 for the unknown field. If that option is removed while `whitelist: true` remains enabled, `booked` is stripped from the validated DTO rather than causing the request to be rejected for that field.

5. **The seat-capacity rule belongs in `BookingsService` because it is business logic and must be enforced by the server.** Clients can bypass the Vue form or call the API directly, so frontend-only validation is not reliable. Keeping the rule in the service also keeps the controller focused on HTTP and lets the rule apply wherever the service is used.
