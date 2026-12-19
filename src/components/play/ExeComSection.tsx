"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ChapterImage";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { execomGroups, type ExecomMember } from "@/lib/data";
import { memberSlug } from "@/lib/team";

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

const TILTS = [
  "-rotate-[1.2deg]",
  "rotate-[0.9deg]",
  "-rotate-[0.8deg]",
  "rotate-[1.1deg]",
];

const IG_BADGES: Record<string, string> = {
  "AI Interest Group Lead": "AI",
  "UI / UX IG Lead": "UI / UX",
  "Cyber Security IG Lead": "Cyber",
  "Web Interest Group Lead": "Web",
  "Entrepreneurship IG Lead": "Startup",
};

function WireHeader({
  title,
  count,
  scrollable = false,
}: {
  title: string;
  count: number;
  scrollable?: boolean;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-2.5">
        <h3 className="font-display text-[19px] font-black uppercase tracking-wide sm:text-[22px] text-[var(--ink)]">
          {title}
        </h3>
        <span className="font-word text-[13px] tabular-nums text-[var(--coral)]">
          {pad2(count)}
        </span>
        {scrollable && (
          <span className="ml-auto shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)] lg:hidden">
            Swipe &rarr;
          </span>
        )}
      </div>

      <div className="relative flex h-2 items-center" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)]" />
        <div className="lido-rope mx-1 flex-1" />
        <span className="h-2.5 w-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)]" />
      </div>
    </div>
  );
}

function LanyardClip() {
  return (
    <span
      className="absolute -top-[3px] z-10 h-4 w-2.5 rounded-b-sm border-2 border-[var(--ink)] bg-[var(--sun)] shadow-sm"
      aria-hidden="true"
    />
  );
}

type CardProps = {
  member: ExecomMember;
  index: number;
  tabIndex?: number;
  eager?: boolean;
};

