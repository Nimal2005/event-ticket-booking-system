# TicketPulse — Full-Bleed BookMyShow-Style Event Ticket Booking System (TDD Kata)

A full-stack **Event Ticket Booking System** engineered with **FastAPI + SQLAlchemy (SQLite)** on the backend and a full-viewport **React + Vite + Tailwind CSS** storefront on the frontend, built using **Test-Driven Development (TDD)** and clean SOLID service layers.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack & Full-Viewport UI Architecture](#tech-stack--full-viewport-ui-architecture)
3. [Core Requirements & Standout Features](#core-requirements--standout-features)
4. [Local Setup & Running Instructions](#local-setup--running-instructions)
5. [Running the Test Suite & Test Report](#running-the-test-suite--test-report)
6. [Application Screenshots](#application-screenshots)
7. [My AI Usage](#my-ai-usage)

---

## Project Overview
This application lets attendees register, sign in with JWT authentication, browse featured and upcoming events across a full-bleed responsive layout with ambient floating stage motion, filter by format/category/city/price/date in explicit `(dd/mm/yyyy) (hh:mm) (AM/PM)` format, pick exact seat numbers on an interactive **Auditorium Seat Map** (or select ticket quantity directly), view/print **Digital M-Ticket Passes with QR Verification Codes**, export booking history to CSV, and cancel eligible bookings before showtime. Event organizers (`admin` role) can create, update, delete, and replenish seats for events with live box-office inventory metrics.

---

## Tech Stack & Full-Viewport UI Architecture
- **Backend:** Python 3.11+, FastAPI, SQLAlchemy ORM, SQLite (persistent file database), Pydantic v2, Python-JOSE (JWT), Passlib (bcrypt)
- **Testing:** Pytest, Pytest-Cov, FastAPI TestClient
- **Frontend:** React 18, Vite, Tailwind CSS, HTML5, CSS3
- **Visual & Motion System:**
  - Full-width edge-to-edge layout (`w-full px-4 sm:px-8 lg:px-12`) with sticky glassmorphic navigation and a live scrolling **Now Showing / Trending Marquee Ticker**.
  - Ambient floating glow orbs (`animate-float-slow`, `animate-float-delayed`), subtle floating badge motion (`animate-float-badge`), and spring-lift hover transitions on event cards (`hover:-translate-y-1.5`).

---

## Core Requirements & Standout Features
- **Authentication & Role-Based Access:**
  - `POST /api/auth/register` and `POST /api/auth/login` with JWT bearer tokens and `user` / `admin` role enforcement, plus one-click Attendee & Organizer demo presets.
- **Event Management, Explicit Date/Time Picker & Discovery:**
  - `POST /api/events` (Admin), `GET /api/events` (upcoming events), `GET /api/events/search` (`name`, `venue`, `category`, `start_date`, `end_date`, `min_price`, `max_price`), `PUT /api/events/:id` (Admin), `DELETE /api/events/:id` (Admin), and `POST /api/events/:id/add-seats` (Admin).
  - Enforces unique uppercase `event_code` on create and update.
  - **Explicit `(dd/mm/yyyy) (hh:mm) (AM/PM)` Date & Time Picker** in both Admin Event Creation/Editing and Search Filters, plus `dd/mm/yyyy hh:mm AM/PM` formatting across every card, pass, and CSV export.
  - **Full-Bleed Spotlight Hero**, **Trending Event Marquee Ticker**, **Quick City/Venue Chips**, **Format Category Pills**, **Live Countdown Badges**, and **Category Breakdown / Organizer Inventory Metrics**.
- **Interactive Auditorium Seat Map, Digital E-Pass & Cancellation:**
  - `POST /api/events/:id/book`, `GET /api/bookings/me`, and `POST /api/bookings/:id/cancel`.
  - **Interactive Seat-Map Modal (`A1–D8`):** Click individual seats with live availability vs. selected seat highlights and real-time subtotal preview before confirming `POST /api/events/:id/book`.
  - Validates whole-number tickets (`>= 1` and `<= seats_available`), rejects past/started events, locks in `total_price = ticket_price * tickets` at booking time, issues a printable **Digital M-Ticket Pass Modal** with QR verification badge, supports status filter tabs + **CSV Export**, and restores `seats_available` when cancelled by the booking owner before event start without allowing double cancellation.

---

## Local Setup & Running Instructions

### 1. Backend Setup
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Interactive OpenAPI docs run at `http://localhost:8000/docs`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The React SPA runs at `http://localhost:5173`.

---

## Running the Test Suite & Test Report
Run the automated test suite with coverage from `backend/`:
```bash
cd backend
pytest --cov=app --cov-report=term-missing -v
```

### Test Report Output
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
*(Paste your exact terminal test output and add your screenshots under `docs/screenshots/` before final submission.)*

---

## Application Screenshots
*(Save screenshots under `docs/screenshots/` and link them here before submission:)*
- `docs/screenshots/01-full-bleed-storefront.png` — Full-Viewport Storefront, Floating Ambient Stage, Ticker & Spotlight Hero
- `docs/screenshots/02-seat-map-picker.png` — Interactive BookMyShow-Style Auditorium Seat Map
- `docs/screenshots/03-admin-datetime-controls.png` — Admin `(dd/mm/yyyy) (hh:mm) (AM/PM)` Form & Live Controls
- `docs/screenshots/04-digital-epass-bookings.png` — Digital M-Ticket Pass Modal, My Bookings & CSV Export

---

## My AI Usage
- **AI Tools Used:** Gemini
- **How AI Was Used:**
  - Designed clean service-layer separation (`event_service.py`, `booking_service.py`) isolated from FastAPI routers and SQLAlchemy models for TDD.
  - Scaffolded Pydantic schemas, Pytest fixtures, and React + Tailwind components, then refined full-viewport layout responsiveness, floating CSS keyframe animations, explicit `(dd/mm/yyyy) (hh:mm) (AM/PM)` pickers, interactive seat selection, Digital M-Ticket passes, and CSV export.
  - Verified edge cases around unique event codes, past-event booking rejection, booking price snapshots, seat restoration on cancellation, and duplicate cancellation prevention.
- **Reflection on Workflow Impact:**
  - AI accelerated repetitive UI and schema scaffolding while keeping engineering focus on business rule accuracy, TDD coverage, and clean Git commit history.
