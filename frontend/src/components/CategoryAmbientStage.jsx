import React, { useEffect, useRef, useState } from "react";
import { detectSportSubType, resolveCategoryTheme } from "../theme/categoryThemes";

function CinemaMotifLayer({ offset }) {
  return (
    <div
      className="hidden md:block absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 w-80 h-72 pointer-events-none select-none"
      style={{ transform: `translate3d(${offset.x * 1.1}px, calc(-50% + ${offset.y * 0.9}px), 0)` }}
    >
      <div className="absolute -top-12 left-6 w-28 h-48 bg-gradient-to-b from-amber-300/25 via-red-500/10 to-transparent blur-2xl rotate-12" />
      <div className="absolute -top-12 right-6 w-28 h-48 bg-gradient-to-b from-amber-200/20 via-red-500/10 to-transparent blur-2xl -rotate-12" />

      <div
        className="category-float-slow absolute top-2 left-10 w-36 h-24 rounded-xl border border-amber-300/30 bg-zinc-950/85 shadow-2xl shadow-red-950/60 overflow-hidden backdrop-blur-md"
        style={{ transform: `translate3d(${offset.x * 0.5}px, ${offset.y * 0.4}px, 0) rotate(-6deg)` }}
      >
        <div
          className="h-5 w-full border-b border-white/15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #f8fafc 0px, #f8fafc 8px, #09090b 8px, #09090b 16px)",
          }}
        />
        <div className="p-2.5 flex flex-col justify-between h-[calc(100%-1.25rem)]">
          <span className="text-[10px] font-bold tracking-widest uppercase text-amber-300">PREMIERE REEL</span>
          <div className="flex items-center justify-between text-[10px] text-zinc-400">
            <span>DOLBY ATMOS</span>
            <span className="text-red-400 font-semibold">4K</span>
          </div>
        </div>
      </div>

      <svg
        className="category-float-badge absolute bottom-3 right-4 w-28 h-28 text-amber-200/80 drop-shadow-[0_12px_28px_rgba(239,68,68,0.45)]"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      >
        <circle cx="32" cy="32" r="26" fill="rgba(24,24,27,0.85)" />
        <circle cx="32" cy="32" r="7" />
        <circle cx="32" cy="16" r="4" />
        <circle cx="32" cy="48" r="4" />
        <circle cx="16" cy="32" r="4" />
        <circle cx="48" cy="32" r="4" />
        <path d="M52 50c6 2 10 1 12-2" strokeLinecap="round" />
      </svg>

      <div
        className="category-float-medium absolute bottom-6 left-4 px-3.5 py-2 rounded-lg border border-amber-400/50 bg-gradient-to-r from-amber-500/25 to-red-600/25 backdrop-blur-md shadow-xl"
        style={{ transform: `translate3d(${-offset.x * 0.6}px, ${offset.y * 0.5}px, 0) rotate(-10deg)` }}
      >
        <div className="text-[10px] font-bold tracking-widest text-amber-300 uppercase">VIP PASS</div>
        <div className="text-xs font-extrabold text-white tracking-wide">ADMIT ONE • ROW A</div>
      </div>
    </div>
  );
}

