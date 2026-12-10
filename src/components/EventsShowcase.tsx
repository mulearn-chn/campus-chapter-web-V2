"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from "lucide-react";
import { chapter, eventArchive, type ArchiveEvent } from "@/lib/data";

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
  const [modalEvent, setModalEvent] = useState<ArchiveEvent | null>(null);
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
    if (isMobile || !isPlaying || isPausedByHover || items.length <= 1 || modalEvent) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, isPausedByHover, items.length, modalEvent]);

  useEffect(() => {
    if (!modalEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalEvent(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalEvent]);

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
      className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header + Academic Year Tabs */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[var(--brand)]">
                Events &amp; Archive
              </p>
            </div>
            <h2 className="font-display text-[clamp(30px,4.5vw,54px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              Workshops and events.
            </h2>
          </div>

          <div className="hidden flex-wrap items-center gap-3 sm:flex">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">
              Academic Year
            </span>
            <div
              role="tablist"
              aria-label="Academic year"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] p-1 shadow-[0_4px_16px_rgba(18,19,26,0.04)]"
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
                    className={`rounded-lg px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                      isActive
                        ? "bg-[var(--brand)] text-white shadow-[0_4px_12px_rgba(46,133,254,0.28)]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--bg-soft)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="flex min-h-12 items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 text-sm font-semibold text-[var(--ink)] sm:hidden">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">Archive year</span>
            <select value={activeYear} onChange={(event) => handleYearChange(event.target.value)} className="min-h-10 max-w-[140px] bg-transparent text-right text-sm font-semibold text-[var(--brand)] outline-none">
              {years.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </label>
        </div>

        {/* Dark Coverflow Showcase Stage */}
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
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1425] p-5 text-white shadow-[0_24px_70px_rgba(10,14,28,0.28)] outline-none sm:p-8 lg:p-10"
          >
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.22),transparent_70%)] blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.14),transparent_70%)] blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
              {/* Left active event details */}
              <div className="flex flex-col justify-between lg:border-r lg:border-white/10 lg:pr-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeYear}-${activeEvent.title}-${activeIndex}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7ab6ff]">
                      {activeEvent.date} {activeEvent.month} &middot; {activeYear}
                    </p>
                    <h3 className="mt-4 font-display text-[clamp(26px,3vw,40px)] leading-[1.08] tracking-[-0.025em] text-white">
                      {activeEvent.title}
                    </h3>
                    <p className="mt-4 text-[14.5px] leading-[1.8] text-slate-300">
                      {activeEvent.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setModalEvent(activeEvent)}
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-[13px] font-semibold text-white transition-all duration-200 hover:border-[var(--brand)] hover:bg-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                  >
                    <span>Event details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              {/* Right Coverflow Poster Stack + Controls */}
              <div className="flex flex-col">
                <div className="relative flex h-[270px] items-center justify-center overflow-hidden sm:h-[380px]">
                  {items.map((item, idx) => {
                    if (isMobile && idx !== activeIndex) return null;
                    const diff = getCircularOffset(idx, activeIndex, items.length);
                    const absDiff = Math.abs(diff);
                    if (absDiff > 2) return null;

                    const isCenter = diff === 0;
                    const xOffset = diff * 108;
                    const scale = isCenter ? 1 : absDiff === 1 ? 0.84 : 0.7;
                    const opacity = isCenter ? 1 : absDiff === 1 ? 0.72 : 0.36;
                    const zIndex = isCenter ? 30 : absDiff === 1 ? 20 : 10;

                    return (
                      <motion.button
                        key={`${activeYear}-${item.title}-${idx}`}
                        type="button"
                        onClick={() =>
                          isCenter ? setModalEvent(item) : setActiveIndex(idx)
                        }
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
                        className={`group absolute aspect-[4/5] h-[240px] overflow-hidden rounded-2xl border bg-[#141d34] shadow-[0_24px_50px_rgba(0,0,0,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:h-[340px] ${
                          isCenter
                            ? "border-white/40 cursor-zoom-in"
                            : "hidden border-white/15 cursor-pointer md:block"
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
                          <div className="absolute inset-0 bg-[#0d1425]/35 transition-opacity group-hover:bg-[#0d1425]/15" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Stage progress & controls */}
                <div className="mt-6 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                    className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[var(--brand)] hover:bg-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:inline-flex sm:h-10 sm:w-10"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>

                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      className="h-full rounded-full bg-[var(--brand)]"
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <span className="shrink-0 font-display text-[12px] tracking-wider text-slate-300 tabular-nums">
                    {pad2(activeIndex + 1)} / {pad2(items.length)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous event"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[var(--brand)] hover:bg-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:h-10 sm:w-10"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next event"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[var(--brand)] hover:bg-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:h-10 sm:w-10"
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
          className="mt-7 flex flex-wrap items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => setShowFullArchive((v) => !v)}
            className="group inline-flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-3 text-[13px] font-semibold text-[var(--ink)] shadow-[0_4px_14px_rgba(18,19,26,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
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
            className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--brand)]"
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
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {items.map((item, idx) => (
                <article
                  key={`${activeYear}-grid-${item.title}-${idx}`}
                  onClick={() => setModalEvent(item)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-[0_6px_24px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(46,133,254,0.28)] hover:shadow-[0_18px_40px_rgba(18,19,26,0.08)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ink)]">
                      {activeYear}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--brand)]">
                      <CalendarDays className="h-3.5 w-3.5" />
                      <span>
                        {item.month} {item.date}
                      </span>
                    </div>
                    <h4 className="mt-2.5 font-display text-[18px] leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.7] text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {modalEvent && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={modalEvent.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalEvent(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-2xl md:grid-cols-[0.48fr_0.52fr]"
            >
              <button
                type="button"
                onClick={() => setModalEvent(null)}
                aria-label="Close event details"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/5] bg-[var(--bg-soft)]">
                <Image
                  src={modalEvent.image}
                  alt={modalEvent.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 380px"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--brand)]">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <span>
                      {modalEvent.month} {modalEvent.date} &middot; {activeYear}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[26px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                    {modalEvent.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[var(--ink-muted)]">
                    {modalEvent.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--line)] pt-5">
                  <a
                    href={chapter.joinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:brightness-110"
                  >
                    <span>Join µLearn CHN</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalEvent(null)}
                    className="rounded-full border border-[var(--line)] px-5 py-2.5 text-[13px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
