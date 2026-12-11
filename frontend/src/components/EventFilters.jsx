import DateTime12Picker from "./DateTime12Picker";

const FORMATS = [
  { value: "", label: "All Formats" },
  { value: "concert", label: "Concerts" },
  { value: "conference", label: "Conferences" },
  { value: "sports", label: "Sports" },
  { value: "theatre", label: "Theatre" },
];

export default function EventFilters({
  filters,
  setFilters,
  venues,
  onSearch,
  onReset,
}) {
  function handleChange(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div className="bg-[#12141D]/90 backdrop-blur-md border border-slate-800/90 rounded-2xl p-4 sm:p-5 mb-6 shadow-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {FORMATS.map((fmt) => {
            const active = filters.category === fmt.value;
            return (
              <button
                key={fmt.value || "all"}
                type="button"
                onClick={() => {
                  const updated = { ...filters, category: fmt.value };
                  setFilters(updated);
                  onSearch(updated);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                  active
                    ? "bg-rose-600 text-white border-rose-500 shadow-sm shadow-rose-600/30"
                    : "bg-[#090A0F] text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                }`}
              >
                {fmt.label}
              </button>
            );
          })}
        </div>

        {venues.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-500">Cities/Venues:</span>
            {venues.slice(0, 6).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  const updated = { ...filters, venue: v };
                  setFilters(updated);
                  onSearch(updated);
                }}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  filters.venue.toLowerCase() === v.toLowerCase()
                    ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                    : "bg-[#090A0F] text-slate-400 border-slate-800 hover:text-slate-200"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch(filters);
        }}
        className="space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Search event title..."
            value={filters.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
          />
          <input
            type="text"
            placeholder="Venue or city..."
            value={filters.venue}
            onChange={(e) => handleChange("venue", e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
          />
          <select
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
          >
            {FORMATS.map((f) => (
              <option key={f.value || "all-opt"} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              placeholder="Min ₹"
              value={filters.min_price}
              onChange={(e) => handleChange("min_price", e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
            />
            <input
              type="number"
              min="0"
              placeholder="Max ₹"
              value={filters.max_price}
              onChange={(e) => handleChange("max_price", e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-[#090A0F] border border-slate-800 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-1">
          <DateTime12Picker
            label="From"
            value={filters.start_parts}
            onChange={(parts) => handleChange("start_parts", parts)}
            compact
          />
          <DateTime12Picker
            label="To"
            value={filters.end_parts}
            onChange={(parts) => handleChange("end_parts", parts)}
            compact
          />
        </div>

        <div className="flex gap-2 justify-end pt-1">
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2 rounded-xl bg-[#090A0F] hover:bg-slate-800 border border-slate-700 text-sm font-medium text-slate-300 transition"
          >
            Reset Filters
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold transition"
          >
            Search Events
          </button>
        </div>
      </form>
    </div>
  );
}
