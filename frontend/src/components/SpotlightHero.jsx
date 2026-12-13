import React from "react";
import CategoryAmbientStage from "./CategoryAmbientStage";
import { resolveCategoryTheme } from "../theme/categoryThemes";

export default function SpotlightHero({
  featuredEvent,
  activeCategory = "All",
  formatDisplayDateTime,
  onBookEvent,
  onExploreCategory,
}) {
  const effectiveCategory =
    activeCategory && activeCategory !== "All" && activeCategory !== "All Formats"
      ? activeCategory
      : featuredEvent?.category || "All";

  const theme = resolveCategoryTheme(effectiveCategory);

  return (
    <section className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-slate-950/90 shadow-2xl transition-all duration-700">
      <CategoryAmbientStage
        category={effectiveCategory}
        eventTitle={featuredEvent?.name || ""}
        eventDescription={featuredEvent?.description || ""}
      />

      <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold border backdrop-blur-md transition-colors duration-500 ${theme.badgeClass}`}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: theme.accent }}
            />
            {theme.eyebrow}
          </span>

          {featuredEvent?.event_code && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-white/5 text-slate-300 border border-white/10">
              {featuredEvent.event_code}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {featuredEvent ? featuredEvent.name : `Discover ${theme.label}`}
        </h1>

        <p className="mt-3.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
          {featuredEvent?.description ||
            "Reserve seats in real time across concerts, stadium sports, theatre productions, cinema premieres, and live festivals with instant digital M-Tickets."}
        </p>

        {featuredEvent && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span>
              <strong className="text-white">Venue:</strong> {featuredEvent.venue}
            </span>
            <span>
              <strong className="text-white">Showtime:</strong>{" "}
              {formatDisplayDateTime
                ? formatDisplayDateTime(featuredEvent.event_date)
                : featuredEvent.event_date}
            </span>
            <span>
              <strong className="text-white">Seats Left:</strong>{" "}
              <span className="font-semibold" style={{ color: theme.accentSecondary }}>
                {featuredEvent.seats_available}
              </span>
            </span>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          {featuredEvent && onBookEvent && (
            <button
              type="button"
              onClick={() => onBookEvent(featuredEvent)}
              disabled={featuredEvent.seats_available <= 0}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${theme.ctaClass}`}
            >
              {featuredEvent.seats_available > 0
                ? `Book Tickets • ₹${Number(featuredEvent.ticket_price || 0).toFixed(0)}`
                : "Sold Out"}
            </button>
          )}

          {onExploreCategory && (
            <button
              type="button"
              onClick={() => onExploreCategory(effectiveCategory)}
              className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 backdrop-blur-md transition-colors"
            >
              Browse {theme.label}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
