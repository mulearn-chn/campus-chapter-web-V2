import Image from "next/image";
import { ArrowUpRight, Calendar, CalendarOff, Sparkles } from "lucide-react";
import { chapter, upcomingEvents, type UpcomingEvent } from "@/lib/data";

type UpcomingEventsProps = {
  portalEvents?: UpcomingEvent[];
};

export function UpcomingEvents({ portalEvents }: UpcomingEventsProps) {
  const allEvents = portalEvents && portalEvents.length > 0 ? portalEvents : upcomingEvents;
  const runningEvents = allEvents.filter((event) => event.status === "running");
  const comingSoonEvents = allEvents.filter((event) => event.status === "coming-soon");

  return (
    <section
      id="upcoming"
      className="mobile-section py-16 md:py-24 px-5 md:px-10 border-t border-[var(--line)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top split header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono tracking-[0.22em] uppercase text-[var(--brand)] mb-3">
              <span className="w-6 h-[2px] bg-[var(--brand)]" />
              <span>What&apos;s coming up?</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--ink)]">
              Events{" "}
              <span className="text-[var(--brand)]">Corner</span>
            </h2>
            <p className="text-[var(--ink-muted)] mt-3 max-w-xl text-sm md:text-base leading-relaxed">
              Your gateway to workshops, hands-on build nights, and flagship campus hackathons at{" "}
              <span className="normal-case">µ</span>Learn CHN.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2 rounded-full border border-[var(--line)] bg-[var(--brand-soft)] text-[var(--brand)] text-[11px] font-mono tracking-[0.16em] uppercase">
            <span
              className={`w-2 h-2 rounded-full ${
                runningEvents.length > 0 ? "bg-emerald-500 animate-pulse" : "bg-[var(--brand)]"
              }`}
            />
            {runningEvents.length > 0
              ? `${runningEvents.length} Event${runningEvents.length === 1 ? "" : "s"} Running Now`
              : "No Events Currently Running"}
          </div>
        </div>

        {/* Running Events */}
        <div className="mb-12">
          <div className="flex items-center gap-2.5 text-xs font-mono tracking-[0.18em] uppercase text-[var(--brand)] mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand)]" />
            <span>Running Events</span>
          </div>

          {runningEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {runningEvents.map((event) => (
                <EventCard key={event.id} event={event} live />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[var(--line-strong)] bg-[var(--bg-soft)] py-14 px-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] flex items-center justify-center text-[var(--ink-muted)] mb-4">
                <CalendarOff className="w-5 h-5" />
              </div>
              <p className="text-xs font-mono tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                No running events right now
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-1.5 max-w-sm">
                Check back soon or join our Discord channel for instant session alerts.
              </p>
            </div>
          )}
        </div>

        {/* Coming Soon */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-[0.18em] uppercase text-[var(--brand)]">
              <Calendar className="w-3.5 h-3.5" />
              <span>Coming Soon</span>
            </div>
            <a
              href={chapter.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--brand)] transition-colors"
            >
              Get notified on Discord <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {comingSoonEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comingSoonEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[var(--brand-soft)] text-[var(--brand)] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base md:text-lg font-semibold text-[var(--ink)]">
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
                className="inline-flex items-center gap-2 self-start sm:self-center shrink-0 px-4 py-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--bg-soft)] text-xs font-medium text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
              >
                Follow Updates <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function EventCard({ event, live = false }: { event: UpcomingEvent; live?: boolean }) {
  return (
    <div className="group rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] overflow-hidden flex flex-col hover:border-[var(--brand)] transition-colors">
      {event.posterUrl &&
        (event.rsvpUrl ? (
          <a
            href={event.rsvpUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open registration for ${event.title}`}
            className="relative block aspect-[16/10] w-full overflow-hidden bg-[var(--bg-soft)]"
          >
            <Image
              src={event.posterUrl}
              alt={event.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-soft)]">
            <Image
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
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
            {event.tag}
          </span>
          <span className="text-xs font-mono text-[var(--ink-muted)]">
            {live ? "Live · " : ""}
            {event.dateLabel}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-[var(--ink)] leading-snug">
          {event.title}
        </h3>
        <p className="text-sm text-[var(--ink-muted)] mt-2 leading-relaxed flex-1">
          {event.description}
        </p>

        {event.rsvpUrl && (
          <a
            href={event.rsvpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[var(--brand)] text-[var(--brand-ink)] text-xs font-medium hover:opacity-90 transition-opacity"
          >
            Register / RSVP <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
