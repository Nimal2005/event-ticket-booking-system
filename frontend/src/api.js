const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, { method = "GET", token = null, body = null } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  if (res.status === 204) {
    return null;
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = Array.isArray(data.detail)
      ? data.detail.map((item) => item.msg || JSON.stringify(item)).join(", ")
      : data.detail || "Request failed.";
    throw new Error(message);
  }
  return data;
}

export const authApi = {
  register: (payload) => request("/api/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/api/auth/login", { method: "POST", body: payload }),
};

export const eventsApi = {
  listUpcoming: (token) => request("/api/events", { token }),
  search: (token, params) => {
    const query = new URLSearchParams();
    Object.entries(params || {}).forEach(([k, v]) => {
      if (v !== "" && v !== null && v !== undefined) {
        query.append(k, v);
      }
    });
    const qs = query.toString();
    return request(`/api/events/search${qs ? `?${qs}` : ""}`, { token });
  },
  create: (token, payload) =>
    request("/api/events", { method: "POST", token, body: payload }),
  update: (token, eventId, payload) =>
    request(`/api/events/${eventId}`, { method: "PUT", token, body: payload }),
  remove: (token, eventId) =>
    request(`/api/events/${eventId}`, { method: "DELETE", token }),
  addSeats: (token, eventId, seats) =>
    request(`/api/events/${eventId}/add-seats`, { method: "POST", token, body: { seats } }),
};

export const bookingsApi = {
  bookTickets: (token, eventId, tickets) =>
    request(`/api/events/${eventId}/book`, {
      method: "POST",
      token,
      body: { tickets },
    }),
  myBookings: (token) => request("/api/bookings/me", { token }),
  cancelBooking: (token, bookingId) =>
    request(`/api/bookings/${bookingId}/cancel`, { method: "POST", token }),
};
