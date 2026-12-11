import { useEffect, useState } from "react";
import { isoToPickerParts, pickerPartsToIso } from "../dateUtils";
import DateTime12Picker from "./DateTime12Picker";

const EMPTY_FORM = {
  event_code: "",
  name: "",
  venue: "",
  category: "conference",
  dtParts: { date: "", hour: "07", minute: "00", meridiem: "PM" },
  ticket_price: 500,
  seats_available: 50,
};

export default function AdminEventModal({ isOpen, initialEvent, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialEvent) {
      setForm({
        event_code: initialEvent.event_code,
        name: initialEvent.name,
        venue: initialEvent.venue,
        category: initialEvent.category,
        dtParts: isoToPickerParts(initialEvent.event_datetime),
        ticket_price: initialEvent.ticket_price,
        seats_available: initialEvent.seats_available,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialEvent, isOpen]);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    const isoDateTime = pickerPartsToIso(form.dtParts);
    if (!isoDateTime) return;
    setSaving(true);
    try {
      await onSave({
        event_code: form.event_code,
        name: form.name,
        venue: form.venue,
        category: form.category,
        event_datetime: isoDateTime,
        ticket_price: Number(form.ticket_price),
        seats_available: Number(form.seats_available),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#12141D] border border-slate-800 rounded-2xl p-6 w-full max-w-lg shadow-2xl">
        <h2 className="text-lg font-bold text-white mb-4">
          {initialEvent ? "Update Event" : "Create New Event"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Event Code</label>
              <input
                type="text"
                required
                value={form.event_code}
                onChange={(e) => setForm({ ...form, event_code: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-sm uppercase"
                placeholder="EVT-2026"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-sm"
              >
                <option value="concert">Concert</option>
                <option value="conference">Conference</option>
                <option value="sports">Sports</option>
                <option value="theatre">Theatre</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Event Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Venue</label>
            <input
              type="text"
              required
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-sm"
            />
          </div>

          <DateTime12Picker
            label="Show Date & Time"
            value={form.dtParts}
            onChange={(parts) => setForm({ ...form, dtParts: parts })}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Ticket Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={form.ticket_price}
                onChange={(e) => setForm({ ...form, ticket_price: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Seats Available</label>
              <input
                type="number"
                min="0"
                required
                value={form.seats_available}
                onChange={(e) => setForm({ ...form, seats_available: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold"
            >
              {saving ? "Saving..." : "Save Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