function ConcertMotifLayer({ offset }) {
  return (
    <div
      className="hidden md:flex flex-col items-end justify-center gap-5 absolute right-10 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none"
      style={{ transform: `translate3d(${offset.x}px, calc(-50% + ${offset.y}px), 0)` }}
    >
      <div className="absolute -top-24 right-8 w-44 h-64 bg-gradient-to-b from-purple-400/25 via-sky-400/10 to-transparent blur-2xl -rotate-12" />

      <div className="flex items-end gap-2 h-20 px-5 py-3 rounded-2xl border border-purple-400/25 bg-slate-950/60 backdrop-blur-md shadow-xl">
        {[
          { h: "h-6", cls: "category-eq-bar", color: "bg-purple-400" },
          { h: "h-12", cls: "category-eq-bar-delayed", color: "bg-sky-400" },
          { h: "h-9", cls: "category-eq-bar", color: "bg-fuchsia-400" },
          { h: "h-14", cls: "category-eq-bar-delayed", color: "bg-purple-300" },
          { h: "h-8", cls: "category-eq-bar", color: "bg-sky-300" },
          { h: "h-11", cls: "category-eq-bar-delayed", color: "bg-indigo-400" },
          { h: "h-5", cls: "category-eq-bar", color: "bg-purple-400" },
        ].map((bar, idx) => (
          <span key={idx} className={`w-2 rounded-full ${bar.h} ${bar.cls} ${bar.color}`} />
        ))}
      </div>

      <div className="category-float-badge flex items-center gap-2.5 px-4 py-2 rounded-full border border-sky-400/30 bg-purple-950/60 text-sky-200 text-xs font-semibold backdrop-blur-md">
        <svg className="w-4 h-4 text-purple-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
        <span>LIVE ARENA ACOUSTICS</span>
      </div>
    </div>
  );
}

