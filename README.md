# Week 5 practice: building an SPA

Campus Events grows into a real single-page app: several pages (Vue Router),
shared state (Pinia), forms with validation, and data from an API.
The API is a mock (json-server, reading `db.json`); in week 6 you replace it with NestJS.

Requires Node 24 LTS (npm 11).

```bash
npm install
npm run api     # terminal 1: mock API on http://localhost:3000
npm run dev     # terminal 2: the app on http://localhost:5173
npm test        # tests (they mock fetch, so the API does not need to run)
npm run check   # type-check
```

Already done for you: the API layer (`src/api/`), the pages (`src/pages/`),
`EventForm.vue` (a finished form to copy from), the session store (role switch).

Work through the TODOs:

- **A** `src/router/index.ts`: routes, params, lazy loading, a guard
- **B** `src/stores/events.ts`: a store with loading / error / success states
- **C** `src/validation.ts` then `src/components/BookingForm.vue`: validation and a form
- **D** `src/stores/bookings.ts`: an action that calls the API and updates another store
- **E** `src/composables/useEventFilters.ts`: move week 4's filtering into a composable

You are done when `npm test` passes (29 tests), `npm run check` shows no errors,
and you can book a seat and create an event in the browser.

`db.json` changes when you book (json-server saves to it). `git checkout db.json` resets it.


# Week 5 Answers: SPA Architecture & State Management

### Part A: Route Evaluation Order
Vue Router evaluates route definitions strictly in the order they are defined. If `/events/:id` appeared before `/events/new` without the digit regex constraint `(\\d+)`, the router would match the literal string `"new"` as a dynamic parameter value for `:id`. Consequently, navigating to `/events/new` would incorrectly render `EventDetailPage` instead of `NewEventPage`. Placing static routes before dynamic parameter routes (or using regex constraints like `\\d+`) prevents route collisions.

### Part B: Frontend Route Guards vs. API Authorization
No, a front-end route guard only restricts client-side UI navigation; it does not protect the server. A student could easily bypass the browser guard and send a direct HTTP request (e.g., via `curl` or Postman) directly to the API endpoint `POST /events`. True security requires backend authorization middleware that validates the user's authentication token and role before performing any data creation or modification.

### Part C: `watch` with `immediate: true` vs. `onMounted`
`onMounted` only executes once when the component is initially created and attached to the DOM. If a user navigates from one detail page directly to another (e.g., from `/events/2` to `/events/3`), Vue Router reuses the mounted component instance, meaning `onMounted` would not run again and the page data would remain stale. A reactive `watch` on the `id` prop with `immediate: true` ensures data is fetched both on initial load and whenever the route parameter updates.

### Part D: Booking Action Inconsistency & Atomicity
If step 2 (creating the booking) succeeds but step 3 (updating the event's seat count) fails, a data inconsistency occurs. The booking record is stored in the database, but the event's available seat count is never decremented, potentially leading to overselling. To prevent this, the backend server must handle the entire booking operation as a single atomic database transaction (or execute both operations in a unified backend endpoint) that rolls back if any step fails.

### Part E: Reactivity Preservation with `storeToRefs`
Standard JavaScript destructuring (e.g., `const { events } = store`) extracts the underlying value at that instant, severing its connection to Pinia's reactive state tracking. As a result, changes in the store will no longer trigger UI re-renders. Using `storeToRefs(store)` wraps state properties in Vue `ref` objects, preserving full reactivity across store state updates.