function LeadershipCard({ member, index, tabIndex, eager }: CardProps) {
  const tilt = TILTS[index % TILTS.length];
  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        prefetch={false}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[245px] rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-3.5 text-left shadow-[5px_5px_0_var(--ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:shadow-[7px_7px_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[265px] ${tilt}`}
      >
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>
            <span className="normal-case">µ</span>LEARN CHN
          </span>
          <span className="font-word tabular-nums text-[var(--coral)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-soft)]">
          <Image
            src={member.thumbnail ?? member.image}
            alt={member.name}
            width={265}
            height={278}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span
            className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463] transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="mt-3.5 px-0.5">
          <h4 className="font-display text-[22px] font-black uppercase leading-none text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1.5 font-mono text-[11.5px] font-semibold text-[var(--brand)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

function LeadCard({ member, index, tabIndex, eager }: CardProps) {
  const tilt = TILTS[(index + 1) % TILTS.length];
  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        prefetch={false}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[212px] shrink-0 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-3 text-left shadow-[4px_4px_0_var(--ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:shadow-[6px_6px_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[228px] ${tilt}`}
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
          <span className="rounded-full border border-[#0B2463] bg-[var(--sun)] px-2.5 py-0.5 text-[9.5px] text-[#0B2463]">
            Lead
          </span>
          <span className="font-word tabular-nums text-[var(--ink-muted)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-soft)]">
          <Image
            src={member.thumbnail ?? member.image}
            alt={member.name}
            width={228}
            height={228}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex h-7 w-7 scale-90 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463] transition-all duration-300 group-hover:scale-105">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-3 px-0.5">
          <h4 className="font-display text-[20px] font-black uppercase leading-none text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--brand)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

function CoreHangingCard({ member, index, tabIndex, eager }: CardProps) {
  const tilt = TILTS[index % TILTS.length];
  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        prefetch={false}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[206px] shrink-0 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-3 text-left shadow-[4px_4px_0_var(--ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:shadow-[6px_6px_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[222px] ${tilt}`}
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>
            <span className="normal-case">µ</span>LEARN CHN
          </span>
          <span className="font-word tabular-nums text-[var(--coral)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-soft)]">
          <Image
            src={member.thumbnail ?? member.image}
            alt={member.name}
            width={222}
            height={222}
            loading={eager ? "eager" : "lazy"}
            className="h-full w-full object-cover saturate-[0.94] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] group-hover:saturate-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex h-7 w-7 scale-90 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463] transition-all duration-300 group-hover:scale-105">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-3 px-0.5">
          <h4 className="font-display text-[19px] font-black uppercase leading-none text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

function IgLeadCard({ member, index, tabIndex, eager }: CardProps) {
  const tilt = TILTS[(index + 2) % TILTS.length];
  const badge = IG_BADGES[member.role] ?? "IG";
  const badgeColor =
    index % 3 === 0
      ? "bg-[var(--coral)] text-white"
      : index % 3 === 1
        ? "bg-[var(--sun)] text-[#0B2463]"
        : "bg-[var(--mint)] text-[#0B2463]";

  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        prefetch={false}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[215px] shrink-0 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-3.5 text-left shadow-[4px_4px_0_var(--ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:shadow-[6px_6px_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[228px] ${tilt}`}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className={`rounded-full border border-[#0B2463] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${badgeColor}`}>
            {badge}
          </span>
          <span className="font-word text-[11px] tabular-nums text-[var(--ink-muted)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative mx-auto w-full">
          <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--bg-soft)] transition-colors duration-300">
            <Image
              src={member.thumbnail ?? member.image}
              alt={member.name}
              width={200}
              height={200}
              loading={eager ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-1 group-hover:scale-[1.09]"
            />
          </div>
          <span
            className="pointer-events-none absolute bottom-1 right-1 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463] transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="mt-3.5 text-center">
          <h4 className="font-display text-[20px] font-black uppercase leading-none text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

function MemberRow({ title, members, Card, right = false, running, staticOnDesktop = false, preload = false }: {
  title: string;
  members: ExecomMember[];
  Card: React.ComponentType<CardProps>;
  right?: boolean;
  running: boolean;
  staticOnDesktop?: boolean;
  preload?: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const previousWidth = useRef(0);
  const revealedRef = useRef(false);

  useEffect(() => {
    const row = scroller.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const isStatic = () => staticOnDesktop && desktop.matches;
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    let width = previousWidth.current;
    let position = row.scrollLeft;
    let previous = 0;
    let frame = 0;
    let visible = false;
    let hovered = false;
    let touching = false;
    let focused = false;
    let resumeAt = 0;

    // A native scroll container lets swipes and keyboard focus use browser scrolling.
    // Keep the subpixel remainder so slow motion also works at high refresh rates.
    function tick(now: number) {
      const elapsed = Math.min(50, now - previous);
      previous = now;
      const actual = row.scrollLeft;
      if (Math.abs(actual - position) > 1) {
        position = actual;
        resumeAt = now + 1200;
      }
      if (!touching && !hovered && now >= resumeAt && width && !focused) {
        position += (right ? -1 : 1) * elapsed * 0.038;
        if (position < width * 0.5) position += width;
        if (position >= width * 1.5) position -= width;
        row.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (isStatic()) {
        row.scrollLeft = 0;
        return;
      }
      if (!visible || !running || reduced.matches || document.hidden) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function measure() {
      if (isStatic()) {
        previousWidth.current = width = 0;
        row.scrollLeft = 0;
        return;
      }
      const first = row.firstElementChild as HTMLElement;
      const size = first.offsetWidth;
      if (!size || size === width) return;
      previousWidth.current = width = size;
      // Start on the middle copy. With reduced motion only that copy is displayed.
      position = width;
      row.scrollLeft = position;
    }

    const onBreakpoint = () => {
      measure();
      sync();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(row.firstElementChild!);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(row);

    const revealObserver = !revealedRef.current
      ? new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              revealedRef.current = true;
              row.dataset.revealed = "true";
              revealObserver?.disconnect();
            }
          },
          { threshold: 0.08 }
        )
      : null;
    revealObserver?.observe(row);
    row.addEventListener("focusin", e => { focused = (e.target as HTMLElement).matches(":focus-visible"); }, options);
    row.addEventListener("focusout", () => { focused = false; }, options);
    row.addEventListener("pointermove", e => {
      hovered = e.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches;
    }, options);
    row.addEventListener("pointerleave", () => { hovered = false; }, options);
    row.addEventListener("touchstart", () => { hovered = false; touching = true; }, options);
    const release = () => {
      touching = false;
      resumeAt = performance.now() + 1500;
    };
    row.addEventListener("touchend", release, options);
    row.addEventListener("touchcancel", release, options);
    document.addEventListener("visibilitychange", sync, options);
    reduced.addEventListener("change", sync, options);
    desktop.addEventListener("change", onBreakpoint, options);
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      observer.disconnect();
      revealObserver?.disconnect();
      resize.disconnect();
    };
  }, [right, running, staticOnDesktop]);

  return (
    <div>
      <WireHeader title={title} count={members.length} scrollable />
      <div
        ref={scroller}
        data-revealed={revealedRef.current ? "true" : "false"}
        className={staticOnDesktop ? "execom-marquee-group execom-static-desktop" : "execom-marquee-group"}
        role="region"
        aria-label={title}
      >
        {Array.from({ length: members.length === 3 ? 4 : 3 }, (_, copy) => (
          <div className="team-row" key={copy} aria-hidden={copy !== 1}>
            {members.map((member, index) => (
              <Card key={member.name} member={member} index={index} tabIndex={copy !== 1 ? -1 : undefined} eager={preload} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExeComSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [marqueeRunning, setMarqueeRunning] = useState(true);
  const [preloadImages, setPreloadImages] = useState(false);
  const { leadership, leads, core, igLeads } = execomGroups;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const preloaded: HTMLImageElement[] = [];
    const triggerPreload = () => {
      setPreloadImages(true);
      const seen = new Set<string>();
      for (const group of [leadership, leads, core, igLeads]) {
        for (const member of group) {
          const src = member.thumbnail;
          if (!src || seen.has(src)) continue;
          seen.add(src);
          const img = new window.Image();
          img.src = src;
          img.decode?.().catch(() => {});
          preloaded.push(img);
        }
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 600) {
          observer.disconnect();
          triggerPreload();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      preloaded.length = 0;
    };
  }, [leadership, leads, core, igLeads]);

  return (
    <section
      ref={sectionRef}
      id="team"
      className="mobile-section lido-tile-bg relative border-t-2 border-[var(--ink)] bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mb-7 flex flex-col gap-4 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3.5 py-1 text-[#0B2463] shadow-[2px_2px_0_var(--ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--coral)]" aria-hidden="true" />
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]">
                <span className="hidden sm:inline">Lifeguards &amp; </span>Crew · <span className="normal-case">µ</span>Learn CHN
              </p>
            </div>
            <h2 className="font-display text-[clamp(38px,5.4vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
              Meet the <span className="text-[var(--brand)]">ExeCom.</span>
            </h2>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="text-left lg:text-right">
              <p className="text-[13px] text-[var(--ink-muted)]">
                Tap a pass to meet a member.
              </p>
              <Link
                href="/#connect"
                className="mt-0.5 inline-block font-mono text-[12.5px] font-bold text-[var(--ink)] underline decoration-[var(--coral)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--coral)]"
              >
                Contact the chapter
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMarqueeRunning((v) => !v)}
              aria-label={
                marqueeRunning ? "Pause team scroll" : "Resume team scroll"
              }
              title={marqueeRunning ? "Pause team scroll" : "Resume team scroll"}
              className="team-scroll-toggle hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl motion-safe:inline-flex border-2 border-[var(--ink)] bg-[var(--sun)] text-[#0B2463] shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              {marqueeRunning ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-8 lg:space-y-14">
          <div className="space-y-6 rounded-[1.5rem] border-2 border-[var(--ink)] bg-[var(--bg)] p-3 shadow-[5px_5px_0_var(--ink)] sm:rounded-[2rem] sm:p-6 lg:space-y-12 lg:p-8">
            <MemberRow title="Chapter leadership" members={leadership} Card={LeadershipCard} running={marqueeRunning} right staticOnDesktop={leadership.length <= 3} preload={preloadImages} />
            <MemberRow title="Core team leads" members={leads} Card={LeadCard} running={marqueeRunning} preload={preloadImages} />
          </div>
          <MemberRow title="Core team" members={core} Card={CoreHangingCard} running={marqueeRunning} right preload={preloadImages} />
          <MemberRow title="Interest group leads" members={igLeads} Card={IgLeadCard} running={marqueeRunning} preload={preloadImages} />
        </div>
      </div>
    </section>
  );
}
