from datetime import datetime, timedelta, timezone


def _auth_headers(client, email: str, role: str = "user"):
    client.post(
        "/api/auth/register",
        json={
            "email": email,
            "full_name": "Test Account",
            "password": "Password123",
            "role": role,
        },
    )
    login = client.post(
        "/api/auth/login", json={"email": email, "password": "Password123"}
    )
    token = login.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_admin_can_create_and_prevent_duplicate_event_code(client):
    admin_headers = _auth_headers(client, "admin@events.io", role="admin")
    future_dt = (datetime.now(timezone.utc) + timedelta(days=3)).isoformat()

    payload = {
        "event_code": "TECH-2026",
        "name": "Cloud & AI Expo",
        "venue": "Bengaluru Convention Hall",
        "category": "conference",
        "event_datetime": future_dt,
        "ticket_price": 1200.0,
        "seats_available": 100,
    }

    r1 = client.post("/api/events", json=payload, headers=admin_headers)
    assert r1.status_code == 201

    r2 = client.post("/api/events", json=payload, headers=admin_headers)
    assert r2.status_code == 409


def test_non_admin_cannot_create_event(client):
    user_headers = _auth_headers(client, "member@events.io", role="user")
    future_dt = (datetime.now(timezone.utc) + timedelta(days=3)).isoformat()

    res = client.post(
        "/api/events",
        json={
            "event_code": "NOPE-1",
            "name": "Unauthorized Event",
            "venue": "Hall A",
            "category": "concert",
            "event_datetime": future_dt,
            "ticket_price": 300.0,
            "seats_available": 20,
        },
        headers=user_headers,
    )
    assert res.status_code == 403


def test_list_upcoming_excludes_past_events(client):
    admin_headers = _auth_headers(client, "admin_upcoming@events.io", role="admin")
    past_dt = (datetime.now(timezone.utc) - timedelta(days=1)).isoformat()
    future_dt = (datetime.now(timezone.utc) + timedelta(days=5)).isoformat()

    client.post(
        "/api/events",
        json={
            "event_code": "PAST-01",
            "name": "Yesterday Gala",
            "venue": "Hall B",
            "category": "theatre",
            "event_datetime": past_dt,
            "ticket_price": 400.0,
            "seats_available": 30,
        },
        headers=admin_headers,
    )
    client.post(
        "/api/events",
        json={
            "event_code": "FUT-01",
            "name": "Tomorrow Symphony",
            "venue": "Music Academy",
            "category": "concert",
            "event_datetime": future_dt,
            "ticket_price": 900.0,
            "seats_available": 80,
        },
        headers=admin_headers,
    )

    upcoming = client.get("/api/events", headers=admin_headers).json()
    assert len(upcoming) == 1
    assert upcoming[0]["event_code"] == "FUT-01"


def test_search_and_add_seats(client):
    admin_headers = _auth_headers(client, "admin2@events.io", role="admin")
    dt1 = (datetime.now(timezone.utc) + timedelta(days=2)).isoformat()
    dt2 = (datetime.now(timezone.utc) + timedelta(days=10)).isoformat()

    ev = client.post(
        "/api/events",
        json={
            "event_code": "MUS-01",
            "name": "Acoustic Night",
            "venue": "Coimbatore Arena",
            "category": "concert",
            "event_datetime": dt1,
            "ticket_price": 600.0,
            "seats_available": 15,
        },
        headers=admin_headers,
    ).json()

    client.post(
        "/api/events",
        json={
            "event_code": "SPT-09",
            "name": "City Cup Finals",
            "venue": "Chennai Stadium",
            "category": "sports",
            "event_datetime": dt2,
            "ticket_price": 1500.0,
            "seats_available": 50,
        },
        headers=admin_headers,
    )

    search_res = client.get(
        "/api/events/search?category=concert&max_price=800",
        headers=admin_headers,
    )
    assert search_res.status_code == 200
    assert len(search_res.json()) == 1
    assert search_res.json()[0]["event_code"] == "MUS-01"

    seat_res = client.post(
        f"/api/events/{ev['id']}/add-seats",
        json={"seats": 25},
        headers=admin_headers,
    )
    assert seat_res.status_code == 200
    assert seat_res.json()["seats_available"] == 40


def test_admin_update_and_delete_event(client):
    admin_headers = _auth_headers(client, "admin3@events.io", role="admin")
    dt = (datetime.now(timezone.utc) + timedelta(days=6)).isoformat()

    ev1 = client.post(
        "/api/events",
        json={
            "event_code": "UPD-01",
            "name": "Initial Name",
            "venue": "Venue 1",
            "category": "theatre",
            "event_datetime": dt,
            "ticket_price": 300.0,
            "seats_available": 20,
        },
        headers=admin_headers,
    ).json()

    ev2 = client.post(
        "/api/events",
        json={
            "event_code": "UPD-02",
            "name": "Second Event",
            "venue": "Venue 2",
            "category": "theatre",
            "event_datetime": dt,
            "ticket_price": 350.0,
            "seats_available": 25,
        },
        headers=admin_headers,
    ).json()

    conflict = client.put(
        f"/api/events/{ev2['id']}",
        json={"event_code": "UPD-01"},
        headers=admin_headers,
    )
    assert conflict.status_code == 409

    updated = client.put(
        f"/api/events/{ev1['id']}",
        json={"name": "Updated Play Name", "ticket_price": 450.0},
        headers=admin_headers,
    )
    assert updated.status_code == 200
    assert updated.json()["name"] == "Updated Play Name"

    deleted = client.delete(f"/api/events/{ev1['id']}", headers=admin_headers)
    assert deleted.status_code == 204
