import { formatDisplayDateTime } from "../dateUtils";

export default function BookingPassModal({ booking, onClose }) {
  if (!booking) return null;

  const seatLabels = booking.selectedSeats?.length
    ? booking.selectedSeats.join(", ")
    : `General Admission (${booking.tickets} ticket${booking.tickets > 1 ? "s" : ""})`;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#12141D] border border-rose-500/40 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between border-b border-dashed border-slate-700 pb-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-rose-400 font-bold">
              Digital M-Ticket Pass
            </span>
            <h2 className="text-xl font-bold text-white mt-0.5">
              {booking.event?.name || `Event #${booking.event_id}`}
            </h2>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30">
            PASS #{booking.id}
          </span>
        </div>

        <div className="py-4 space-y-2.5 text-sm border-b border-dashed border-slate-700">
          <div className="flex justify-between">
            <span className="text-slate-400">Venue</span>
            <span className="text-slate-100 font-medium">
              {booking.event?.venue || "Scheduled Venue"}
            </span>
          </div>
          {booking.event?.event_datetime && (
            <div className="flex justify-between">
              <span className="text-slate-400">Showtime</span>
              <span className="text-amber-300 font-mono text-xs">
                {formatDisplayDateTime(booking.event.event_datetime)}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-400">Seats</span>
            <span className="text-slate-100 font-mono font-semibold text-xs">
              {seatLabels}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Status</span>
            <span className="text-emerald-400 font-semibold uppercase text-xs">
              {booking.status}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Total Locked Price</span>
            <span className="text-amber-400 font-bold text-base">
              ₹{Number(booking.total_price).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Booked At</span>
            <span className="text-slate-400 font-mono">
              {formatDisplayDateTime(booking.booked_at)}
            </span>
          </div>
        </div>

        <div className="my-4 p-3 rounded-xl bg-[#090A0F] border border-slate-800 flex items-center justify-between">
          <div className="text-xs">
            <p className="text-slate-400">Entry Verification Code</p>
            <p className="font-mono text-amber-300 font-bold mt-0.5">
              TP-{booking.event_id}-{booking.id}-{booking.tickets}T
            </p>
          </div>
          <svg
            width="54"
            height="54"
            viewBox="0 0 24 24"
            className="text-white shrink-0"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 3h6v6H3V3zm2 2v2h2V5H5zm10-2h6v6h-6V3zm2 2v2h2V5h-2zM3 15h6v6H3v-6zm2 2v2h2v-2H5zm11-2h2v2h-2v-2zm2 2h3v4h-5v-2h2v-2zm-5 2h2v2h-2v-2zm0-4h2v2h-2v-2zm5-2h3v2h-3v-2z" />
          </svg>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200"
          >
            Print Pass
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
