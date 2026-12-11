"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronDown } from "lucide-react";
import { eventArchive } from "@/lib/data";
import { getEventSlug } from "@/lib/events";

const INITIAL_VISIBLE = 8;

export function EventArchive() {
  const years = Object.keys(eventArchive);
  const [activeYear, setActiveYear] = useState(years[0]);
  const [expanded, setExpanded] = useState(false);

  const items = eventArchive[activeYear] ?? [];
  const visibleItems = expanded ? items : items.slice(0, INITIAL_VISIBLE);
  const hasMore = items.length > INITIAL_VISIBLE;

  const handleYearChange = (year: string) => {
    setActiveYear(year);
    setExpanded(false);
  };

  return (
    <div id="event-archive" className="mt-20 border-t border-[var(--line)] pt-16 sm:mt-24 sm:pt-20">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[var(--brand)]">
              Event Archive
            </p>
          </div>
          <h3 className="font-display text-[clamp(26px,3.6vw,42px)] leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
            Every sprint, session, and milestone.
          </h3>
          <p className="mt-3 max-w-[580px] text-[15px] leading-[1.8] text-[var(--ink-muted)]">
            Browse past workshops, hackathons, and campus sessions organized across academic years.
          </p>
        </div>

        {/* Academic year tabs */}
        <div
          role="tablist"
          aria-label="Academic year"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-1.5 shadow-[0_4px_16px_rgba(18,19,26,0.04)] self-start lg:self-auto"
        >
          {years.map((year) => {
            const isActive = activeYear === year;
            const count = eventArchive[year]?.length ?? 0;
            return (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleYearChange(year)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                  isActive
                    ? "text-white"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="archive-year-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[var(--brand)] shadow-[0_6px_16px_rgba(46,133,254,0.25)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{year}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg-soft)] text-[var(--ink-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Archive grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeYear}
          role="tabpanel"
          aria-label={`Events from ${activeYear}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {visibleItems.map((item) => (
            <Link
              key={`${activeYear}-${item.title}-${item.date}`}
              href={`/events/${getEventSlug(activeYear, item)}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-[0_6px_24px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(46,133,254,0.25)] hover:shadow-[0_18px_40px_rgba(18,19,26,0.08)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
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
                <h4 className="mt-2.5 font-display text-[19px] leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[var(--ink-muted)]">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </motion.div>
      </AnimatePresence>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-6 py-3 text-[13px] font-semibold text-[var(--ink)] shadow-[0_4px_14px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <span>
              {expanded
                ? `Show fewer ${activeYear} events`
                : `View all ${items.length} events in ${activeYear}`}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : "group-hover:translate-y-0.5"
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
