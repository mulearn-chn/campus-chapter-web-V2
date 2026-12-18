"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { chapter, eventArchive } from "@/lib/data";
import { getEventSlug } from "@/lib/events";

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function getCircularOffset(index: number, active: number, length: number) {
  if (length <= 1) return 0;
  let diff = index - active;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function EventsShowcase() {
  const years = Object.keys(eventArchive);
  const [activeYear, setActiveYear] = useState(years[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [showFullArchive, setShowFullArchive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const items = eventArchive[activeYear] ?? [];
  const activeEvent = items[activeIndex] ?? items[0];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setIsPlaying(false);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isMobile || !isPlaying || isPausedByHover || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isMobile, isPlaying, isPausedByHover, items.length]);

  const handleYearChange = (year: string) => {
    setActiveYear(year);
    setActiveIndex(0);
    setShowFullArchive(false);
  };

  const goPrev = () => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (items.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const progressPct = items.length > 0 ? ((activeIndex + 1) / items.length) * 100 : 100;

  return (
    <section
      id="events"
      className="mobile-section relative border-t-2 border-[var(--ink)] bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header + Academic Year Tabs */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3.5 py-1 text-[#0B2463] shadow-[2px_2px_0_var(--ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--coral)]" aria-hidden="true" />
              <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">
                Events &amp; Archive
              </p>
            </div>
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
              Workshops and events.
            </h2>
          </div>

          <div className="hidden flex-wrap items-center gap-3 sm:flex">
            <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--ink-muted)]">
              Academic Year
            </span>
            <div
              role="tablist"
              aria-label="Academic year"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-1.5 shadow-[4px_4px_0_var(--ink)]"
            >
              {years.map((year) => {
                const isActive = activeYear === year;
                return (
                  <button
                    key={year}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleYearChange(year)}
                    className={`rounded-xl px-3.5 py-2 font-mono text-[12px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                      isActive
                        ? "bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex min-h-12 items-center justify-between gap-4 rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-4 text-sm font-bold text-[var(--ink)] shadow-[3px_3px_0_var(--ink)] sm:hidden">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">Archive year</span>
            <select value={activeYear} onChange={(event) => handleYearChange(event.target.value)} className="min-h-10 max-w-[140px] bg-transparent text-right text-sm font-bold text-[var(--brand)] outline-none">
              {years.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </label>
        </div>

        {/* Navy Lido Coverflow Showcase Stage */}
        {activeEvent && (
          <div
            onMouseEnter={() => setIsPausedByHover(true)}
            onMouseLeave={() => setIsPausedByHover(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") goPrev();
              if (e.key === "ArrowRight") goNext();
            }}
            tabIndex={0}
            aria-label="Events showcase carousel"
            className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] border-2 border-[var(--ink)] bg-[#0B2463] p-5 text-[#F7F1E3] shadow-[5px_5px_0_var(--ink)] sm:shadow-[8px_8px_0_var(--ink)] outline-none sm:p-8 lg:p-10"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(247,241,227,.3) 0 1px, transparent 1px 64px), repeating-linear-gradient(90deg, rgba(247,241,227,.3) 0 1px, transparent 1px 64px)",
              }}
              aria-hidden="true"
            />

            <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
              {/* Left active event details */}
              <div className="flex flex-col justify-between lg:border-r-2 lg:border-[#F7F1E3]/15 lg:pr-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeYear}-${activeEvent.title}-${activeIndex}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--sun)]">
                      {activeEvent.date} {activeEvent.month} &middot; {activeYear}
                    </p>
                    <h3 className="mt-4 font-display text-[clamp(32px,3.8vw,50px)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-[#F7F1E3]">
                      {activeEvent.title}
                    </h3>
                    <p className="mt-4 text-[14.5px] leading-[1.8] text-[#F7F1E3]/80">
                      {activeEvent.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8">
                  <Link
                    href={`/events/${getEventSlug(activeYear, activeEvent)}`}
                    className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#071436] bg-[var(--sun)] px-5 py-3 text-[13px] font-bold text-[#0B2463] shadow-[4px_4px_0_#071436] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
                  >
                    <span>Event details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Coverflow Poster Stack + Controls */}
              <div className="flex flex-col">
                <div className="relative flex h-[285px] items-center justify-center overflow-hidden sm:h-[380px]">
                  {items.map((item, idx) => {
                    if (isMobile && idx !== activeIndex) return null;
                    const diff = getCircularOffset(idx, activeIndex, items.length);
                    const absDiff = Math.abs(diff);
                    if (absDiff > 2) return null;

                    const isCenter = diff === 0;
                    const xOffset = diff * 108;
                    const scale = isCenter ? 1 : absDiff === 1 ? 0.84 : 0.7;
                    const opacity = isCenter ? 1 : absDiff === 1 ? 0.76 : 0.36;
                    const zIndex = isCenter ? 30 : absDiff === 1 ? 20 : 10;

                    return (
                      <motion.a
                        key={`${activeYear}-${item.title}-${idx}`}
                        href={`/events/${getEventSlug(activeYear, item)}`}
                        onClick={(event) => {
                          if (!isCenter) {
                            event.preventDefault();
                            setActiveIndex(idx);
                          }
                        }}
                        aria-label={
                          isCenter
                            ? `Open details for ${item.title}`
                            : `Select ${item.title}`
                        }
                        initial={false}
                        animate={{
                          x: xOffset,
                          scale,
                          opacity,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        style={{ zIndex }}
                        className={`group absolute aspect-[4/5] h-[255px] overflow-hidden rounded-2xl border-2 bg-[#0F3C93] shadow-[0_24px_50px_rgba(0,0,0,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)] sm:h-[340px] ${
                          isCenter
                            ? "border-[var(--sun)] cursor-zoom-in"
                            : "hidden border-white/25 cursor-pointer md:block"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 640px) 240px, 280px"
                        />
                        {!isCenter && (
                          <div className="absolute inset-0 bg-[#0B2463]/40 transition-opacity group-hover:bg-[#0B2463]/15" />
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                {/* Stage progress & controls */}
                <div className="mt-6 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                    className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#F7F1E3]/25 bg-white/10 text-[#F7F1E3] transition hover:border-[var(--sun)] hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)] sm:inline-flex"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>

                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      className="h-full rounded-full bg-[var(--sun)]"
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <span className="shrink-0 font-mono text-[12px] font-bold tracking-wider text-[var(--sun)] tabular-nums">
                    {pad2(activeIndex + 1)} / {pad2(items.length)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous event"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#F7F1E3]/25 bg-white/10 text-[#F7F1E3] transition hover:border-[var(--sun)] hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next event"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#F7F1E3]/25 bg-white/10 text-[#F7F1E3] transition hover:border-[var(--sun)] hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom archive toggle & Instagram link */}
        <div
          id="event-archive"
          className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <button
            type="button"
            onClick={() => setShowFullArchive((v) => !v)}
            className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-5 py-3 text-[13px] font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <span>
              {showFullArchive
                ? `Hide ${activeYear} archive grid`
                : `View full ${activeYear} archive (${items.length})`}
            </span>
            <ArrowRight
              className={`h-4 w-4 transition-transform duration-200 ${
                showFullArchive ? "-rotate-90" : "group-hover:translate-x-0.5"
              }`}
            />
          </button>

          <a
            href={chapter.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[12.5px] font-bold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:text-[var(--coral)]"
          >
            <span>Follow CHN on Instagram</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Expandable full-year archive grid */}
        <AnimatePresence>
          {showFullArchive && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {items.map((item, idx) => (
                <Link
                  key={`${activeYear}-grid-${item.title}-${idx}`}
                  href={`/events/${getEventSlug(activeYear, item)}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] shadow-[5px_5px_0_var(--ink)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--ink)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--bg-soft)]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full border border-[#0B2463] bg-[var(--sun)] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[#0B2463]">
                      {activeYear}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 font-mono text-[11.5px] font-bold text-[var(--coral)]">
                      <CalendarDays className="h-3.5 w-3.5" />
                      <span>
                        {item.month} {item.date}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-[24px] font-black uppercase leading-[1.02] text-[var(--ink)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.7] text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
