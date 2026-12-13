# Week 9 answers

## 19. Booking foreign key

Each booking belongs to one event, so the foreign key is stored on the many side as `Booking.eventId`. The one-to-many relation is represented by that foreign key and the reverse `Event.bookings` relation in Prisma; an `Event` row does not need a list of booking IDs.

## 20. The `booked` counter

`booked` is a denormalized occupied-seat count that makes event reads and capacity checks fast without summing every booking. Booking creation and cancellation must update it in the same transaction as the corresponding booking write, and clients must not set it directly. The seed currently treats its initial counts as baseline occupancy; if `booked` must equal `SUM(Booking.seats)`, seed/import data must also create matching booking rows.

## 21. Migrations and client generation

`prisma migrate dev` compares the Prisma schema with migration history, creates a migration when needed, and applies it to the development database. `prisma generate` rebuilds the generated Prisma Client types and API from the schema; it does not change the database.

## 22. The N+1 query problem

Running one event query and then one bookings query per event is the N+1 query problem: 20 events cause 21 database queries. Fetch the relation with `this.prisma.event.findMany({ include: { bookings: true } })` so Prisma loads the events and their bookings together rather than querying inside a loop.

## 23. Concurrent booking race

With a read-check-update approach, both requests can read the same old `booked` value and each conclude that the last seat is available before either write commits. The second write is based on stale state, so both booking rows can be created and the capacity can be oversold. The conditional `updateMany` checks `booked <= capacity - seats` as part of the database update; concurrent updates serialize on the event row, so after one succeeds the other no longer matches, gets count zero, and its transaction fails without creating a booking.
