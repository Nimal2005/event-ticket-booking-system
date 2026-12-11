import { useState } from "react";
import { formatDisplayDateTime } from "../dateUtils";

export default function MyBookings({ bookings, seatMapHistory, onCancel, onInspectPass }) {
  const [filter, setFilter] = useState("all");

  const filteredBookings = bookings.filter((b) =>
    filter === "all" ? true : b.status === filter
  );

  function exportCsv() {
    const header = ["Booking ID", "Event Name", "Tickets", "Total Price", "Status", "Booked At"];
    const rows = filteredBookings.map((b) => [
      b.id,
      `"${(b.event?.name || `Event #${b.event_id}`).replace(/"/g, '""')}"`,
      b.tickets,
      Number(b.total_price).toFixed(2),
      b.status,
      `"${formatDisplayDateTime(b.booked_at)}"`,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "my-bookings.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#12141D]/90 border border-slate-800/90 rounded-2xl p-4">
        <div className="flex gap-2">
          {["all", "confirmed", "cancelled"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                filter === st
                  ? "bg-rose-600 text-white"
                  : "bg-[#090A0F] text-slate-400 border border-slate-800 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {bookings.length > 0 && (
          <button
            type="button"
            onClick={exportCsv}
            className="px-3.5 py-1.5 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-xs font-medium text-amber-300 transition"
          >
            Export CSV
          </button>
        )}
      </div>

      {!filteredBookings.length ? (
        <div className="bg-[#12141D]/90 border border-slate-800/90 rounded-2xl p-8 text-center text-slate-400">
          No bookings match this view.
        </div>
      ) : (
        filteredBookings.map((b) => {
          const eventStarted =
            b.event?.event_datetime && new Date(b.event.event_datetime) <= new Date();
          const canCancel = b.status === "confirmed" && !eventStarted;
          const seats = seatMapHistory[b.id] || [];

          return (
            <div
              key={b.id}
              className="bg-[#12141D]/90 border border-slate-800/90 hover:border-rose-500/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-bold text-white text-base">
                    {b.event?.name || `Event #${b.event_id}`}
                  </span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                      b.status === "confirmed"
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/35"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {b.status}
                  </span>
                  {seats.length > 0 && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25">
                      Seats: {seats.join(", ")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  Tickets: <span className="text-slate-200 font-medium">{b.tickets}</span> •
                  Total Paid:{" "}
                  <span className="text-amber-400 font-bold">
                    ₹{Number(b.total_price).toFixed(2)}
                  </span>{" "}
                  • Booked:{" "}
                  <span className="font-mono">{formatDisplayDateTime(b.booked_at)}</span>
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => onInspectPass({ ...b, selectedSeats: seats })}
                  className="px-3.5 py-2 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
                >
                  View Pass
                </button>
                {canCancel && (
                  <button
                    type="button"
                    onClick={() => onCancel(b.id)}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
