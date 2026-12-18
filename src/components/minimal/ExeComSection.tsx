"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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

function WireHeader({ title, count }: { title: string; count: number }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-2.5">
        <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
          {title}
        </h3>
        <span className="font-display text-[12px] font-semibold tabular-nums text-[var(--brand)]">
          {pad2(count)}
        </span>
      </div>

      <div className="relative flex h-1.5 items-center" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full border border-[var(--brand)] bg-[var(--bg-elev)]" />
        <span className="h-px flex-1 bg-[var(--line-strong)]" />
        <span className="h-1.5 w-1.5 rounded-full border border-[var(--brand)] bg-[var(--bg-elev)]" />
      </div>
    </div>
  );
}

function LanyardClip() {
  return (
    <span
      className="absolute -top-[3px] z-10 h-4 w-2 rounded-b-sm border border-[var(--line-strong)] bg-[var(--bg-elev)] shadow-sm"
      aria-hidden="true"
    />
  );
}

type CardProps = {
  member: ExecomMember;
  index: number;
  tabIndex?: number;
};

function LeadershipCard({ member, index, tabIndex }: CardProps) {
  const tilt = TILTS[index % TILTS.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex shrink-0 snap-center flex-col items-center pt-3"
    >
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[min(76vw,280px)] rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3.5 text-left shadow-[0_14px_34px_rgba(18,19,26,0.09)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:border-[var(--brand)] hover:shadow-[0_22px_48px_rgba(46,133,254,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[265px] ${tilt}`}
      >
        <div className="mb-2.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>
            <span className="normal-case">µ</span>LEARN CHN
          </span>
          <span className="font-display tabular-nums text-[var(--brand)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] group-hover:brightness-105"
            sizes="265px"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span
            className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-[var(--brand)] text-white opacity-0 shadow-[0_6px_16px_rgba(46,133,254,0.35)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="mt-3.5 px-0.5">
          <h4 className="truncate font-display text-[16px] font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 truncate text-[12.5px] font-medium text-[var(--brand)]">
            {member.role}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

function LeadCard({ member, index, tabIndex }: CardProps) {
  const tilt = TILTS[(index + 1) % TILTS.length];
  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[212px] shrink-0 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-left shadow-[0_10px_28px_rgba(18,19,26,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:border-[var(--brand)] hover:shadow-[0_18px_40px_rgba(46,133,254,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[228px] ${tilt}`}
      >
        <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em]">
          <span className="rounded-full bg-[var(--brand-soft)] px-2 py-0.5 text-[9.5px] text-[var(--brand)]">
            Lead
          </span>
          <span className="font-display tabular-nums text-[var(--ink-muted)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
            sizes="228px"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex h-7 w-7 scale-75 items-center justify-center rounded-full bg-[var(--brand)] text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-3 px-0.5">
          <h4 className="truncate font-display text-[15px] font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 truncate text-[12px] font-medium text-[var(--brand)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

function CoreHangingCard({ member, index, tabIndex }: CardProps) {
  const tilt = TILTS[index % TILTS.length];
  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className={`group w-[206px] shrink-0 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 text-left shadow-[0_10px_28px_rgba(18,19,26,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-0 hover:border-[var(--brand)] hover:shadow-[0_18px_40px_rgba(46,133,254,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[222px] ${tilt}`}
      >
        <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          <span>
            <span className="normal-case">µ</span>LEARN CHN
          </span>
          <span className="font-display tabular-nums text-[var(--brand)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover saturate-[0.94] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] group-hover:saturate-110"
            sizes="222px"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex h-7 w-7 scale-75 items-center justify-center rounded-full bg-[var(--brand)] text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-3 px-0.5">
          <h4 className="truncate font-display text-[14.5px] font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 truncate text-[12px] text-[var(--ink-muted)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

function IgLeadCard({ member, index, tabIndex }: CardProps) {
  const badge = IG_BADGES[member.role] ?? "IG";
  return (
    <div className="relative flex flex-col items-center pt-3">
      <LanyardClip />
      <Link
        href={`/team/${memberSlug(member.name)}`}
        tabIndex={tabIndex}
        aria-label={`View ${member.name}'s profile`}
        className="group w-[215px] shrink-0 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3.5 text-left shadow-[0_10px_28px_rgba(18,19,26,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-[var(--brand)] hover:shadow-[0_18px_40px_rgba(46,133,254,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] sm:w-[228px]"
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
            {badge}
          </span>
          <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
            {pad2(index + 1)}
          </span>
        </div>

        <div className="relative mx-auto w-full">
          <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full border-2 border-[var(--line)] bg-[var(--bg-soft)] transition-colors duration-300 group-hover:border-[var(--brand)]">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-1 group-hover:scale-[1.09]"
              sizes="200px"
            />
          </div>
          <span
            className="pointer-events-none absolute bottom-1 right-1 inline-flex h-8 w-8 scale-75 items-center justify-center rounded-full border-2 border-[var(--bg-elev)] bg-[var(--brand)] text-white opacity-0 shadow-[0_6px_16px_rgba(46,133,254,0.35)] transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="mt-3.5 text-center">
          <h4 className="truncate font-display text-[15px] font-semibold leading-tight tracking-[-0.015em] text-[var(--ink)]">
            {member.name}
          </h4>
          <p className="mt-1 truncate text-[12px] text-[var(--ink-muted)]">
            {member.role}
          </p>
        </div>
      </Link>
    </div>
  );
}

export function ExeComSection() {
  const [marqueeRunning, setMarqueeRunning] = useState(true);
  const { leadership, leads, core, igLeads } = execomGroups;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setMarqueeRunning(false);
  }, []);

  return (
    <section
      id="team"
      className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--brand)]">
                The People Behind <span className="normal-case">µ</span>Learn
              </p>
            </div>
            <h2 className="font-display text-[clamp(32px,4.8vw,58px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Meet the <span className="text-[var(--brand)]">ExeCom.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="text-left lg:text-right">
              <p className="text-[12.5px] text-[var(--ink-muted)]">
                Open any card for the full member profile.
              </p>
              <Link
                href="/#connect"
                className="mt-0.5 inline-block text-[13px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--brand)] hover:decoration-[var(--brand)]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] shadow-[0_4px_14px_rgba(18,19,26,0.05)] transition hover:border-[var(--brand)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              {marqueeRunning ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-14">
          <div className="space-y-12 rounded-[2rem] border border-[var(--line)] bg-[var(--bg)] p-5 sm:p-7 lg:p-8">
            <div>
              <WireHeader title="Chapter leadership" count={leadership.length} />
              <div className="execom-leadership-rail -mt-[3px] flex snap-x snap-mandatory flex-nowrap items-start justify-start gap-5 overflow-x-auto pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:gap-8 sm:overflow-visible sm:pb-0">
                {leadership.map((member, idx) => (
                  <LeadershipCard
                    key={member.name}
                    member={member}
                    index={idx}
                  />
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--line)] pt-10">
              <WireHeader title="Core team leads" count={leads.length} />
              <div className="execom-marquee-group -mt-[3px] overflow-x-auto pb-2 pt-[3px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div
                  className="execom-marquee-track-reverse gap-5 sm:gap-6"
                  style={{
                    animationPlayState: marqueeRunning ? "running" : "paused",
                  }}
                >
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1}
                      inert={dup === 1}
                      className={
                        dup === 1
                          ? "hidden items-start gap-5 sm:gap-6 md:flex"
                          : "flex items-start gap-5 sm:gap-6"
                      }
                    >
                      {leads.map((member, idx) => (
                        <LeadCard
                          key={`${dup}-${member.name}`}
                          member={member}
                          index={idx}
                          tabIndex={dup === 1 ? -1 : undefined}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <WireHeader title="Core team" count={core.length} />
            <div className="execom-marquee-group -mt-[3px] overflow-x-auto pb-2 pt-[3px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div
                className="execom-marquee-track gap-5 sm:gap-6"
                style={{
                  animationPlayState: marqueeRunning ? "running" : "paused",
                }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    inert={dup === 1}
                    className="flex items-start gap-5 sm:gap-6"
                  >
                    {core.map((member, idx) => (
                      <CoreHangingCard
                        key={`${dup}-${member.name}`}
                        member={member}
                        index={idx}
                        tabIndex={dup === 1 ? -1 : undefined}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <WireHeader title="Interest group leads" count={igLeads.length} />
            <div className="execom-marquee-group -mt-[3px] overflow-x-auto pb-2 pt-[3px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div
                className="execom-marquee-track-reverse gap-5 sm:gap-6"
                style={{
                  animationPlayState: marqueeRunning ? "running" : "paused",
                }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    inert={dup === 1}
                    className="flex items-start gap-5 sm:gap-6"
                  >
                    {igLeads.map((member, idx) => (
                      <IgLeadCard
                        key={`${dup}-${member.name}`}
                        member={member}
                        index={idx}
                        tabIndex={dup === 1 ? -1 : undefined}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
