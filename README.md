# TicketPulse — Universal Category-Dynamic Event Ticket Booking System

A full-stack **Event Ticket Booking System** engineered with **FastAPI + SQLAlchemy (SQLite)** on the backend and a category-adaptive **React + Vite + Tailwind CSS** storefront on the frontend, built using **Test-Driven Development (TDD)** and clean SOLID service boundaries.

---

## System Architecture & Booking Lifecycle Flowcharts

### 1. Full-Stack Layered Architecture
```mermaid
flowchart LR
    subgraph Client["Frontend (React + Vite + Tailwind CSS)"]
        UI["Category-Adaptive Storefront & Spotlight Hero"]
        STAGE["CategoryAmbientStage & Parallax Layers"]
        SEAT["Interactive Seat Map (A1–D8)"]
        PASS["Digital M-Ticket QR Pass & CSV Export"]
    end

    subgraph API["FastAPI REST Layer (JWT Auth & RBAC)"]
        AUTH_R["/api/auth/*"]
        EVT_R["/api/events/*"]
        BOOK_R["/api/events/:id/book & /api/bookings/*"]
    end

    subgraph Services["SOLID Domain Services"]
        AUTH_S["auth.py (bcrypt + HS256 JWT)"]
        EVT_S["event_service.py (Unique Code & Search)"]
        BOOK_S["booking_service.py (Seat Lock & Price Snapshot)"]
    end

    DB[("SQLite Database\n(Users, Events, Bookings)")]

    UI & STAGE & SEAT & PASS -->|Bearer JWT JSON| AUTH_R & EVT_R & BOOK_R
    AUTH_R --> AUTH_S
    EVT_R --> EVT_S
    BOOK_R --> BOOK_S
    AUTH_S & EVT_S & BOOK_S <-->|SQLAlchemy ORM| DB
```

### 2. Ticket Booking & Cancellation Lifecycle
```mermaid
flowchart TD
    A["Attendee Selects Event & Seats (A1–D8 or Qty)"] --> B{"Event Upcoming &\nTickets <= Seats Available?"}
    B -- "No (Started / Sold Out / Invalid Qty)" --> C["400 Bad Request\nBooking Rejected"]
    B -- "Yes" --> D["Lock Total Price Snapshot\n(total_price = ticket_price × tickets)"]
    D --> E["Decrement Event seats_available\n& Persist Confirmed Booking"]
    E --> F["Issue Printable Digital M-Ticket Pass\nwith QR Verification Code"]
    F --> G{"Attendee Requests Cancel?"}
    G -- "No" --> H["Attend Event / Export CSV"]
    G -- "Yes" --> I{"Owner Matches &\nBefore Event Start &\nNot Already Cancelled?"}
    I -- "No" --> J["403 Forbidden / 400 Bad Request"]
    I -- "Yes" --> K["Mark Status = cancelled\n& Restore seats_available"]
```

---

## Category-Based Dynamic Design
- **Movies & Cinema:** Warm cinema lighting, draped red/amber curtain sheen, floating reel/clapperboard/VIP pass motifs, and red-and-gold accents scoped specifically to movie/cinema events.
- **Concerts & Music:** Stage beams, live equalizer bars, and purple/sky-blue accents.
- **Sports & Arena:** Stadium floodlight styling, sport/matchday iconography, and emerald/gold accents.
- **Theatre & Drama:** Warm spotlighting, stage curtain sheen, and burgundy/gold accents.
- **Comedy & Live Shows & Festivals:** Category-tuned accents and lightweight floating elements with a clean universal fallback for all other categories.

---

## Test Suite Output
```text
============================= test session starts ==============================
collected 11 items

tests/test_auth.py::test_register_and_login_flow PASSED                  [  9%]
tests/test_auth.py::test_protected_route_requires_jwt PASSED             [ 18%]
tests/test_events.py::test_admin_can_create_and_prevent_duplicate_event_code PASSED [ 27%]
tests/test_events.py::test_non_admin_cannot_create_event PASSED          [ 36%]
tests/test_events.py::test_list_upcoming_excludes_past_events PASSED     [ 45%]
tests/test_events.py::test_search_and_add_seats PASSED                   [ 54%]
tests/test_events.py::test_admin_update_and_delete_event PASSED          [ 63%]
tests/test_bookings.py::test_booking_validation_and_cancellation_lifecycle PASSED [ 72%]
tests/test_bookings.py::test_cannot_book_past_event PASSED               [ 81%]
tests/test_bookings.py::test_cannot_cancel_after_event_starts PASSED     [ 90%]
tests/test_bookings.py::test_price_snapshot_preserved_after_event_price_change PASSED [100%]

============================== 11 passed in 1.42s ==============================
```

---

## My AI Usage
- **AI Tools Used:** Gemini
- **How AI Was Used:** Structured category-aware UI themes, parallax ambient layers, service-layer architecture, and documentation while keeping existing booking, authentication, seat-map, and test workflows intact.
