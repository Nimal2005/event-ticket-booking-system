import { formatCountdown, formatDisplayDateTime } from "../dateUtils";

export default function SpotlightHero({ event, onQuickBook, onOpenSeatMap }) {
  if (!event) return null;

  const hasStarted = new Date(event.event_datetime) <= new Date();
  const isSoldOut = event.seats_available <= 0;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#181B28] via-[#141724] to-[#23101B] border border-rose-500/30 p-6 sm:p-8 mb-6 shadow-2xl">
      <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-rose-600/15 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute right-28 -bottom-16 w-48 h-48 rounded-full bg-amber-500/15 blur-3xl animate-float-delayed" />

      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="animate-float-badge text-[11px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-rose-600 text-white shadow-md shadow-rose-600/30">
              Spotlight Show
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {event.category}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              {formatCountdown(event.event_datetime)}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            {event.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            <span className="text-amber-300 font-semibold">{event.venue}</span> •{" "}
            <span className="font-mono text-xs sm:text-sm">
              {formatDisplayDateTime(event.event_datetime)}
            </span>
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            Tickets from{" "}
            <span className="text-amber-400 font-bold text-base">
              ₹{Number(event.ticket_price).toFixed(2)}
            </span>{" "}
            • <span className="text-white font-semibold">{event.seats_available}</span> seats
            available
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!hasStarted && !isSoldOut ? (
            <>
              <button
                type="button"
                onClick={() => onOpenSeatMap(event)}
                className="px-5 py-3 rounded-xl bg-[#090A0F]/90 hover:bg-slate-800 border border-amber-400/50 text-amber-300 text-sm font-semibold transition hover:-translate-y-0.5"
              >
                Pick Seats on Map
              </button>
              <button
                type="button"
                onClick={() => onQuickBook(event.id, 1)}
                className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold shadow-lg shadow-rose-600/25 transition hover:-translate-y-0.5"
              >
                Quick Book 1 — ₹{Number(event.ticket_price).toFixed(0)}
              </button>
            </>
          ) : (
            <span className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-semibold text-slate-400">
              {hasStarted ? "Show Started" : "Sold Out"}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
