const CATEGORY_THEMES = {
  movies: {
    key: "movies",
    label: "Movies & Cinema",
    eyebrow: "Cinema & Blockbuster Premiere",
    accent: "#ef4444",
    accentSecondary: "#f59e0b",
    badgeClass: "bg-red-500/15 text-red-300 border-red-400/35",
    ctaClass:
      "bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white shadow-lg shadow-red-950/60",
    cardGlowClass: "hover:border-red-500/45 hover:shadow-red-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 72% 26%, rgba(239, 68, 68, 0.32), rgba(245, 158, 11, 0.14) 42%, rgba(9, 10, 16, 0.96) 78%)",
    curtainSheen: true,
    curtainTint: "rgba(185, 28, 28, 0.28)",
    parallaxStrength: 18,
  },
  concerts: {
    key: "concerts",
    label: "Concerts & Music",
    eyebrow: "Live Stage & Acoustic Experience",
    accent: "#a855f7",
    accentSecondary: "#38bdf8",
    badgeClass: "bg-purple-500/15 text-purple-200 border-purple-400/35",
    ctaClass:
      "bg-gradient-to-r from-purple-600 to-sky-500 hover:from-purple-500 hover:to-sky-400 text-white shadow-lg shadow-purple-950/60",
    cardGlowClass: "hover:border-purple-400/45 hover:shadow-purple-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 70% 24%, rgba(168, 85, 247, 0.34), rgba(56, 189, 248, 0.16) 44%, rgba(9, 11, 24, 0.96) 80%)",
    curtainSheen: false,
    curtainTint: "transparent",
    parallaxStrength: 16,
  },
  sports: {
    key: "sports",
    label: "Sports & Arena",
    eyebrow: "Stadium Matchday & Live Action",
    accent: "#10b981",
    accentSecondary: "#facc15",
    badgeClass: "bg-emerald-500/15 text-emerald-200 border-emerald-400/35",
    ctaClass:
      "bg-gradient-to-r from-emerald-500 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950 font-semibold shadow-lg shadow-emerald-950/60",
    cardGlowClass: "hover:border-emerald-400/45 hover:shadow-emerald-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 74% 22%, rgba(16, 185, 129, 0.28), rgba(250, 204, 21, 0.14) 44%, rgba(7, 15, 18, 0.96) 80%)",
    curtainSheen: false,
    curtainTint: "transparent",
    parallaxStrength: 20,
  },
  theatre: {
    key: "theatre",
    label: "Theatre & Drama",
    eyebrow: "Grand Auditorium & Performing Arts",
    accent: "#be123c",
    accentSecondary: "#eab308",
    badgeClass: "bg-rose-950/55 text-amber-200 border-amber-400/35",
    ctaClass:
      "bg-gradient-to-r from-rose-800 to-amber-700 hover:from-rose-700 hover:to-amber-600 text-amber-50 border border-amber-400/30 shadow-lg shadow-rose-950/60",
    cardGlowClass: "hover:border-amber-400/45 hover:shadow-rose-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 65% 20%, rgba(234, 179, 8, 0.22), rgba(159, 18, 57, 0.30) 45%, rgba(16, 8, 12, 0.96) 82%)",
    curtainSheen: true,
    curtainTint: "rgba(136, 19, 55, 0.32)",
    parallaxStrength: 12,
  },
  comedy: {
    key: "comedy",
    label: "Comedy & Live Shows",
    eyebrow: "Stand-Up Spotlight & Club Nights",
    accent: "#f97316",
    accentSecondary: "#facc15",
    badgeClass: "bg-orange-500/15 text-amber-200 border-orange-400/35",
    ctaClass:
      "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-semibold shadow-lg shadow-orange-950/60",
    cardGlowClass: "hover:border-orange-400/45 hover:shadow-orange-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 68% 26%, rgba(249, 115, 22, 0.28), rgba(250, 204, 21, 0.15) 45%, rgba(15, 11, 14, 0.96) 80%)",
    curtainSheen: false,
    curtainTint: "transparent",
    parallaxStrength: 14,
  },
  festivals: {
    key: "festivals",
    label: "Festivals & Special Events",
    eyebrow: "Cultural Celebration & Open-Air Fest",
    accent: "#ec4899",
    accentSecondary: "#06b6d4",
    badgeClass: "bg-pink-500/15 text-pink-200 border-pink-400/35",
    ctaClass:
      "bg-gradient-to-r from-pink-600 via-fuchsia-600 to-cyan-600 hover:from-pink-500 hover:to-cyan-500 text-white shadow-lg shadow-pink-950/60",
    cardGlowClass: "hover:border-pink-400/45 hover:shadow-pink-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 70% 25%, rgba(236, 72, 153, 0.28), rgba(6, 182, 212, 0.18) 45%, rgba(11, 12, 22, 0.96) 80%)",
    curtainSheen: false,
    curtainTint: "transparent",
    parallaxStrength: 15,
  },
  universal: {
    key: "universal",
    label: "All Live Experiences",
    eyebrow: "Curated Events & Instant Seat Selection",
    accent: "#6366f1",
    accentSecondary: "#38bdf8",
    badgeClass: "bg-indigo-500/15 text-indigo-200 border-indigo-400/35",
    ctaClass:
      "bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white shadow-lg shadow-indigo-950/60",
    cardGlowClass: "hover:border-indigo-400/45 hover:shadow-indigo-950/30",
    spotlightGradient:
      "radial-gradient(ellipse at 70% 25%, rgba(99, 102, 241, 0.24), rgba(56, 189, 248, 0.12) 45%, rgba(11, 13, 20, 0.96) 80%)",
    curtainSheen: false,
    curtainTint: "transparent",
    parallaxStrength: 12,
  },
};

export function resolveCategoryTheme(rawCategory = "") {
  const value = String(rawCategory || "").toLowerCase().trim();
  if (!value || value === "all" || value === "all formats" || value === "all categories") {
    return CATEGORY_THEMES.universal;
  }
  if (value.includes("movie") || value.includes("cinema") || value.includes("film") || value.includes("screening")) {
    return CATEGORY_THEMES.movies;
  }
  if (value.includes("concert") || value.includes("music") || value.includes("band") || value.includes("dj") || value.includes("symphony")) {
    return CATEGORY_THEMES.concerts;
  }
  if (value.includes("sport") || value.includes("cricket") || value.includes("football") || value.includes("match") || value.includes("tennis") || value.includes("tournament")) {
    return CATEGORY_THEMES.sports;
  }
  if (value.includes("theatr") || value.includes("drama") || value.includes("play") || value.includes("opera") || value.includes("musical")) {
    return CATEGORY_THEMES.theatre;
  }
  if (value.includes("comed") || value.includes("standup") || value.includes("stand-up") || value.includes("improv") || value.includes("open mic")) {
    return CATEGORY_THEMES.comedy;
  }
  if (value.includes("fest") || value.includes("expo") || value.includes("carnival") || value.includes("cultural") || value.includes("conference")) {
    return CATEGORY_THEMES.festivals;
  }
  return CATEGORY_THEMES.universal;
}

export function detectSportSubType(eventTitle = "", eventDescription = "") {
  const text = `${eventTitle} ${eventDescription}`.toLowerCase();
  if (text.includes("cricket") || text.includes("ipl") || text.includes("t20")) return "cricket";
  if (text.includes("football") || text.includes("soccer") || text.includes("fifa")) return "football";
  if (text.includes("basketball") || text.includes("nba")) return "basketball";
  if (text.includes("tennis") || text.includes("badminton")) return "racquet";
  return "arena";
}

export default CATEGORY_THEMES;
