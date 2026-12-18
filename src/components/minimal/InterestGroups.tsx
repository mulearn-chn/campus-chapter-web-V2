"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  GraduationCap,
  PenTool,
  Presentation,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { chapter, interestGroups, type InterestGroupItem } from "@/lib/data";
import { getTeamMemberByName } from "@/lib/team";

function GroupIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: InterestGroupItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "ai":
      return <BrainCircuit className={className} />;
    case "design":
      return <PenTool className={className} />;
    case "cyber":
      return <ShieldCheck className={className} />;
    case "web":
      return <Code2 className={className} />;
    case "startup":
      return <Rocket className={className} />;
  }
}

const MOBILE_LABELS: Record<InterestGroupItem["icon"], string> = {
  ai: "AI",
  design: "UI / UX",
  cyber: "Security",
  web: "Web Dev",
  startup: "Startups",
};

const PILLARS = [
  {
    icon: Users,
    title: "Small peer circles",
    copy: "4–6 students learning the same track, meeting every week and building together.",
    tag: "Learn together",
  },
  {
    icon: GraduationCap,
    title: "Mentored by IG leads",
    copy: "Senior peers review your work, unblock you early, and keep the momentum honest.",
    tag: "Guided growth",
  },
  {
    icon: Presentation,
    title: "Build in public",
    copy: "Ship projects, demo what you learned, and get feedback from the chapter.",
    tag: "Real outcomes",
  },
];

