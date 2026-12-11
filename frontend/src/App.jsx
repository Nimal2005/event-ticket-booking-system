import { useCallback, useEffect, useState } from "react";
import { bookingsApi, eventsApi } from "./api";
import AdminEventModal from "./components/AdminEventModal";
import AuthForm from "./components/AuthForm";
import BookingPassModal from "./components/BookingPassModal";
import EventCard from "./components/EventCard";
import EventFilters from "./components/EventFilters";
import MyBookings from "./components/MyBookings";
import SeatMapModal from "./components/SeatMapModal";
import SpotlightHero from "./components/SpotlightHero";
import { formatDisplayDateTime, pickerPartsToIso } from "./dateUtils";

const INITIAL_FILTERS = {
  name: "",
  venue: "",
  category: "",
  min_price: "",
  max_price: "",
  start_parts: { date: "", hour: "12", minute: "00", meridiem: "AM" },
  end_parts: { date: "", hour: "11", minute: "45", meridiem: "PM" },
};

export default function App() {
  const [session, setSession] = useState(() => {
    const raw = localStorage.getItem("ticketpulse_session");
    return raw ? JSON.parse(raw) : null;
  });
  const [tab, setTab] = useState("events");
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [banner, setBanner] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [activePass, setActivePass] = useState(null);
  const [seatMapEvent, setSeatMapEvent] = useState(null);
  const [seatMapHistory, setSeatMapHistory] = useState(() => {
    const raw = localStorage.getItem("ticketpulse_seat_history");
    return raw ? JSON.parse(raw) : {};
  });

  const token = session?.access_token;
  const user = session?.user;
  const isAdmin = user?.role === "admin";

  const showBanner = useCallback((type, message) => {
    setBanner({ type, message });
  }, []);

  const loadEvents = useCallback(async () => {
    if (!token) return;
    const data = await eventsApi.listUpcoming(token);
    setEvents(data);
  }, [token]);

  const loadBookings = useCallback(async () => {
    if (!token) return;
    const data = await bookingsApi.myBookings(token);
    setBookings(data);
  }, [token]);

  useEffect(() => {
    if (!token) return;
    loadEvents().catch((e) => showBanner("error", e.message));
    loadBookings().catch((e) => showBanner("error", e.message));
  }, [token, loadEvents, loadBookings, showBanner]);

  function handleAuthenticated(loginData) {
    localStorage.setItem("ticketpulse_session", JSON.stringify(loginData));
    setSession(loginData);
    setBanner(null);
  }

  function handleLogout() {
    localStorage.removeItem("ticketpulse_session");
    setSession(null);
    setEvents([]);
    setBookings([]);
  }

  async function handleSearch(customFilters = filters) {
    try {
      const payload = {
        name: customFilters.name,
        venue: customFilters.venue,
        category: customFilters.category,
        min_price: customFilters.min_price,
        max_price: customFilters.max_price,
        start_date: customFilters.start_parts?.date
          ? pickerPartsToIso(customFilters.start_parts)
          : "",
        end_date: customFilters.end_parts?.date
          ? pickerPartsToIso(customFilters.end_parts)
          : "",
      };
      const results = await eventsApi.search(token, payload);
      setEvents(results);
    } catch (err) {
      showBanner("error", err.message);
    }
  }

  async function handleResetFilters() {
    setFilters(INITIAL_FILTERS);
    try {
      await loadEvents();
    } catch (err) {
      showBanner("error", err.message);
    }
  }

  async function handleBookTickets(eventId, tickets, chosenSeats = []) {
    try {
      const createdBooking = await bookingsApi.bookTickets(token, eventId, tickets);
      if (chosenSeats.length) {
        const updatedHistory = {
          ...seatMapHistory,
          [createdBooking.id]: chosenSeats,
        };
        setSeatMapHistory(updatedHistory);
        localStorage.setItem("ticketpulse_seat_history", JSON.stringify(updatedHistory));
      }
      showBanner(
        "success",
        `Booked ${tickets} ticket(s) — total ₹${Number(createdBooking.total_price).toFixed(2)}.`
      );
      setActivePass({ ...createdBooking, selectedSeats: chosenSeats });
      await Promise.all([loadEvents(), loadBookings()]);
    } catch (err) {
      showBanner("error", err.message);
    }
  }

  async function handleCancelBooking(bookingId) {
    try {
      await bookingsApi.cancelBooking(token, bookingId);
      showBanner("success", "Booking cancelled and seats restored.");
      await Promise.all([loadEvents(), loadBookings()]);
    } catch (err) {
      showBanner("error", err.message);
    }
  }

  async function handleSaveEvent(payload) {
    try {
      if (editingEvent) {
        await eventsApi.update(token, editingEvent.id, payload);
        showBanner("success", "Event updated.");
      } else {
        await eventsApi.create(token, payload);
        showBanner("success", "Event created.");
      }
      await loadEvents();
    } catch (err) {
      showBanner("error", err.message);
      throw err;
    }
  }

  async function handleDeleteEvent(eventId) {
    try {
      await eventsApi.remove(token, eventId);
      showBanner("success", "Event deleted.");
      await loadEvents();
    } catch (err) {
      showBanner("error", err.message);
    }
  }

  async function handleAddSeats(eventId, seats) {
    try {
      await eventsApi.addSeats(token, eventId, seats);
      showBanner("success", `Added ${seats} seats.`);
      await loadEvents();
    } catch (err) {
      showBanner("error", err.message);
    }
  }

  const totalOpenSeats = events.reduce((acc, ev) => acc + (ev.seats_available || 0), 0);
  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const potentialBoxOffice = events.reduce(
    (acc, ev) => acc + Number(ev.ticket_price || 0) * Number(ev.seats_available || 0),
    0
  );
  const uniqueVenues = Array.from(new Set(events.map((ev) => ev.venue).filter(Boolean)));
  const featuredEvent = events.find(
    (ev) => new Date(ev.event_datetime) > new Date() && ev.seats_available > 0
  );

  const ambientBackdrop = (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-rose-600/15 blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-amber-500/12 blur-3xl animate-float-delayed" />
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-rose-500/10 blur-3xl animate-float-slow" />
    </div>
  );

  if (!session) {
    return (
      <div className="relative min-h-screen w-full flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-10">
        {ambientBackdrop}
        <div className="relative z-10 w-full flex flex-col lg:flex-row items-center justify-center gap-12 my-auto max-w-6xl mx-auto">
          <div className="max-w-lg text-center lg:text-left space-y-4">
            <span className="animate-float-badge inline-block text-xs uppercase tracking-widest text-rose-400 font-bold px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30">
              Live Shows, Seat Maps & Digital M-Tickets
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              TicketPulse
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Reserve concerts, conferences, sports finals, and theatre passes with real-time seat lock, interactive auditorium maps, and instant QR entry passes.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2 text-xs text-slate-400">
              <span className="px-3 py-1.5 rounded-xl bg-[#12141D] border border-slate-800">
                Interactive Seat Map
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#12141D] border border-slate-800">
                (dd/mm/yyyy) (hh:mm) (AM/PM)
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#12141D] border border-slate-800">
                Instant E-Pass & CSV Export
              </span>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-md">
            <AuthForm onAuthenticated={handleAuthenticated} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col">
      {ambientBackdrop}

      <header className="sticky top-0 z-30 w-full bg-[#090A0F]/85 backdrop-blur-xl border-b border-slate-800/90 px-4 sm:px-8 lg:px-12 py-4">
        <div className="w-full flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                TicketPulse
              </h1>
              <span className="animate-float-badge text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/35 font-semibold">
                {user.role}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Signed in as <span className="text-slate-200 font-medium">{user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab("events")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                tab === "events"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/25"
                  : "bg-[#12141D] text-slate-300 border border-slate-800 hover:border-slate-700"
              }`}
            >
              Events ({events.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("bookings")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                tab === "bookings"
                  ? "bg-rose-600 text-white shadow-md shadow-rose-600/25"
                  : "bg-[#12141D] text-slate-300 border border-slate-800 hover:border-slate-700"
              }`}
            >
              My Bookings ({bookings.length})
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setEditingEvent(null);
                  setModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition"
              >
                + New Event
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-[#12141D] hover:bg-slate-800 border border-slate-800 text-sm text-slate-300 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {events.length > 0 && (
        <div className="relative z-10 marquee-wrapper w-full overflow-hidden bg-gradient-to-r from-rose-950/50 via-[#12141D] to-amber-950/40 border-b border-slate-800/80 py-2">
          <div className="flex whitespace-nowrap animate-marquee w-max gap-8 px-4 text-xs">
            {[...events, ...events].map((ev, idx) => (
              <span key={`${ev.id}-${idx}`} className="inline-flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span className="font-bold text-white">{ev.name}</span>
                <span className="text-amber-300">({ev.venue})</span>
                <span className="font-mono text-slate-400">
                  {formatDisplayDateTime(ev.event_datetime)}
                </span>
                <span className="text-emerald-400 font-semibold">
                  ₹{Number(ev.ticket_price).toFixed(0)}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 flex-1 w-full px-4 sm:px-8 lg:px-12 py-6">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-[#12141D]/90 border border-slate-800/90 rounded-2xl px-5 py-4 hover:border-rose-500/35 transition">
            <p className="text-xs text-slate-400">Listed Upcoming Shows</p>
            <p className="text-2xl font-extrabold text-white mt-0.5">{events.length}</p>
          </div>
          <div className="bg-[#12141D]/90 border border-slate-800/90 rounded-2xl px-5 py-4 hover:border-amber-500/35 transition">
            <p className="text-xs text-slate-400">Total Open Seats</p>
            <p className="text-2xl font-extrabold text-amber-400 mt-0.5">{totalOpenSeats}</p>
          </div>
          <div className="bg-[#12141D]/90 border border-slate-800/90 rounded-2xl px-5 py-4 hover:border-emerald-500/35 transition">
            <p className="text-xs text-slate-400">Active Cities & Venues</p>
            <p className="text-2xl font-extrabold text-sky-400 mt-0.5">{uniqueVenues.length}</p>
          </div>
          <div className="bg-[#12141D]/90 border border-slate-800/90 rounded-2xl px-5 py-4 hover:border-emerald-500/35 transition">
            <p className="text-xs text-slate-400">
              {isAdmin ? "Remaining Inventory Value" : "Active Confirmed Passes"}
            </p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-0.5">
              {isAdmin ? `₹${potentialBoxOffice.toFixed(0)}` : confirmedCount}
            </p>
          </div>
        </section>

        {banner && (
          <div
            className={`mt-4 p-3.5 rounded-xl border text-sm flex justify-between items-center ${
              banner.type === "success"
                ? "bg-emerald-950/75 border-emerald-700/80 text-emerald-200"
                : "bg-rose-950/75 border-rose-700/80 text-rose-200"
            }`}
          >
            <span>{banner.message}</span>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="text-xs underline ml-4"
            >
              Dismiss
            </button>
          </div>
        )}

        <main className="mt-6">
          {tab === "events" ? (
            <>
              <SpotlightHero
                event={featuredEvent}
                onQuickBook={(id, qty) => handleBookTickets(id, qty, [])}
                onOpenSeatMap={(ev) => setSeatMapEvent(ev)}
              />

              <EventFilters
                filters={filters}
                setFilters={setFilters}
                venues={uniqueVenues}
                onSearch={handleSearch}
                onReset={handleResetFilters}
              />

              {events.length === 0 ? (
                <div className="bg-[#12141D]/90 border border-slate-800/90 rounded-2xl p-10 text-center text-slate-400">
                  No matching events found.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {events.map((ev) => (
                    <EventCard
                      key={ev.id}
                      event={ev}
                      isAdmin={isAdmin}
                      onBook={handleBookTickets}
                      onOpenSeatMap={(selected) => setSeatMapEvent(selected)}
                      onEdit={(selected) => {
                        setEditingEvent(selected);
                        setModalOpen(true);
                      }}
                      onDelete={handleDeleteEvent}
                      onAddSeats={handleAddSeats}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <MyBookings
              bookings={bookings}
              seatMapHistory={seatMapHistory}
              onCancel={handleCancelBooking}
              onInspectPass={(b) => setActivePass(b)}
            />
          )}
        </main>
      </div>

      <footer className="relative z-10 w-full border-t border-slate-800/80 px-4 sm:px-8 lg:px-12 py-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
        <span>TicketPulse — Full-Stack Event Ticket Booking Platform</span>
        <span>All showtimes displayed in (dd/mm/yyyy) (hh:mm) (AM/PM)</span>
      </footer>

      <AdminEventModal
        isOpen={modalOpen}
        initialEvent={editingEvent}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveEvent}
      />

      <SeatMapModal
        event={seatMapEvent}
        onClose={() => setSeatMapEvent(null)}
        onConfirmSeats={handleBookTickets}
      />

      <BookingPassModal booking={activePass} onClose={() => setActivePass(null)} />
    </div>
  );
}
