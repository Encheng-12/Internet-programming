# Campus Events ERD

```mermaid
erDiagram
    ORGANIZER o|--o{ EVENT : organizes
    EVENT ||--o{ BOOKING : "has"

    ORGANIZER {
        int id PK
        varchar name
        varchar email UK
        datetime createdAt
    }

    EVENT {
        int id PK
        varchar title
        enum category
        datetime startsAt
        varchar location
        int capacity
        int booked
        varchar description
        datetime createdAt
        int organizerId FK
    }

    BOOKING {
        int id PK
        varchar name
        varchar email
        int seats
        datetime createdAt
        int eventId FK
    }
```

An organizer can organize many events; an event may have no organizer. One event
can have many bookings. Deleting an event cascades to its bookings, while deleting
an organizer clears `Event.organizerId`. The foreign keys and `Event.startsAt` are
indexed.
