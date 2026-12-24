import { cache } from "react";
import { getPortalEvents } from "@/lib/portal";
import type { Metadata } from "next";
import EventPoster from "@/components/EventPoster";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer } from "@/components/Footer";
import { chapter } from "@/lib/data";
import {
  mergeArchive,
  getEventMonthName,
  getEventNeighbors,
  getRelatedEvents,
} from "@/lib/events";

// Metadata and page content share one dashboard request per render.
const getArchive = cache(async () => {
  const schedule = await getPortalEvents();
  return { events: mergeArchive(schedule?.past), unavailable: !schedule };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { events, unavailable } = await getArchive();
  const event = events.find(entry => entry.slug === slug);
  if (!event) return {
    title: unavailable ? "Event temporarily unavailable | µLearn CHN" : "Event not found | µLearn CHN",
    robots: { index: false },
  };

  const title = `${event.title} — ${event.year} | µLearn CHN`;
  return {
    title,
    description: event.description,
    openGraph: {
      title,
      description: event.description,
      images: [{ url: event.image, alt: event.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: event.description,
      images: [event.image],
    },
  };
}

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { events, unavailable } = await getArchive();
  const event = events.find(entry => entry.slug === slug);
  if (!event && unavailable) {
    return (
      <main className="min-h-screen bg-[var(--bg)] px-5 py-24 text-center text-[var(--ink)]">
        <h1 className="font-display text-4xl font-black uppercase">Event temporarily unavailable</h1>
        <p className="mt-3">We couldn&apos;t load the event details. Please try again.</p>
        <form method="get" className="mt-6">
          <button className="rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-5 py-3 font-bold text-[#0B2463]">Try again</button>
          <Link href="/#events" className="ml-5 font-bold underline">All events</Link>
        </form>
      </main>
    );
  }
  if (!event) notFound();

  const monthName = getEventMonthName(event);
  const { previous, next } = getEventNeighbors(events, event.slug);
  const related = getRelatedEvents(events, event, 3);
  const position = events.findIndex((entry) => entry.slug === event.slug) + 1;
  const total = events.length;

  const facts = [
    {
      label: "Date",
      value: `${monthName} ${event.date}`,
      hint: event.year,
      icon: CalendarDays,
    },
    { label: "Format", value: event.format, hint: "Chapter programme", icon: Sparkles },
    { label: "Venue", value: event.venue, hint: "µLearn CHN", icon: MapPin },
    { label: "Audience", value: event.audience, hint: "Who it was for", icon: Users },
  ].filter(fact => fact.value);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    image: event.image,
    startDate: event.startDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: !event.venue ? undefined :
      event.venue === "Online"
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
    location: !event.venue ? undefined :
      event.venue === "Online"
        ? {
            "@type": "VirtualLocation",
            url: chapter.instagramUrl,
          }
        : {
            "@type": "Place",
            name: chapter.name,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Chengannur",
              addressRegion: "Kerala",
              addressCountry: "IN",
            },
          },
    organizer: {
      "@type": "Organization",
      name: chapter.fullName,
      url: "https://mulearn.org",
    },
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ScrollProgress />
      <Navbar />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-28 right-[-10%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16)_0%,transparent_68%)] blur-2xl" />
        <div className="absolute top-[42%] left-[-12%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.1)_0%,transparent_70%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.32]"
          style={{
            backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            maskImage:
              "radial-gradient(ellipse 72% 58% at 50% 20%, black 25%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 72% 58% at 50% 20%, black 25%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-[var(--ink-muted)]"
        >
          <Link href="/" className="transition-colors hover:text-[var(--brand)]">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link
            href="/#events"
            className="transition-colors hover:text-[var(--brand)]"
          >
            Events
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-[var(--ink)]">{event.title}</span>
        </nav>

        {/* Hero */}
        <section className="mt-8 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-16">
          <div className="order-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)] shadow-[0_4px_16px_rgba(18,19,26,0.04)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                {event.year}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-soft)] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                {event.format}
              </span>
              <span className="text-[11px] font-medium tabular-nums text-[var(--ink-muted)]">
                {pad2(position)} / {pad2(total)}
              </span>
            </div>

            <h1 className="mt-6 [overflow-wrap:anywhere] font-display text-[clamp(40px,5.8vw,74px)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
              {event.title}
            </h1>
            <p className="mt-5 max-w-[620px] text-[15px] leading-[1.85] text-[var(--ink-muted)] sm:text-[16px]">
              {event.description}
            </p>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                  <CalendarDays className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    When
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] font-semibold text-[var(--ink)]">
                    {monthName} {event.date} &middot; {event.calendarYear}
                  </span>
                </span>
              </div>
              {event.venue && (
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Where
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] font-semibold text-[var(--ink)]">
                      {event.venue}
                    </span>
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={chapter.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(46,133,254,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                Join µLearn
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/#events"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-3.5 text-[13px] font-semibold text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:text-[var(--brand)]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                All events
              </Link>
            </div>
          </div>

          {/* Poster card */}
          <div className="order-2 mx-auto w-full max-w-[360px] sm:max-w-[440px] lg:mx-0 lg:max-w-[480px] lg:justify-self-end">
            <div className="relative pt-3">
              <span
                className="absolute left-1/2 -top-[3px] z-10 h-5 w-3 -translate-x-1/2 rounded-b-sm border border-[var(--line-strong)] bg-[var(--bg-elev)] shadow-sm"
                aria-hidden="true"
              />
              <div className="group relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--bg-elev)] p-4 shadow-[0_20px_50px_rgba(18,19,26,0.1)]">
                <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  <span>
                    <span className="normal-case">µ</span>LEARN CHN
                  </span>
                  <span className="font-display tabular-nums text-[var(--brand)]">
                    {event.year}
                  </span>
                </div>

                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)]">
                  <EventPoster
                    src={event.image}
                    alt={event.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 92vw, 480px"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
                    {event.format}
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-4 px-1 pb-1">
                  <div className="min-w-0">
                    <p className="truncate font-display text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {event.title}
                    </p>
                    <p className="mt-1 truncate text-[12px] font-medium text-[var(--brand)]">
                      {monthName} {event.date} &middot; {event.calendarYear}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                    Archive
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story + facts */}
        <section className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          {event.context && <div className="space-y-4">
            <article className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  What this event was
                </h2>
                <Sparkles className="h-4 w-4 text-[var(--brand)]" />
              </div>
              <p className="mt-3 text-[14px] leading-[1.85] text-[var(--ink-muted)]">
                {event.context}
              </p>
              <p className="mt-3 text-[14px] leading-[1.85] text-[var(--ink-muted)]">
                Like every µLearn CHN programme, the goal was simple: give
                students a room to try things, a reason to finish, and people to
                learn alongside. The work continued long after the session ended
                — in project folders, Discord threads, and the next idea someone
                decided to build.
              </p>
            </article>

            <article className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Inside the session
              </h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {event.focus.map((point, index) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4"
                  >
                    <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--brand)]">
                      {pad2(index + 1)}
                    </span>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>}

          <div className={event.context ? "space-y-4" : "grid gap-4 lg:col-span-2 lg:grid-cols-2"}>
            <article className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                At a glance
              </h2>
              <dl className="mt-4 space-y-3">
                {facts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="flex items-center gap-2.5 text-[12px] text-[var(--ink-muted)]">
                        <Icon className="h-3.5 w-3.5 text-[var(--brand)]" />
                        {fact.label}
                      </dt>
                      <dd className="max-w-[62%] text-right">
                        <span className="block text-[12.5px] font-semibold text-[var(--ink)]">
                          {fact.value}
                        </span>
                        <span className="mt-0.5 block text-[10px] text-[var(--ink-muted)]">
                          {fact.hint}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </article>

            <article className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16),transparent_70%)] blur-2xl"
                aria-hidden="true"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                The chapter
              </p>
              <h2 className="mt-2 font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                µLearn {chapter.code}
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                {chapter.fullName}
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                Want the next event in your feed? Join the community and keep
                building with us.
              </p>
              <a
                href={chapter.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--brand)] transition-colors hover:text-[var(--brand-ink)]"
              >
                Join the Discord
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </article>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">
                  More from the archive
                </p>
                <h2 className="mt-2 font-display text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.03em] text-[var(--ink)]">
                  Keep exploring {event.year}.
                </h2>
              </div>
              <Link
                href="/#events"
                className="group inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--brand)] transition-colors hover:text-[var(--brand-ink)]"
              >
                View all events
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/events/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-[0_6px_24px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(46,133,254,0.28)] hover:shadow-[0_18px_40px_rgba(18,19,26,0.08)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-soft)]">
                    <EventPoster
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink)]">
                      {item.format}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--brand)]">
                      <CalendarDays className="h-3.5 w-3.5" />
                      <span>
                        {item.month} {item.date} &middot; {item.year}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-[18px] leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[13px] leading-[1.7] text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--brand)]">
                      Read the story
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / next */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {[
            { label: "Previous event", entry: previous, align: "left" as const },
            { label: "Next event", entry: next, align: "right" as const },
          ].map((item) =>
            item.entry ? (
              <Link
                key={item.label}
                href={`/events/${item.entry.slug}`}
                className={`group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4 shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] ${
                  item.align === "right" ? "sm:flex-row-reverse sm:text-right" : ""
                }`}
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]">
                  <EventPoster
                    src={item.entry.image}
                    alt={item.entry.title}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-1 truncate text-[13px] font-semibold text-[var(--ink)]">
                    {item.entry.title}
                  </p>
                  <p className="truncate text-[11px] text-[var(--brand)]">
                    {item.entry.month} {item.entry.date} &middot; {item.entry.year}
                  </p>
                </div>
                {item.align === "left" ? (
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-[var(--brand)]" />
                ) : (
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
                )}
              </Link>
            ) : (
              <div
                key={item.label}
                className="hidden rounded-2xl border border-dashed border-[var(--line)] p-4 sm:block"
              />
            )
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