export function InterestGroups() {
  const scrollStageRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [activeCode, setActiveCode] = useState(interestGroups[0].code);

  const { scrollYProgress } = useScroll({
    target: scrollStageRef,
    offset: ["start 88px", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const count = interestGroups.length;
    if (count === 0) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * count);
    const nextGroup = interestGroups[nextIdx];
    if (nextGroup) {
      setActiveCode((prev) => (prev === nextGroup.code ? prev : nextGroup.code));
    }
  });

  const activeGroup =
    interestGroups.find((group) => group.code === activeCode) ??
    interestGroups[0];
  const activeLead = getTeamMemberByName(activeGroup.lead);
  const activeIndex = interestGroups.findIndex(
    (group) => group.code === activeGroup.code
  );

  const handleSelectTrack = (code: string, index: number) => {
    setActiveCode(code);
    const stageEl = scrollStageRef.current;
    if (!stageEl || window.innerWidth < 1024) return;

    const rect = stageEl.getBoundingClientRect();
    const stageTop = window.scrollY + rect.top - 88;
    const scrollable = Math.max(0, stageEl.offsetHeight - window.innerHeight + 88);
    if (scrollable <= 0) return;

    const targetFraction = (index + 0.12) / interestGroups.length;
    window.scrollTo({
      top: stageTop + scrollable * Math.min(0.98, targetFraction),
      behavior: "smooth",
    });
  };

  const stepTrack = (delta: 1 | -1) => {
    const nextIdx =
      (activeIndex + delta + interestGroups.length) % interestGroups.length;
    const next = interestGroups[nextIdx];
    if (next) handleSelectTrack(next.code, nextIdx);
  };

  return (
    <section
      id="interest-groups"
      className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header */}
        <div className="mb-8 grid items-start gap-5 sm:mb-14 sm:gap-8 lg:grid-cols-[0.44fr_0.56fr] lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--brand)]">
                Interest groups
              </p>
            </div>
            <h2 className="font-display text-[clamp(32px,4.6vw,58px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Find your track.
              <br className="hidden sm:block" />
              <span className="hidden sm:inline">Learn with your{" "}</span><span className="sm:hidden">With your{" "}</span>
              <span className="text-[var(--brand)]">people.</span>
            </h2>
          </div>

          <div className="lg:pt-10">
            <p className="max-w-[640px] text-[14px] leading-7 text-[var(--ink-muted)] sm:text-[17px] sm:leading-[1.9]">
              Interest Groups and Learning Circles are focused peer tracks for
              practising a skill together. Pick a domain, meet your lead, and
              build real projects with students who are learning the same thing.
            </p>

            <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
              {[
                { value: "05", label: "tracks" },
                { value: "4–6", label: "per circle" },
                { value: "Weekly", label: "rhythm" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-2.5 py-1.5 sm:gap-2 sm:px-3.5 sm:py-2"
                >
                  <span className="font-display text-[13px] font-semibold text-[var(--ink)]">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky scroll-locked Interactive explorer */}
        <div ref={scrollStageRef} className="lg:min-h-[220vh]">
          <div className="lg:sticky lg:top-24 rounded-[2rem] border border-[var(--line)] bg-[var(--bg-elev)] p-2 shadow-[var(--shadow)] sm:p-2.5">
            <div className="grid gap-2 lg:grid-cols-[0.42fr_0.58fr]">
              {/* Track selector */}
              <div className="p-2 sm:p-3 flex flex-col justify-between">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 px-1">
                    <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                      <Compass className="h-3.5 w-3.5 text-[var(--brand)]" />
                      Choose a track
                    </p>
                    <div className="hidden lg:flex items-center gap-2">
                      <span className="font-display text-[10px] font-semibold tabular-nums text-[var(--brand)]">
                        0{activeIndex + 1}/0{interestGroups.length}
                      </span>
                      <span className="h-1 w-14 overflow-hidden rounded-full bg-[var(--line)]">
                        <motion.span
                          className="block h-full w-full origin-left rounded-full bg-[var(--brand)]"
                          style={{ scaleX: smoothProgress }}
                        />
                      </span>
                    </div>
                  </div>

                  {/* Mobile segmented pills (all 5 tracks visible without truncation or orphan grid box) */}
                  <div
                    role="tablist"
                    aria-label="Interest groups"
                    className="flex flex-wrap gap-2 lg:hidden"
                  >
                    {interestGroups.map((group, index) => {
                      const isActive = group.code === activeGroup.code;
                      return (
                        <button
                          key={group.code}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`ig-panel-${group.code}`}
                          onClick={() => handleSelectTrack(group.code, index)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                            isActive
                              ? "border-[var(--brand)] bg-[var(--brand)] text-white shadow-[0_6px_16px_rgba(46,133,254,0.22)]"
                              : "border-[var(--line)] bg-[var(--bg-soft)] text-[var(--ink)] hover:border-[var(--line-strong)]"
                          }`}
                        >
                          <GroupIcon
                            icon={group.icon}
                            className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-[var(--brand)]"}`}
                          />
                          <span>{MOBILE_LABELS[group.icon]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Desktop vertical track rail */}
                  <div
                    role="tablist"
                    aria-label="Interest groups"
                    className="hidden lg:flex lg:flex-col lg:gap-1"
                  >
                    {interestGroups.map((group, index) => {
                      const isActive = group.code === activeGroup.code;
                      return (
                        <button
                          key={group.code}
                          type="button"
                          role="tab"
                          id={`ig-tab-${group.code}`}
                          aria-selected={isActive}
                          aria-controls={`ig-panel-${group.code}`}
                          onClick={() => handleSelectTrack(group.code, index)}
                          className="relative flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                        >
                          {isActive && (
                            <motion.span
                              layoutId="ig-active-track"
                              className="absolute inset-0 rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-soft)]"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                              isActive
                                ? "bg-[var(--brand)] text-white shadow-[0_6px_16px_rgba(46,133,254,0.24)]"
                                : "bg-[var(--brand-soft)] text-[var(--brand)]"
                            }`}
                          >
                            <GroupIcon
                              icon={group.icon}
                              className="h-[18px] w-[18px]"
                            />
                          </span>
                          <span className="relative z-10 min-w-0">
                            <span className="flex items-center gap-2">
                              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                                {group.code}
                              </span>
                              <span className="font-display text-[9px] font-semibold tabular-nums text-[var(--brand)]">
                                0{index + 1}
                              </span>
                            </span>
                            <span className="mt-0.5 block truncate text-[13px] font-semibold text-[var(--ink)]">
                              {group.title}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active track detail */}
              <div
                id={`ig-panel-${activeGroup.code}`}
                role="tabpanel"
                aria-labelledby={`ig-tab-${activeGroup.code}`}
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  const startX = touchStartXRef.current;
                  touchStartXRef.current = null;
                  const endX = e.changedTouches[0]?.clientX;
                  if (startX === null || endX === undefined) return;
                  const dx = endX - startX;
                  if (Math.abs(dx) >= 42) stepTrack(dx < 0 ? 1 : -1);
                }}
                className="relative overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--bg-soft)] p-4 sm:rounded-[1.6rem] sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16),transparent_70%)] blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-32 -left-20 h-56 w-56 rounded-full border-[32px] border-[var(--line)]"
                  aria-hidden="true"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGroup.code}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand)] text-white shadow-[0_10px_24px_rgba(46,133,254,0.24)] sm:h-12 sm:w-12">
                        <GroupIcon
                          icon={activeGroup.icon}
                          className="h-5 w-5"
                        />
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 lg:hidden">
                          <button
                            type="button"
                            onClick={() => stepTrack(-1)}
                            aria-label="Previous track"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <span className="px-1 font-display text-[12px] font-semibold tabular-nums text-[var(--ink)]">
                            0{activeIndex + 1}/0{interestGroups.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => stepTrack(1)}
                            aria-label="Next track"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="hidden text-right lg:block">
                          <p className="font-display text-[22px] font-semibold leading-none tabular-nums text-[var(--ink)]">
                            0{activeIndex + 1}
                          </p>
                          <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                            of 0{interestGroups.length}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                      {activeGroup.code}
                    </p>
                    <h3 className="mt-1.5 font-display text-[clamp(24px,3.2vw,36px)] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
                      {activeGroup.title}
                    </h3>
                    <p className="mt-3 max-w-[460px] text-[13.5px] leading-[1.8] text-[var(--ink-muted)]">
                      {activeGroup.description}
                    </p>

                    {activeLead && (
                      <Link
                        href={`/team/${activeLead.slug}`}
                        className="group mt-5 flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:shadow-[var(--shadow)]"
                      >
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--bg-soft)]">
                          <Image
                            src={activeLead.member.image}
                            alt={activeLead.member.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="44px"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                            Circle lead
                          </span>
                          <span className="mt-0.5 block truncate text-[13px] font-semibold text-[var(--ink)]">
                            {activeLead.member.name}
                          </span>
                          <span className="block truncate text-[10.5px] text-[var(--brand)]">
                            {activeLead.member.role}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--brand)] opacity-100 transition-all duration-300 lg:opacity-0 lg:group-hover:-translate-y-0.5 lg:group-hover:translate-x-0.5 lg:group-hover:opacity-100 lg:group-focus-visible:-translate-y-0.5 lg:group-focus-visible:translate-x-0.5 lg:group-focus-visible:opacity-100" />
                      </Link>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                      <a
                        href={chapter.discordUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-4 py-3 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(46,133,254,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:py-2.5"
                      >
                        Join the circle
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      <a
                        href="https://app.mulearn.org/dashboard/search"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-3 text-[12px] font-semibold text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:text-[var(--brand)] sm:py-2.5"
                      >
                        Browse <span className="normal-case">µ</span>Learn circles
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* How circles work — compact rows on mobile, 3 cards on tablet/desktop */}
        <div className="mt-4 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] sm:hidden">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3.5 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[14px] font-semibold text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <span className="font-display text-[10px] font-semibold tabular-nums text-[var(--brand)]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                    {pillar.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 hidden gap-3 sm:grid sm:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line-strong)] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--brand)]">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {pillar.tag}
                </p>
                <h3 className="mt-1.5 font-display text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.75] text-[var(--ink-muted)]">
                  {pillar.copy}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-5 flex flex-col gap-4 rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-[var(--ink)]">
                Not sure which track fits?
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                Ask the chapter on Discord — we&apos;ll help you find the right
                circle or start one with your friends.
              </p>
            </div>
          </div>
          <a
            href={chapter.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-5 py-3 text-[12px] font-semibold text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:text-[var(--brand)]"
          >
            Ask CHN about interest groups
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
