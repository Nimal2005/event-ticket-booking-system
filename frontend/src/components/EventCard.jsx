import { useState } from "react";
import { formatCountdown, formatDisplayDateTime } from "../dateUtils";

const CATEGORY_STYLES = {
  concert: "bg-rose-500/15 text-rose-300 border-rose-500/35",
  conference: "bg-sky-500/15 text-sky-300 border-sky-500/35",
  sports: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35",
  theatre: "bg-amber-500/15 text-amber-300 border-amber-500/35",
};

export default function EventCard({
  event,
  isAdmin,
  onBook,
  onOpenSeatMap,
  onEdit,
  onDelete,
  onAddSeats,
}) {
  const [ticketCount, setTicketCount] = useState(1);
  const [extraSeats, setExtraSeats] = useState(10);
  const [submitting, setSubmitting] = useState(false);

  const hasStarted = new Date(event.event_datetime) <= new Date();
  const isSoldOut = event.seats_available <= 0;
  const bookingDisabled = hasStarted || isSoldOut || submitting;

  const qty = Math.max(1, Number(ticketCount) || 1);
  const subtotal = (Number(event.ticket_price) * qty).toFixed(2);
  const badgeStyle =
    CATEGORY_STYLES[event.category?.toLowerCase()] ||
    "bg-amber-500/15 text-amber-300 border-amber-500/35";

  const statusText = hasStarted
    ? "Started"
    : isSoldOut
    ? "Sold Out"
    : event.seats_available <= 10
    ? "Filling Fast"
    : "Seats Open";

  const barWidth = Math.min(100, Math.max(8, Math.round((event.seats_available / 100) * 100)));

  async function handleBookClick() {
    setSubmitting(true);
    try {
      await onBook(event.id, qty, []);
      setTicketCount(1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <article className="group bg-[#12141D]/90 backdrop-blur-sm border border-slate-800/90 hover:border-rose-500/50 rounded-2xl p-5 flex flex-col justify-between shadow-xl hover:shadow-rose-950/20 hover:-translate-y-1.5 transition-all duration-300">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${badgeStyle}`}
          >
            {event.category}
          </span>
          <span className="text-[11px] font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
            {formatCountdown(event.event_datetime)}
          </span>
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-white group-hover:text-amber-200 transition leading-snug">
            {event.name}
          </h3>
          <span className="text-[11px] font-mono text-slate-400 bg-[#090A0F] px-2 py-0.5 rounded-md border border-slate-800 shrink-0">
            {event.event_code}
          </span>
        </div>

        <p className="text-sm text-slate-400 mt-1">{event.venue}</p>
        <p className="text-xs font-mono text-amber-300/95 mt-1.5">
          {formatDisplayDateTime(event.event_datetime)}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-slate-500">Ticket Rate</p>
            <p className="text-lg font-extrabold text-amber-400">
              ₹{Number(event.ticket_price).toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">{statusText}</p>
            <p className="text-base font-bold text-white">{event.seats_available} left</p>
          </div>
        </div>

        <div className="mt-2.5 h-1.5 w-full bg-[#090A0F] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              isSoldOut || hasStarted
                ? "bg-slate-700"
                : event.seats_available <= 10
                ? "bg-rose-500"
                : "bg-gradient-to-r from-rose-500 to-amber-400"
            }`}
            style={{ width: `${isSoldOut || hasStarted ? 0 : barWidth}%` }}
          />
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {hasStarted ? (
          <button
            type="button"
            disabled
            className="w-full py-2.5 text-center rounded-xl bg-slate-900 border border-slate-800 text-slate-500 text-xs font-semibold cursor-not-allowed"
          >
            Book (Event Started)
          </button>
        ) : isSoldOut ? (
          <button
            type="button"
            disabled
            className="w-full py-2.5 text-center rounded-xl bg-rose-950/60 border border-rose-800/50 text-rose-300 text-xs font-semibold cursor-not-allowed"
          >
            Book (Sold Out)
          </button>
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Qty (1–{event.seats_available})</span>
              <span className="text-slate-200 font-semibold">Subtotal: ₹{subtotal}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-xl bg-[#090A0F] border border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTicketCount((p) => Math.max(1, (Number(p) || 1) - 1))}
                  className="px-2.5 py-2 text-slate-300 hover:bg-slate-800 text-sm font-bold"
                  aria-label="Decrease tickets"
                >
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  max={event.seats_available}
                  value={ticketCount}
                  onChange={(e) => setTicketCount(e.target.value)}
                  className="w-11 py-2 bg-transparent text-sm text-center font-semibold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setTicketCount((p) =>
                      Math.min(event.seats_available, (Number(p) || 1) + 1)
                    )
                  }
                  className="px-2.5 py-2 text-slate-300 hover:bg-slate-800 text-sm font-bold"
                  aria-label="Increase tickets"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                disabled={bookingDisabled}
                onClick={handleBookClick}
                className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white disabled:opacity-40 text-sm font-semibold transition"
              >
                {submitting ? "Booking..." : "Book"}
              </button>
            </div>
            <button
              type="button"
              onClick={() => onOpenSeatMap(event)}
              className="w-full py-2 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-amber-500/35 text-amber-300 text-xs font-semibold transition"
            >
              Select Seats on Map
            </button>
          </div>
        )}

        {isAdmin && (
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onEdit(event)}
                className="flex-1 py-1.5 rounded-lg bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 transition"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(event.id)}
                className="flex-1 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-800/70 text-rose-200 text-xs font-medium transition"
              >
                Delete
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                value={extraSeats}
                onChange={(e) => setExtraSeats(e.target.value)}
                className="w-20 px-2 py-1.5 rounded-lg bg-[#090A0F] border border-slate-800 text-xs text-center"
              />
              <button
                type="button"
                onClick={() => onAddSeats(event.id, Number(extraSeats))}
                className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
              >
                + Add Seats
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
