"use client";

import { motion } from "framer-motion";
import type { LiveChapterStats } from "@/lib/mulearn";
import { MuSymbol } from "./MuSymbol";

type BandTheme = "lido" | "sunny" | "desk" | "pool-night";

const THEME_MAP: Record<
  BandTheme,
  {
    bandBg: string;
    ribbonA: string;
    ribbonB: string;
    afterBg: string;
    border: string;
    shadow: string;
    heading: string;
    badge: string;
  }
> = {
  lido: {
    bandBg: "bg-[#0B2463]",
    ribbonA: "bg-[#FFC83D] text-[#0B2463]",
    ribbonB: "bg-[#F7F1E3] text-[#FF5E4D]",
    afterBg: "bg-[#F7F1E3] text-[#0B2463]",
    border: "border-[#0B2463]",
    shadow: "shadow-[4px_4px_0_#0B2463]",
    heading: "text-[#0B2463]",
    badge: "bg-[#5ED6B4] text-[#0B2463] border-[#0B2463]",
  },
  sunny: {
    bandBg: "bg-[#0B2463]",
    ribbonA: "bg-[#FFC83D] text-[#0B2463]",
    ribbonB: "bg-[#5ED6B4] text-[#0B2463]",
    afterBg: "bg-[#1245A8] text-[#F7F1E3]",
    border: "border-[#0B2463]",
    shadow: "shadow-[4px_4px_0_#0B2463]",
    heading: "text-[#F7F1E3]",
    badge: "bg-[#FFC83D] text-[#0B2463] border-[#0B2463]",
  },
  desk: {
    bandBg: "bg-[#17181C]",
    ribbonA: "bg-[#FFC83D] text-[#17181C]",
    ribbonB: "bg-[#FAF6EE] text-[#17181C]",
    afterBg: "bg-[#F4EFE6] text-[#17181C]",
    border: "border-[#17181C]",
    shadow: "shadow-[4px_4px_0_#17181C]",
    heading: "text-[#17181C]",
    badge: "bg-[#FFC83D] text-[#17181C] border-[#17181C]",
  },
  "pool-night": {
    bandBg: "bg-[#030A18]",
    ribbonA: "bg-[#FFC83D] text-[#030A18]",
    ribbonB: "bg-[#0B2447] text-[#5ED6B4]",
    afterBg: "bg-[#061224] text-[#F7F1E3]",
    border: "border-white/25",
    shadow: "shadow-[4px_4px_0_rgba(0,0,0,0.65)]",
    heading: "text-[#F7F1E3]",
    badge: "bg-[#5ED6B4] text-[#030A18] border-[#030A18]",
  },
};

export function HeroBandAndStats({
  stats,
  theme,
}: {
  stats: LiveChapterStats;
  theme: BandTheme;
}) {
  const t = THEME_MAP[theme];

  return (
    <div className="w-full overflow-hidden">
      {/* Compact Marquee Ribbon Band */}
      <section className={`relative overflow-hidden py-5 sm:py-7 ${t.bandBg}`}>
        <div className={`-mx-8 -rotate-2 py-2 sm:py-2.5 ${t.ribbonA}`}>
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-6 whitespace-nowrap font-word text-lg uppercase will-change-transform sm:text-2xl"
          >
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-6 pr-6">
                <span>Peer Learning</span>
                <span className="text-[#FF5E4D]">✱</span>
                <span>Build Sprints</span>
                <span className="text-[#FF5E4D]">✱</span>
                <span>Hackathons</span>
                <span className="text-[#FF5E4D]">✱</span>
                <span>Ship Work</span>
                <span className="text-[#FF5E4D]">✱</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className={`-mx-8 -mt-1.5 rotate-1 py-1.5 sm:py-2 ${t.ribbonB}`}>
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-5 whitespace-nowrap font-display text-base font-black uppercase tracking-wide will-change-transform sm:text-xl"
          >
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-5 pr-5">
                <span>Artificial Intelligence</span>
                <span>●</span>
                <span>UI / UX</span>
                <span>●</span>
                <span>Cybersecurity</span>
                <span>●</span>
                <span>Web Dev</span>
                <span>●</span>
                <span>Entrepreneurship</span>
                <span>●</span>
                <span>MuV</span>
                <span>●</span>
                <span>Blender</span>
                <span>●</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4-Card Chapter Stats Section */}
      <section
        id="stats"
        className={`border-t-2 px-4 py-10 sm:px-8 sm:py-12 ${t.afterBg} ${t.border}`}
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className={`font-display text-xl font-black uppercase tracking-tight sm:text-2xl ${t.heading}`}>
              College of Engineering Chengannur · Powered by{" "}
              <span className="inline-flex items-baseline gap-0.5 normal-case">
                <MuSymbol className="h-[0.75em] w-auto translate-y-[0.06em]" />
                Learn Foundation
              </span>
            </p>
            <span
              className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${t.badge}`}
            >
              <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
              <MuSymbol className="h-3 w-auto" />
              Learn Leaderboard
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
            <div className={`rounded-2xl border-2 bg-[#FFC83D] p-5 text-[#0B2463] ${t.border} ${t.shadow}`}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                Learners Enrolled
              </p>
              <p className="mt-2 font-display text-3xl font-black leading-none sm:text-4xl">
                {stats.students}
              </p>
              <p className="mt-1.5 text-xs font-medium opacity-80">CEC builders on the grid</p>
            </div>

            <div className={`rounded-2xl border-2 bg-[#1B5FD0] p-5 text-[#F7F1E3] ${t.border} ${t.shadow}`}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">
                Total Karma Earned
              </p>
              <p className="mt-2 font-display text-3xl font-black leading-none sm:text-4xl">
                {stats.karma}
              </p>
              <p className="mt-1.5 text-xs font-medium opacity-85">Karma earned by CHN learners</p>
            </div>

            <div className={`rounded-2xl border-2 bg-[#FF5E4D] p-5 text-white ${t.border} ${t.shadow}`}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-90">
                Overall Campus Rank
              </p>
              <p className="mt-2 font-display text-3xl font-black leading-none sm:text-4xl">
                {stats.rank ? `#${stats.rank}` : "#7"}
              </p>
              <p className="mt-1.5 text-xs font-medium opacity-90">
                {stats.monthlyRank ? `This month · #${stats.monthlyRank}` : "All-time leaderboard"}
              </p>
            </div>

            <div className={`rounded-2xl border-2 bg-[#5ED6B4] p-5 text-[#0B2463] ${t.border} ${t.shadow}`}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                Interest Groups
              </p>
              <p className="mt-2 font-display text-3xl font-black leading-none sm:text-4xl">7</p>
              <p className="mt-1.5 text-xs font-medium opacity-80">
                AI · UI/UX · Cyber · Web · Entrepreneurship · MuV · Blender
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
