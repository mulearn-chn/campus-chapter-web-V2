"use client";

import { useEffect, useRef, useState } from "react";
import EventPoster from "@/components/EventPoster";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { chapter, type ArchiveEvent } from "@/lib/data";

type ArchiveCard = ArchiveEvent & { year: string; slug: string; format: string };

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

const EASE = [0.22, 1, 0.36, 1] as const;

export function EventsShowcase({ archive }: { archive: ArchiveCard[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  const prefersReduced = useReducedMotion();
  const years = [...new Set(archive.map(item => item.year))].sort().reverse();
  // Follow the latest year after a retry until the visitor selects a year.
  const [year, setActiveYear] = useState("");
  const activeYear = years.includes(year) ? year : years[0];
  const [category, setCategory] = useState("");
  const [index, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [showFullArchive, setShowFullArchive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const yearItems = archive.filter(item => item.year === activeYear);
  const categories = [...new Set(yearItems.map(item => item.format))].sort();
  const activeCategory = categories.includes(category) ? category : "";
  const items = yearItems.filter(item => !activeCategory || item.format === activeCategory);
  const activeIndex = index < items.length ? index : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [activeYear]);

  const activeEvent = items[activeIndex] ?? items[0];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setIsPlaying(!reduced.matches);
    const updateTab = () => setTabHidden(document.hidden);
    updateMotion();
    updateTab();
    reduced.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateTab);
    return () => {
      reduced.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateTab);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!visible || tabHidden || !isPlaying || isPausedByHover || items.length <= 1) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [visible, tabHidden, isPlaying, isPausedByHover, items.length, activeIndex, activeYear]);

  const handleYearChange = (year: string) => {
    setDirection(1);
    setActiveYear(year);
    setCategory("");
    setActiveIndex(0);
    setShowFullArchive(false);
  };

  const goPrev = () => {
    if (items.length <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (items.length <= 1) return;
    setDirection(1);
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
        <div className="mb-6 flex flex-col gap-4 sm:mb-10 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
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

        {categories.length > 1 && (
          <label className="mb-6 inline-flex max-w-full items-center gap-3 rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-4 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0_var(--ink)]">
            Category
            <select
              className="min-h-10 min-w-0 bg-transparent text-sm text-[var(--brand)]"
              value={activeCategory}
              onChange={event => {
                setCategory(event.target.value);
                setActiveIndex(0);
              }}
            >
              <option value="">All categories</option>
              {categories.map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
        )}

        {/* Navy Lido Coverflow Showcase Stage */}
        {activeEvent && (
          <div
            ref={stage}
            onPointerMove={e => setIsPausedByHover(e.pointerType === "mouse" && !!(e.target as Element).closest("a") && window.matchMedia("(hover: hover)").matches)}
            onTouchStart={() => setIsPausedByHover(false)}
            onPointerLeave={() => setIsPausedByHover(false)}
            onFocus={e => {
              if (e.target.matches(":focus-visible") && !e.target.closest("[data-playback]")) setIsPlaying(false);
            }}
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

            <div className="relative grid min-w-0 grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
              {/* Left active event details */}
              <div className="flex flex-col justify-between lg:border-r-2 lg:border-[#F7F1E3]/15 lg:pr-10">
                <div className="min-h-[172px] lg:min-h-[248px]">
                  <AnimatePresence initial={false} mode="wait" custom={direction}>
                    <motion.div
                      key={`${activeYear}-${activeEvent.title}-${activeIndex}`}
                      custom={direction}
                      variants={{
                        enter: (dir: number) =>
                          prefersReduced ? { opacity: 0 } : { opacity: 0, y: dir * 12 },
                        center: { opacity: 1, y: 0 },
                        exit: (dir: number) =>
                          prefersReduced ? { opacity: 0 } : { opacity: 0, y: dir * -10 },
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: prefersReduced ? 0.12 : 0.24, ease: EASE }}
                    >
                      <p className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--sun)]">
                        {activeEvent.date} {activeEvent.month} &middot; {activeYear} &middot; {activeEvent.format}
                      </p>
                      <h3 className="mt-3 [overflow-wrap:anywhere] line-clamp-2 lg:mt-4 lg:line-clamp-none font-display text-[clamp(32px,3.8vw,50px)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-[#F7F1E3]">
                        {activeEvent.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[14px] leading-[1.6] text-[#F7F1E3]/85 lg:mt-4 lg:line-clamp-none lg:text-[14.5px] lg:leading-[1.8]">
                        {activeEvent.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-4 lg:mt-8">
                  <Link
                    prefetch={false}
                    href={`/events/${activeEvent.slug}`}
                    className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#071436] bg-[var(--sun)] px-5 py-3 text-[13px] font-bold text-[#0B2463] shadow-[4px_4px_0_#071436] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
                  >
                    <span>Event details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Coverflow Poster Stack + Controls */}
              <div className="order-first flex flex-col lg:order-last">
                <div className="relative flex h-[268px] items-center justify-center overflow-hidden sm:h-[380px]">
                  <AnimatePresence initial={false} custom={direction}>
                    {items.map((item, idx) => {
                      const diff = getCircularOffset(idx, activeIndex, items.length);
                      const absDiff = Math.abs(diff);
                      const isCenter = diff === 0;
                      const isNextPreload = visible && idx === (activeIndex + 1) % items.length;

                      if (isMobile) {
                        if (!isCenter) return null;
                        return (
                          <motion.a
                            key={`${activeYear}-${item.title}-${idx}`}
                            href={`/events/${item.slug}`}
                            aria-label={`Open details for ${item.title}`}
                            custom={direction}
                            variants={{
                              enter: (dir: number) =>
                                prefersReduced ? { opacity: 0 } : { x: dir * 36, opacity: 0, scale: 0.96 },
                              center: { x: 0, opacity: 1, scale: 1 },
                              exit: (dir: number) =>
                                prefersReduced ? { opacity: 0 } : { x: dir * -36, opacity: 0, scale: 0.96 },
                            }}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: prefersReduced ? 0.12 : 0.42, ease: EASE }}
                            style={{ zIndex: 30 }}
                            className="group absolute aspect-[4/5] h-[255px] overflow-hidden rounded-2xl border-2 border-[var(--sun)] bg-[#0F3C93] shadow-[0_24px_50px_rgba(0,0,0,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)] sm:h-[340px]"
                          >
                            <EventPoster
                              src={item.image}
                              loading="eager"
                              alt={item.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              sizes="204px"
                            />
                          </motion.a>
                        );
                      }

                      if (absDiff > 2) return null;

                      const xOffset = diff * 108;
                      const scale = isCenter ? 1 : absDiff === 1 ? 0.84 : 0.7;
                      const opacity = isCenter ? 1 : absDiff === 1 ? 0.76 : 0.36;
                      const zIndex = isCenter ? 30 : absDiff === 1 ? 20 : 10;

                      return (
                        <motion.a
                          key={`${activeYear}-${item.title}-${idx}`}
                          href={`/events/${item.slug}`}
                          onClick={(event) => {
                            if (!isCenter) {
                              event.preventDefault();
                              setDirection(diff >= 0 ? 1 : -1);
                              setActiveIndex(idx);
                            }
                          }}
                          aria-label={
                            isCenter
                              ? `Open details for ${item.title}`
                              : `Select ${item.title}`
                          }
                          custom={direction}
                          variants={{
                            enter: (dir: number) =>
                              prefersReduced
                                ? { opacity: 0 }
                                : { x: xOffset + dir * 72, scale: 0.58, opacity: 0 },
                            center: { x: xOffset, scale, opacity },
                            exit: (dir: number) =>
                              prefersReduced
                                ? { opacity: 0 }
                                : { x: xOffset - dir * 72, scale: 0.58, opacity: 0 },
                          }}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={
                            prefersReduced
                              ? { duration: 0.12 }
                              : { type: "spring", stiffness: 250, damping: 30, mass: 0.9 }
                          }
                          style={{ zIndex }}
                          className={`group absolute aspect-[4/5] h-[255px] overflow-hidden rounded-2xl border-2 bg-[#0F3C93] shadow-[0_24px_50px_rgba(0,0,0,0.48)] transition-[border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)] sm:h-[340px] ${
                            isCenter
                              ? "border-[var(--sun)] cursor-zoom-in"
                              : "border-white/25 cursor-pointer"
                          }`}
                        >
                          <EventPoster
                            src={item.image}
                            loading={visible && (absDiff <= 2 || isNextPreload) ? "eager" : "lazy"}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            sizes="272px"
                          />
                          <div
                            aria-hidden="true"
                            className={`absolute inset-0 bg-[#0B2463]/45 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isCenter ? "opacity-0" : "opacity-100 group-hover:opacity-35"
                            }`}
                          />
                        </motion.a>
                      );
                    })}
                  </AnimatePresence>
                  {/* Preload upcoming mobile poster silently so slide-in never flashes blank */}
                  {isMobile && visible && items.length > 1 && (
                    <span className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
                      <EventPoster
                        src={items[(activeIndex + 1) % items.length].image}
                        alt=""
                        width={204}
                        height={255}
                        loading="eager"
                      />
                    </span>
                  )}
                </div>

                {/* Stage progress & controls */}
                <div className={items.length > 1 ? "mt-3 flex items-center gap-3 sm:mt-6 sm:gap-4" : "hidden"}>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                    data-playback
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#F7F1E3]/25 bg-white/10 text-[#F7F1E3] transition hover:border-[var(--sun)] hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>

                  <div className="relative hidden h-2 flex-1 overflow-hidden rounded-full bg-white/15 min-[360px]:block">
                    <motion.div
                      className="h-full w-full origin-left rounded-full bg-[var(--sun)]"
                      animate={{ scaleX: progressPct / 100 }}
                      transition={{ duration: prefersReduced ? 0 : 0.45, ease: EASE }}
                    />
                  </div>

                  <span className="mx-auto shrink-0 font-mono text-[12px] font-bold tracking-wider text-[var(--sun)] tabular-nums">
                    {pad2(activeIndex + 1)} / {pad2(items.length)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous event"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#F7F1E3]/25 bg-white/10 text-[#F7F1E3] transition hover:border-[var(--sun)] hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next event"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#F7F1E3]/25 bg-white/10 text-[#F7F1E3] transition hover:border-[var(--sun)] hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)]"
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
                  prefetch={false}
                  key={`${activeYear}-grid-${item.title}-${idx}`}
                  href={`/events/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] shadow-[5px_5px_0_var(--ink)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--ink)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--bg-soft)]">
                    <EventPoster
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
                        {item.month} {item.date} &middot; {item.format}
                      </span>
                    </div>
                    <h4 className="mt-2 [overflow-wrap:anywhere] font-display text-[24px] font-black uppercase leading-[1.02] text-[var(--ink)]">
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
