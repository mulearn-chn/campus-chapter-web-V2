"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Building2, Flame, Trophy, Users } from "lucide-react";
import type { CampusStanding, MulearnLeaderboardData, StudentStanding } from "@/lib/mulearn";

function StudentAvatar({ name, src }: { name: string; src: string | null }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  if (!src || failed) {
    return (
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-soft)] font-display text-[13px] font-semibold text-[var(--brand)]">
        {initials || "µ"}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="h-10 w-10 shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] object-cover"
      loading="lazy"
    />
  );
}

export function Leaderboard({ data }: { data: MulearnLeaderboardData }) {
  const [category, setCategory] = useState<"students" | "campus">("students");
  const [timeframe, setTimeframe] = useState<"overall" | "monthly">("overall");

  const students: StudentStanding[] =
    timeframe === "overall" ? data.chnStudentsOverall : data.chnStudentsMonthly;
  const campuses: CampusStanding[] =
    timeframe === "overall" ? data.campusesOverall : data.campusesMonthly;

  const chnCampus = campuses.find((c) => c.isChn);

  return (
    <section
      id="leaderboard"
      className="relative border-t border-[var(--line)] bg-[var(--bg-elev)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Section header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[var(--brand)]">
                Live Leaderboard
              </p>
              {data.stats.isLive && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(46,133,254,0.22)] bg-[var(--brand-soft)] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--brand)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)] animate-pulse" />
                  Synced with µLearn
                </span>
              )}
            </div>
            <h2 className="font-display text-[clamp(30px,4.5vw,52px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              CHN Leaderboard &amp; Standings.
            </h2>
            <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.8] text-[var(--ink-muted)]">
              Live campus rankings and College of Engineering Chengannur student performers synced from the µLearn platform.
            </p>
          </div>

          <a
            href="https://app.mulearn.org/dashboard/leaderboard?timeframe=monthly&category=campus"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-[var(--line)] bg-[var(--bg)] px-5 py-2.5 text-[13px] font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)] lg:self-auto"
          >
            <span>Open full µLearn board</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* CHN summary strip */}
        <div className="mb-8 grid gap-3 rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              Overall Campus Rank
            </p>
            <p className="mt-2 font-display text-[24px] leading-none text-[var(--ink)]">
              #{data.stats.rank}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              Total Karma
            </p>
            <p className="mt-2 font-display text-[24px] leading-none text-[var(--brand)]">
              {data.stats.karma}+
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              Active Students
            </p>
            <p className="mt-2 font-display text-[24px] leading-none text-[var(--ink)]">
              {data.stats.students}+
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
              {data.stats.learningCircles !== null ? "Learning Circles" : "Monthly Rank"}
            </p>
            <p className="mt-2 font-display text-[24px] leading-none text-[var(--ink)]">
              {data.stats.learningCircles !== null
                ? data.stats.learningCircles
                : data.stats.monthlyRank
                  ? `#${data.stats.monthlyRank}`
                  : "—"}
            </p>
          </div>
        </div>

        {/* Controls: Category & Timeframe */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Leaderboard view"
            className="inline-flex items-center gap-1 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-1.5"
          >
            {[
              { id: "students" as const, label: "CHN Students", icon: Users },
              { id: "campus" as const, label: "Campus Standings", icon: Building2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lb-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[var(--brand)] shadow-[0_6px_16px_rgba(46,133,254,0.25)]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Timeframe"
            className="inline-flex items-center gap-1 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-1.5"
          >
            {[
              { id: "overall" as const, label: "Overall" },
              { id: "monthly" as const, label: "Monthly" },
            ].map((tf) => {
              const active = timeframe === tf.id;
              return (
                <button
                  key={tf.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTimeframe(tf.id)}
                  className={`rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? "bg-[var(--brand-soft)] text-[var(--brand)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tf.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Board body */}
        {category === "students" ? (
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-6">
            {students.length > 0 ? (
              <div className="space-y-2.5">
                {students.map((student) => (
                  <div
                    key={student.muid}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-3.5 transition-colors hover:border-[rgba(46,133,254,0.28)]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] font-display text-[13px] font-semibold text-[var(--brand)]">
                        #{student.rank}
                      </span>
                      <StudentAvatar name={student.fullName} src={student.profilePic} />
                      <div className="min-w-0">
                        <p className="truncate text-[14.5px] font-semibold text-[var(--ink)]">
                          {student.fullName}
                        </p>
                        <p className="truncate text-[12px] text-[var(--ink-muted)]">
                          {student.muid}
                          {student.overallRank ? ` · Statewide #${student.overallRank}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-[rgba(46,133,254,0.22)] bg-[var(--brand-soft)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--brand)]">
                      <Flame className="h-3.5 w-3.5" />
                      <span>{student.totalKarma.toLocaleString("en-IN")} karma</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg-elev)] px-6 py-10 text-center">
                <Trophy className="h-7 w-7 text-[var(--brand)]" />
                <p className="mt-3 font-display text-[18px] text-[var(--ink)]">
                  No CHN learners in the statewide {timeframe} Top 20 yet
                </p>
                <p className="mt-1.5 max-w-[460px] text-[13.5px] leading-[1.7] text-[var(--ink-muted)]">
                  {chnCampus
                    ? `CHN currently sits at #${chnCampus.rank} this month (${chnCampus.totalKarma.toLocaleString("en-IN")} karma).`
                    : "Check the live µLearn dashboard for complete monthly campus activity."}
                </p>
              </div>
            )}

            {!data.hasFullCampusRoster && (
              <p className="mt-4 text-[12px] leading-[1.6] text-[var(--ink-muted)]">
                Showing CHN students ranked in the public µLearn Top 20 board. Full campus-only student rosters on µLearn require campus dashboard authentication.
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-6">
            {campuses.length > 0 ? (
              <div className="space-y-2.5">
                {campuses.slice(0, 15).map((campus) => (
                  <div
                    key={`${timeframe}-${campus.id}`}
                    className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition-colors ${
                      campus.isChn
                        ? "border-[var(--brand)] bg-[var(--brand-soft)]"
                        : "border-[var(--line)] bg-[var(--bg-elev)]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-[13px] font-semibold ${
                          campus.isChn
                            ? "bg-[var(--brand)] text-white"
                            : "bg-[var(--bg-soft)] text-[var(--ink)]"
                        }`}
                      >
                        #{campus.rank}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-[14px] font-semibold text-[var(--ink)]">
                            {campus.title}
                          </p>
                          <span className="rounded-md bg-[var(--bg-soft)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                            {campus.code}
                          </span>
                          {campus.isChn && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand)] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-white">
                              <Award className="h-3 w-3" />
                              Our Chapter
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
                          {campus.students.toLocaleString("en-IN")} active learners
                        </p>
                      </div>
                    </div>

                    <p className="font-display text-[15px] font-semibold text-[var(--ink)]">
                      {campus.totalKarma.toLocaleString("en-IN")}{" "}
                      <span className="text-[12px] font-normal text-[var(--ink-muted)]">karma</span>
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-[14px] text-[var(--ink-muted)]">
                Live campus standings are temporarily unavailable. Please check the µLearn dashboard directly.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
