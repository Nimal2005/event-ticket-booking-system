const HOURS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
const MINUTES = ["00", "15", "30", "45"];

export default function DateTime12Picker({
  label,
  value,
  onChange,
  required = false,
  compact = false,
}) {
  const parts = value || { date: "", hour: "07", minute: "00", meridiem: "PM" };

  function updatePart(key, val) {
    onChange({
      ...parts,
      [key]: val,
    });
  }

  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-slate-400 mb-1">
          {label}{" "}
          <span className="text-[11px] font-mono text-amber-300/90">
            (dd/mm/yyyy) (hh:mm) (AM/PM)
          </span>
        </label>
      )}
      <div className={`grid ${compact ? "grid-cols-1 sm:grid-cols-4" : "grid-cols-4"} gap-2`}>
        <input
          type="date"
          required={required}
          value={parts.date}
          onChange={(e) => updatePart("date", e.target.value)}
          aria-label="Date (dd/mm/yyyy)"
          className="col-span-2 px-3 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
        />
        <div className="flex gap-1">
          <select
            value={parts.hour}
            onChange={(e) => updatePart("hour", e.target.value)}
            aria-label="Hour (hh)"
            className="w-1/2 px-2 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
          >
            {HOURS.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          <select
            value={parts.minute}
            onChange={(e) => updatePart("minute", e.target.value)}
            aria-label="Minute (mm)"
            className="w-1/2 px-2 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
          >
            {MINUTES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <select
          value={parts.meridiem}
          onChange={(e) => updatePart("meridiem", e.target.value)}
          aria-label="AM or PM"
          className="px-2.5 py-2 rounded-xl bg-[#090A0F] border border-slate-800 text-xs sm:text-sm font-semibold text-amber-300 focus:outline-none focus:border-rose-500"
        >
          <option value="AM">AM</option>
          <option value="PM">PM</option>
        </select>
      </div>
    </div>
  );
}