function SportsMotifLayer({ offset, sportType }) {
  return (
    <div
      className="hidden md:flex flex-col items-end justify-center gap-4 absolute right-10 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none"
      style={{ transform: `translate3d(${offset.x * 1.15}px, calc(-50% + ${offset.y * 0.9}px), 0)` }}
    >
      <div className="category-float-slow relative w-44 h-44 rounded-full border border-emerald-400/25 flex items-center justify-center bg-emerald-950/25 backdrop-blur-sm">
        <div className="w-32 h-32 rounded-full border border-dashed border-amber-300/35 flex items-center justify-center">
          {sportType === "cricket" ? (
            <svg className="w-14 h-14 text-emerald-300 category-float-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="8" />
              <path d="M7.5 7.5c3 3 6 6 9 9M9.5 5.5c3 3 6 6 9 9" strokeDasharray="2 2" />
            </svg>
          ) : sportType === "football" ? (
            <svg className="w-14 h-14 text-emerald-300 category-float-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <polygon points="12 7 16 10 14.5 15 9.5 15 8 10" />
            </svg>
          ) : (
            <svg className="w-14 h-14 text-amber-300 category-float-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          )}
        </div>
      </div>

      <div className="px-3.5 py-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/70 text-emerald-200 text-xs font-bold tracking-wider uppercase">
        STADIUM FLOODLIGHTS • LIVE
      </div>
    </div>
  );
}

function TheatreMotifLayer({ offset }) {
  return (
    <div
      className="hidden md:flex flex-col items-end justify-center gap-4 absolute right-10 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none"
      style={{ transform: `translate3d(${offset.x * 0.8}px, calc(-50% + ${offset.y * 0.7}px), 0)` }}
    >
      <div className="category-float-slow w-44 h-44 rounded-full border border-amber-400/30 bg-gradient-to-b from-amber-400/15 via-rose-900/30 to-transparent flex flex-col items-center justify-center p-4 text-center backdrop-blur-sm">
        <svg className="w-12 h-12 text-amber-300 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 4h16v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V4z" />
          <path d="M9 10h.01M15 10h.01M9.5 14.5c1.5 1.2 3.5 1.2 5 0" strokeLinecap="round" />
        </svg>
        <span className="text-[11px] font-semibold tracking-widest uppercase text-amber-200">
          ROYAL STAGE BOX
        </span>
      </div>
    </div>
  );
}

function ComedyMotifLayer({ offset }) {
  return (
    <div
      className="hidden md:flex flex-col items-end justify-center gap-4 absolute right-10 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none"
      style={{ transform: `translate3d(${offset.x}px, calc(-50% + ${offset.y}px), 0)` }}
    >
      <div className="category-float-badge w-40 h-40 rounded-3xl border border-orange-400/30 bg-orange-950/35 flex flex-col items-center justify-center backdrop-blur-md shadow-xl">
        <svg className="w-12 h-12 text-amber-300 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="9" y="2" width="6" height="11" rx="3" />
          <path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" strokeLinecap="round" />
        </svg>
        <span className="text-[11px] font-bold tracking-wider uppercase text-orange-200">
          LIVE SPOTLIGHT
        </span>
      </div>
    </div>
  );
}

function FestivalMotifLayer({ offset }) {
  return (
    <div
      className="hidden md:flex items-center gap-4 absolute right-10 lg:right-16 top-1/2 -translate-y-1/2 pointer-events-none select-none"
      style={{ transform: `translate3d(${offset.x}px, calc(-50% + ${offset.y}px), 0)` }}
    >
      <div className="category-float-slow w-24 h-28 rounded-2xl border border-pink-400/35 bg-gradient-to-b from-pink-500/25 to-cyan-500/15 backdrop-blur-md flex items-center justify-center shadow-lg">
        <span className="w-4 h-4 rounded-full bg-amber-300 shadow-[0_0_20px_#fcd34d]" />
      </div>
      <div className="category-float-medium w-20 h-24 rounded-2xl border border-cyan-400/35 bg-gradient-to-b from-cyan-500/25 to-pink-500/15 backdrop-blur-md flex items-center justify-center shadow-lg mt-8">
        <span className="w-3.5 h-3.5 rounded-full bg-pink-300 shadow-[0_0_18px_#f9a8d4]" />
      </div>
    </div>
  );
}

export default function CategoryAmbientStage({
  category,
  eventTitle = "",
  eventDescription = "",
  className = "",
}) {
  const theme = resolveCategoryTheme(category);
  const sportType = detectSportSubType(eventTitle, eventDescription);
  const rafRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onMouseMove = (event) => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        const normX = (event.clientX / window.innerWidth - 0.5) * 2;
        const normY = (event.clientY / window.innerHeight - 0.5) * 2;
        setOffset({
          x: Math.round(normX * theme.parallaxStrength),
          y: Math.round(normY * theme.parallaxStrength * 0.75),
        });
        rafRef.current = null;
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [theme.parallaxStrength]);

  return (
    <div
      aria-hidden="true"
      data-category-theme={theme.key}
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-all duration-700 ${className}`}
      style={{ background: theme.spotlightGradient }}
    >
      {theme.curtainSheen && (
        <div
          className="absolute inset-0 opacity-45 transition-transform duration-500"
          style={{
            transform: `translate3d(${offset.x * 0.35}px, ${offset.y * 0.25}px, 0)`,
            backgroundImage: `repeating-linear-gradient(90deg, ${theme.curtainTint} 0px, rgba(0,0,0,0.5) 22px, rgba(255,255,255,0.04) 44px)`,
          }}
        />
      )}

      <div
        className="category-float-slow absolute -top-24 right-[10%] h-80 w-80 rounded-full blur-3xl transition-colors duration-700"
        style={{
          backgroundColor: `${theme.accent}38`,
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
      />

      <div
        className="category-float-medium absolute -bottom-24 left-[15%] h-72 w-72 rounded-full blur-3xl transition-colors duration-700"
        style={{
          backgroundColor: `${theme.accentSecondary}28`,
          transform: `translate3d(${-offset.x * 0.8}px, ${-offset.y * 0.8}px, 0)`,
        }}
      />

      {theme.key === "movies" && <CinemaMotifLayer offset={offset} />}
      {theme.key === "concerts" && <ConcertMotifLayer offset={offset} />}
      {theme.key === "sports" && <SportsMotifLayer offset={offset} sportType={sportType} />}
      {theme.key === "theatre" && <TheatreMotifLayer offset={offset} />}
      {theme.key === "comedy" && <ComedyMotifLayer offset={offset} />}
      {theme.key === "festivals" && <FestivalMotifLayer offset={offset} />}
    </div>
  );
}
