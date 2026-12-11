def test_register_and_login_flow(client):
    reg_res = client.post(
        "/api/auth/register",
        json={
            "email": "attendee@example.com",
            "full_name": "Alex Rivera",
            "password": "StrongPassword123",
            "role": "user",
        },
    )
    assert reg_res.status_code == 201
    assert reg_res.json()["email"] == "attendee@example.com"

    dup_res = client.post(
        "/api/auth/register",
        json={
            "email": "attendee@example.com",
            "full_name": "Alex Rivera",
            "password": "StrongPassword123",
            "role": "user",
        },
    )
    assert dup_res.status_code == 409

    login_res = client.post(
        "/api/auth/login",
        json={"email": "attendee@example.com", "password": "StrongPassword123"},
    )
    assert login_res.status_code == 200
    assert "access_token" in login_res.json()


def test_protected_route_requires_jwt(client):
    res = client.get("/api/events")
    assert res.status_code == 401
