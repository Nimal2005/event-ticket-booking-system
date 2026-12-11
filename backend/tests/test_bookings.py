from datetime import datetime, timedelta, timezone


def _login(client, email: str, role: str = "user"):
    client.post(
        "/api/auth/register",
        json={
            "email": email,
            "full_name": "Booking Tester",
            "password": "Password123",
            "role": role,
        },
    )
    token = client.post(
        "/api/auth/login", json={"email": email, "password": "Password123"}
    ).json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_booking_validation_and_cancellation_lifecycle(client):
    admin_hdr = _login(client, "admin@book.io", role="admin")
    user_hdr = _login(client, "user1@book.io", role="user")
    other_hdr = _login(client, "user2@book.io", role="user")

    future_dt = (datetime.now(timezone.utc) + timedelta(days=4)).isoformat()
    ev = client.post(
        "/api/events",
        json={
            "event_code": "CONF-77",
            "name": "Systems Engineering Summit",
            "venue": "Auditorium 1",
            "category": "conference",
            "event_datetime": future_dt,
            "ticket_price": 450.0,
            "seats_available": 5,
        },
        headers=admin_hdr,
    ).json()

    bad_zero = client.post(
        f"/api/events/{ev['id']}/book", json={"tickets": 0}, headers=user_hdr
    )
    assert bad_zero.status_code == 400

    bad_over = client.post(
        f"/api/events/{ev['id']}/book", json={"tickets": 6}, headers=user_hdr
    )
    assert bad_over.status_code == 400

    booking = client.post(
        f"/api/events/{ev['id']}/book", json={"tickets": 2}, headers=user_hdr
    )
    assert booking.status_code == 201
    booking_data = booking.json()
    assert booking_data["total_price"] == 900.0
    assert booking_data["status"] == "confirmed"

    my_bookings = client.get("/api/bookings/me", headers=user_hdr)
    assert my_bookings.status_code == 200
    assert len(my_bookings.json()) == 1

    forbidden_cancel = client.post(
        f"/api/bookings/{booking_data['id']}/cancel", headers=other_hdr
    )
    assert forbidden_cancel.status_code == 403

    cancel_ok = client.post(
        f"/api/bookings/{booking_data['id']}/cancel", headers=user_hdr
    )
    assert cancel_ok.status_code == 200
    assert cancel_ok.json()["status"] == "cancelled"

    events_after = client.get("/api/events", headers=user_hdr).json()
    assert events_after[0]["seats_available"] == 5

    cancel_again = client.post(
        f"/api/bookings/{booking_data['id']}/cancel", headers=user_hdr
    )
    assert cancel_again.status_code == 400


def test_cannot_book_past_event(client):
    admin_hdr = _login(client, "admin_past@book.io", role="admin")
    user_hdr = _login(client, "user_past@book.io", role="user")

    past_dt = (datetime.now(timezone.utc) - timedelta(hours=3)).isoformat()
    ev = client.post(
        "/api/events",
        json={
            "event_code": "OLD-01",
            "name": "Past Workshop",
            "venue": "Lab 2",
            "category": "conference",
            "event_datetime": past_dt,
            "ticket_price": 250.0,
            "seats_available": 10,
        },
        headers=admin_hdr,
    ).json()

    res = client.post(
        f"/api/events/{ev['id']}/book", json={"tickets": 1}, headers=user_hdr
    )
    assert res.status_code == 400


def test_cannot_cancel_after_event_starts(client):
    admin_hdr = _login(client, "admin_late@book.io", role="admin")
    user_hdr = _login(client, "user_late@book.io", role="user")

    soon_dt = (datetime.now(timezone.utc) + timedelta(hours=2)).isoformat()
    ev = client.post(
        "/api/events",
        json={
            "event_code": "LATE-01",
            "name": "Evening Show",
            "venue": "Main Theatre",
            "category": "theatre",
            "event_datetime": soon_dt,
            "ticket_price": 500.0,
            "seats_available": 10,
        },
        headers=admin_hdr,
    ).json()

    booking = client.post(
        f"/api/events/{ev['id']}/book", json={"tickets": 1}, headers=user_hdr
    ).json()

    past_dt = (datetime.now(timezone.utc) - timedelta(minutes=10)).isoformat()
    client.put(
        f"/api/events/{ev['id']}",
        json={"event_datetime": past_dt},
        headers=admin_hdr,
    )

    cancel_res = client.post(
        f"/api/bookings/{booking['id']}/cancel", headers=user_hdr
    )
    assert cancel_res.status_code == 400


def test_price_snapshot_preserved_after_event_price_change(client):
    admin_hdr = _login(client, "admin_snap@book.io", role="admin")
    user_hdr = _login(client, "user_snap@book.io", role="user")

    future_dt = (datetime.now(timezone.utc) + timedelta(days=5)).isoformat()
    ev = client.post(
        "/api/events",
        json={
            "event_code": "SNAP-01",
            "name": "Early Bird Gala",
            "venue": "Grand Hall",
            "category": "concert",
            "event_datetime": future_dt,
            "ticket_price": 300.0,
            "seats_available": 20,
        },
        headers=admin_hdr,
    ).json()

    booking = client.post(
        f"/api/events/{ev['id']}/book", json={"tickets": 2}, headers=user_hdr
    ).json()
    assert booking["total_price"] == 600.0

    client.put(
        f"/api/events/{ev['id']}",
        json={"ticket_price": 500.0},
        headers=admin_hdr,
    )

    my_bookings = client.get("/api/bookings/me", headers=user_hdr).json()
    assert my_bookings[0]["total_price"] == 600.0
