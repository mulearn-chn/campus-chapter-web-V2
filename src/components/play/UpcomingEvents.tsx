"use client";

import EventPoster from "@/components/EventPoster";
import { campusDate } from "@/lib/campus-date";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Calendar, CalendarOff, Sparkles } from "lucide-react";
import { chapter, type UpcomingEvent } from "@/lib/data";

type UpcomingEventsProps = {
  portalEvents?: UpcomingEvent[];
};

export function UpcomingEvents({ portalEvents }: UpcomingEventsProps) {
  const router = useRouter();
  const registrationOpened = useRef(false);
  const markRegistrationOpened = () => { registrationOpened.current = true; };

  // The form may have closed or reached capacity while the student was away.
  useEffect(() => {
    function refreshAfterRegistration() {
      if (document.hidden || !registrationOpened.current) return;
      registrationOpened.current = false;
      router.refresh();
    }
    window.addEventListener("focus", refreshAfterRegistration);
    document.addEventListener("visibilitychange", refreshAfterRegistration);
    return () => {
      window.removeEventListener("focus", refreshAfterRegistration);
      document.removeEventListener("visibilitychange", refreshAfterRegistration);
    };
  }, [router]);

  // Refresh long-lived tabs once per campus day without polling the dashboard.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function scheduleRefresh() {
      const today = campusDate.format();
      const tomorrow = Date.parse(today + "T00:00:00+05:30") + 86_400_000;
      timer = setTimeout(() => {
        router.refresh();
        scheduleRefresh();
      }, Math.max(1000, tomorrow - Date.now()));
    }
    scheduleRefresh();
    return () => clearTimeout(timer);
  }, [router]);

  const allEvents = portalEvents ?? [];
  const runningEvents = allEvents.filter((event) => event.status === "running");
  const comingSoonEvents = allEvents.filter((event) => event.status === "coming-soon");

  return (
    <section
      id="upcoming"
      className="mobile-section lido-tile-bg py-14 md:py-24 px-4 sm:px-6 md:px-10 border-t-2 border-[var(--ink)] bg-[var(--bg)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top split header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:gap-6 sm:mb-12">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--mint)] px-3.5 py-1 text-[#0B2463] shadow-[2px_2px_0_var(--ink)]">
              <span className="h-2 w-2 rounded-full bg-[#0B2463]" aria-hidden="true" />
              <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">
                At the Kiosk · Schedule
              </span>
            </div>
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
              Events{" "}
              <span className="text-[var(--brand)]">Corner</span>
            </h2>
            <p className="text-[var(--ink-muted)] mt-3 max-w-xl text-sm md:text-base leading-relaxed">
              Your gateway to workshops, hands-on build nights, and flagship campus hackathons at{" "}
              <span className="normal-case">µ</span>Learn CHN.
            </p>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2 rounded-full border-2 border-[#0B2463] bg-[var(--navy)] text-[#F7F1E3] shadow-[3px_3px_0_var(--sun)] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                runningEvents.length > 0 ? "bg-[var(--mint)] animate-pulse" : "bg-[var(--sun)]"
              }`}
            />
            {!portalEvents ? "Schedule Unavailable" : runningEvents.length > 0
              ? `${runningEvents.length} Event${runningEvents.length === 1 ? "" : "s"} Running Now`
              : "No Events Currently Running"}
          </div>
        </div>

        {!portalEvents ? (
          <div role="status" className="rounded-3xl border-2 border-dashed border-[var(--ink)] bg-[var(--bg-elev)] py-14 px-6 text-center shadow-[4px_4px_0_var(--ink)]">
            <p className="font-display text-2xl font-black uppercase tracking-tight text-[var(--ink)]">
              We couldn&apos;t load the event schedule
            </p>
            <button type="button" className="mt-2 text-sm font-bold underline" onClick={() => router.refresh()}>
              Try again
            </button>
          </div>
        ) : (
          <>
            {/* Running Events */}
            <div className={runningEvents.length ? "mb-10" : "mb-12 hidden sm:block"}>
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.18em] uppercase text-[var(--coral)] mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--coral)] border border-[var(--ink)]" />
                <span>Running Events</span>
              </div>

              {runningEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {runningEvents.map((event) => (
                    <EventCard key={event.id} event={event} onRegister={markRegistrationOpened} live />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border-2 border-dashed border-[var(--ink)] bg-[var(--bg-elev)] py-14 px-6 flex flex-col items-center justify-center text-center shadow-[4px_4px_0_var(--ink)]">
                  <div className="w-12 h-12 rounded-2xl border-2 border-[#0B2463] bg-[var(--sun)] flex items-center justify-center text-[#0B2463] mb-4 shadow-[2px_2px_0_#0B2463]">
                    <CalendarOff className="w-5 h-5" />
                  </div>
                  <p className="font-display text-2xl font-black uppercase tracking-tight text-[var(--ink)]">
                    No running events right now
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5 max-w-sm">
                    Check back soon or join our Discord channel for instant session alerts.
                  </p>
                </div>
              )}
            </div>

            <div className="my-10 hidden lido-rope sm:block" aria-hidden="true" />

            {/* Coming Soon */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.18em] uppercase text-[var(--brand)]">
                  <Calendar className="w-4 h-4" />
                  <span>Coming Soon</span>
                </div>
                <a
                  href={chapter.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink)] hover:text-[var(--coral)] transition-colors"
                >
                  Get notified on Discord <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {comingSoonEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {comingSoonEvents.map((event) => (
                    <EventCard key={event.id} event={event} onRegister={markRegistrationOpened} />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[5px_5px_0_var(--ink)]">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="hidden sm:flex w-11 h-11 rounded-2xl border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-black uppercase tracking-tight text-[var(--ink)]">
                        Next campus sessions are being planned
                      </h3>
                      <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-xl">
                        New workshops, interest group meetups, and coding sprints will appear here as soon as they open for RSVP.
                      </p>
                    </div>
                  </div>
                  <a
                    href={chapter.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 self-start sm:self-center shrink-0 px-5 py-2.5 rounded-full border-2 border-[#0B2463] bg-[var(--mint)] text-xs font-bold text-[#0B2463] shadow-[3px_3px_0_#0B2463] hover:-translate-y-0.5 hover:bg-[var(--sun)] transition-all"
                  >
                    Follow Updates <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function EventCard({ event, live = false, onRegister }: {
  event: UpcomingEvent;
  live?: boolean;
  onRegister: () => void;
}) {
  return (
    <div className="group rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] overflow-hidden flex flex-col shadow-[5px_5px_0_var(--ink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--ink)] transition-all">
      {event.posterUrl &&
        (event.rsvpUrl ? (
          <a
            href={event.rsvpUrl}
            onClick={onRegister}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open registration for ${event.title}`}
            className="relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--bg-soft)]"
          >
            <EventPoster
              src={event.posterUrl}
              alt={event.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--ink)] bg-[var(--bg-soft)]">
            <EventPoster
              src={event.posterUrl}
              alt={event.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-[#0B2463] bg-[var(--sun)] text-[#0B2463]">
            {event.tag}
          </span>
          <span className="text-xs font-mono text-[var(--ink-muted)]">
            {live ? "Live · " : ""}
            {event.dateLabel}
          </span>
        </div>

        <h3 className="font-display text-2xl font-black uppercase text-[var(--ink)] leading-none">
          {event.title}
        </h3>
        <p className="text-sm text-[var(--ink-muted)] mt-2.5 leading-relaxed flex-1">
          {event.description}
        </p>

        {event.rsvpUrl && (
          <a
            href={event.rsvpUrl}
            onClick={onRegister}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] text-xs font-bold shadow-[3px_3px_0_#0B2463] hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white transition-all"
          >
            Register / RSVP <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
