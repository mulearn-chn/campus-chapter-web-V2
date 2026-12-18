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
    bg: "bg-[var(--sun)] text-[#0B2463]",
  },
  {
    icon: GraduationCap,
    title: "Mentored by IG leads",
    copy: "Senior peers review your work, unblock you early, and keep the momentum honest.",
    tag: "Guided growth",
    bg: "bg-[var(--coral)] text-white",
  },
  {
    icon: Presentation,
    title: "Build in public",
    copy: "Ship projects, demo what you learned, and get feedback from the chapter.",
    tag: "Real outcomes",
    bg: "bg-[var(--mint)] text-[#0B2463]",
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
      className="mobile-section lido-tile-bg relative border-t-2 border-[var(--ink)] bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header */}
        <div className="mb-12 grid items-start gap-8 sm:mb-14 lg:grid-cols-[0.44fr_0.56fr] lg:gap-16">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3.5 py-1 text-[#0B2463] shadow-[2px_2px_0_var(--ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--coral)]" aria-hidden="true" />
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]">
                5 Swim Lanes · Interest Groups
              </p>
            </div>
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
              Find your track.
              <br />
              Learn with your{" "}
              <span className="text-[var(--brand)]">people.</span>
            </h2>
          </div>

          <div className="lg:pt-10">
            <p className="max-w-[640px] text-[15px] leading-[1.85] text-[var(--ink-muted)] sm:text-[17px]">
              Interest Groups and Learning Circles are focused peer tracks for
              practising a skill together. Pick a domain, meet your lead, and
              build real projects with students who are learning the same thing.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                { value: "05", label: "tracks" },
                { value: "4–6", label: "per circle" },
                { value: "Weekly", label: "rhythm" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="inline-flex items-baseline gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-4 py-1.5 shadow-[3px_3px_0_var(--ink)]"
                >
                  <span className="font-word text-[13px] text-[var(--ink)]">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky scroll-locked Interactive explorer */}
        <div ref={scrollStageRef} className="lg:min-h-[220vh]">
          <div className="lg:sticky lg:top-24 rounded-[2rem] border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-2.5 shadow-[7px_7px_0_var(--ink)] sm:p-3">
            <div className="grid gap-3 lg:grid-cols-[0.42fr_0.58fr]">
              {/* Track selector */}
              <div className="p-2 sm:p-3 flex flex-col justify-between">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 px-1">
                    <p className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                      <Compass className="h-3.5 w-3.5 text-[var(--coral)]" />
                      Choose a track
                    </p>
                    <div className="hidden lg:flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--brand)]">
                        0{activeIndex + 1}/0{interestGroups.length}
                      </span>
                      <span className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--line)]">
                        <motion.span
                          className="block h-full w-full origin-left rounded-full bg-[var(--coral)]"
                          style={{ scaleX: smoothProgress }}
                        />
                      </span>
                    </div>
                  </div>

                  {/* Mobile segmented swim-lane pills */}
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
                          className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-[12.5px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                            isActive
                              ? "border-[#0B2463] bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463]"
                              : "border-[var(--ink)] bg-[var(--bg-soft)] text-[var(--ink)]"
                          }`}
                        >
                          <GroupIcon icon={group.icon} className="h-3.5 w-3.5" />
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
                              className="absolute inset-0 rounded-2xl border-2 border-[#0B2463] bg-[var(--sun)] shadow-[3px_3px_0_#0B2463]"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 transition-colors duration-300 ${
                              isActive
                                ? "border-[#0B2463] bg-[#0B2463] text-[var(--sun)]"
                                : "border-[var(--ink)] bg-[var(--bg-soft)] text-[var(--ink)]"
                            }`}
                          >
                            <GroupIcon
                              icon={group.icon}
                              className="h-[18px] w-[18px]"
                            />
                          </span>
                          <span className="relative z-10 min-w-0">
                            <span className="flex items-center gap-2">
                              <span className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] ${isActive ? "text-[#0B2463]/75" : "text-[var(--ink-muted)]"}`}>
                                {group.code}
                              </span>
                              <span className={`font-word text-[10px] tabular-nums ${isActive ? "text-[#0B2463]" : "text-[var(--coral)]"}`}>
                                0{index + 1}
                              </span>
                            </span>
                            <span className={`mt-0.5 block truncate text-[13.5px] font-bold ${isActive ? "text-[#0B2463]" : "text-[var(--ink)]"}`}>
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
                className="relative overflow-hidden rounded-[1.5rem] border-2 border-[#0B2463] bg-[#1B5FD0] p-4 text-[#F7F1E3] sm:p-7"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(11,36,99,.45) 0 2px, transparent 2px 64px), repeating-linear-gradient(90deg, rgba(11,36,99,.45) 0 2px, transparent 2px 64px)",
                  }}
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
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463] shadow-[3px_3px_0_#0B2463] sm:h-12 sm:w-12">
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
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[#F7F1E3] text-[#0B2463]"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <span className="px-1 font-mono text-[11px] font-bold tabular-nums text-[var(--sun)]">
                            0{activeIndex + 1}/0{interestGroups.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => stepTrack(1)}
                            aria-label="Next track"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[#F7F1E3] text-[#0B2463]"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="hidden text-right lg:block">
                          <p className="font-word text-[26px] leading-none tabular-nums text-[var(--sun)]">
                            0{activeIndex + 1}
                          </p>
                          <p className="mt-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#F7F1E3]/75">
                            of 0{interestGroups.length}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--sun)]">
                      {activeGroup.code}
                    </p>
                    <h3 className="mt-1.5 font-display text-[clamp(30px,3.8vw,46px)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-[#F7F1E3]">
                      {activeGroup.title}
                    </h3>
                    <p className="mt-3 max-w-[460px] text-[14px] leading-[1.75] text-[#F7F1E3]/90">
                      {activeGroup.description}
                    </p>

                    {activeLead && (
                      <Link
                        href={`/team/${activeLead.slug}`}
                        className="group mt-5 flex items-center gap-3.5 rounded-2xl border-2 border-[#0B2463] bg-[#F7F1E3] p-3 text-[#0B2463] shadow-[4px_4px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)]"
                      >
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#0B2463] bg-[var(--bg-soft)]">
                          <Image
                            src={activeLead.member.image}
                            alt={activeLead.member.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="44px"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#3A4D7C]">
                            Circle lead
                          </span>
                          <span className="mt-0.5 block truncate text-[14px] font-bold text-[#0B2463]">
                            {activeLead.member.name}
                          </span>
                          <span className="block truncate font-mono text-[10.5px] font-semibold text-[#1B5FD0]">
                            {activeLead.member.role}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0B2463] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                      <a
                        href={chapter.discordUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] px-4 py-3 text-[12px] font-bold text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white sm:py-2.5"
                      >
                        Join the circle
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      <a
                        href="https://app.mulearn.org/dashboard/search"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0B2463] bg-[#F7F1E3] px-4 py-3 text-[12px] font-bold text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--mint)] sm:py-2.5"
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

        {/* How circles work — compact list on mobile, 3 cards on tablet/desktop */}
        <div className="mt-6 divide-y-2 divide-[var(--line)] rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] shadow-[5px_5px_0_var(--ink)] sm:hidden">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-start gap-3.5 p-4">
                <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#0B2463] ${pillar.bg}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[20px] font-black uppercase leading-none text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <span className="font-word text-[11px] tabular-nums text-[var(--coral)]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                    {pillar.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 hidden gap-5 sm:grid sm:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-5 shadow-[5px_5px_0_var(--ink)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--ink)] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0B2463] transition-transform duration-300 group-hover:scale-105 ${pillar.bg}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-word text-[13px] tabular-nums text-[var(--ink-muted)]">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--coral)]">
                  {pillar.tag}
                </p>
                <h3 className="mt-1.5 font-display text-[26px] font-black uppercase leading-none text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.7] text-[var(--ink-muted)]">
                  {pillar.copy}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-6 flex flex-col gap-4 rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-5 shadow-[5px_5px_0_var(--ink)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-[20px] font-black uppercase tracking-wide text-[var(--ink)]">
                Not sure which track fits?
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                Ask the chapter on Discord — we&apos;ll help you find the right
                circle or start one with your friends.
              </p>
            </div>
          </div>
          <a
            href={chapter.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] px-5 py-3 text-[12.5px] font-bold text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white"
          >
            Ask CHN about interest groups
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
