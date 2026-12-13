# Campus Events API: Prisma and PostgreSQL

The campus events API uses Prisma and PostgreSQL instead of in-memory arrays.
The API models events and their bookings as a one-to-many relationship.
See [the ERD](docs/erd.md) and [the API contract](docs/api-contract.md).

Requires Node 24 LTS (npm 11) and PostgreSQL (Docker is the easy way).

```bash
cp .env.example .env         # then edit DATABASE_URL if needed
docker compose up -d         # PostgreSQL on localhost:5433 (skip if you run it yourself)
npm install
npm run db:migrate           # apply committed migrations
npm run db:seed              # seed organizers and events
```

Without Docker, create the two databases yourself:
`CREATE DATABASE campus_events;` and `CREATE DATABASE campus_events_test;`

Docker publishes PostgreSQL on port **5433**; `.env.example` uses that port.
Change `DATABASE_URL` to port 5432 only if your PostgreSQL server listens there.

The data model has three related entities: organizers can organize many events,
and each event can have many bookings. An event may have no organizer.

```bash
npm run start:dev            # http://localhost:3000
npm run test:e2e             # 18 HTTP tests against the campus_events_test database
npx prisma studio            # browse the data in the browser
```

Booking creation atomically checks and increments available seats before creating
the booking. Booking cancellation decrements the event and deletes the booking
in one array-form transaction. The concurrency test sends 10 requests for the
last 3 seats; each run should produce 3 successful bookings and 7 conflicts.

You are done when `npm run test:e2e` passes and `npm run build` shows no errors.
