import { useEffect, useState } from "react";
import { formatDisplayDateTime } from "../dateUtils";

const ROWS = ["A", "B", "C", "D"];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function SeatMapModal({ event, onClose, onConfirmSeats }) {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    setSelectedSeats([]);
  }, [event]);

  if (!event) return null;

  const maxSelectable = Math.min(event.seats_available, ROWS.length * COLS.length);

  function toggleSeat(label, isUnavailable) {
    if (isUnavailable) return;
    setSelectedSeats((prev) => {
      if (prev.includes(label)) {
        return prev.filter((s) => s !== label);
      }
      if (prev.length >= event.seats_available) {
        return prev;
      }
      return [...prev, label];
    });
  }

  async function handleConfirm() {
    if (!selectedSeats.length) return;
    setBooking(true);
    try {
      await onConfirmSeats(event.id, selectedSeats.length, selectedSeats);
      onClose();
    } finally {
      setBooking(false);
    }
  }

  const totalAmount = (selectedSeats.length * Number(event.ticket_price)).toFixed(2);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#12141D] border border-slate-800 rounded-2xl p-6 w-full max-w-xl shadow-2xl">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-rose-400 font-bold">
              Interactive Auditorium Map
            </span>
            <h2 className="text-xl font-bold text-white mt-0.5">{event.name}</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {event.venue} •{" "}
              <span className="font-mono text-amber-300">
                {formatDisplayDateTime(event.event_datetime)}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-[#090A0F] border border-slate-800 text-xs text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="my-5">
          <div className="w-4/5 mx-auto h-2 rounded-full bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-80" />
          <p className="text-center text-[10px] uppercase tracking-[0.25em] text-slate-500 mt-1.5">
            Stage / Screen This Way
          </p>
        </div>

        <div className="space-y-2.5 max-w-md mx-auto">
          {ROWS.map((row, rIdx) => (
            <div key={row} className="flex items-center justify-center gap-2">
              <span className="w-5 text-xs font-mono text-slate-500">{row}</span>
              <div className="grid grid-cols-8 gap-1.5 flex-1">
                {COLS.map((col, cIdx) => {
                  const flatIndex = rIdx * COLS.length + cIdx;
                  const label = `${row}${col}`;
                  const isUnavailable = flatIndex >= maxSelectable;
                  const isSelected = selectedSeats.includes(label);

                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={isUnavailable}
                      onClick={() => toggleSeat(label, isUnavailable)}
                      className={`py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition ${
                        isUnavailable
                          ? "bg-slate-900/60 border-slate-800/60 text-slate-600 cursor-not-allowed"
                          : isSelected
                          ? "bg-rose-600 border-rose-400 text-white shadow-md shadow-rose-600/30"
                          : "bg-[#090A0F] border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-5 text-xs text-slate-400 mt-5 pt-4 border-t border-slate-800/80">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#090A0F] border border-emerald-500/40 inline-block" />
            Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-rose-600 inline-block" />
            Selected
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-slate-900 border border-slate-800 inline-block" />
            Unavailable
          </span>
        </div>

        <div className="mt-5 bg-[#090A0F] border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs">
            <p className="text-slate-400">
              Selected Seats:{" "}
              <span className="text-white font-mono font-semibold">
                {selectedSeats.length ? selectedSeats.join(", ") : "None"}
              </span>
            </p>
            <p className="text-slate-400 mt-0.5">
              Total Payable:{" "}
              <span className="text-amber-400 font-bold text-sm">₹{totalAmount}</span>
            </p>
          </div>
          <button
            type="button"
            disabled={!selectedSeats.length || booking}
            onClick={handleConfirm}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-xs sm:text-sm font-bold transition"
          >
            {booking
              ? "Confirming..."
              : `Confirm ${selectedSeats.length || ""} Ticket${
                  selectedSeats.length === 1 ? "" : "s"
                }`}
          </button>
        </div>
      </div>
    </div>
  );
}
