"use client";

import dynamic from "next/dynamic";
import type { UpcomingEvent } from "@/lib/data";
import type { LiveChapterStats } from "@/lib/mulearn";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { ChatbotTrigger } from "./ChatbotTrigger";
import { useMode } from "./ModeProvider";
import { HomeMinimal } from "./HomeMinimal";

const HomePlay = dynamic(
  () => import("./HomePlay").then((mod) => mod.HomePlay),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#1B5FD0] text-[#F7F1E3]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#FFC83D] border-t-transparent" />
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
          Loading Play Mode...
        </p>
      </div>
    ),
  }
);

export function HomeExperience({
  liveStats,
  portalUpcomingEvents,
}: {
  liveStats: LiveChapterStats;
  portalUpcomingEvents?: UpcomingEvent[];
}) {
  const { mode } = useMode();

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <ScrollProgress />
      <Navbar />
      <ChatbotTrigger />
      {mode === "play" ? (
        <HomePlay
          liveStats={liveStats}
          portalUpcomingEvents={portalUpcomingEvents}
        />
      ) : (
        <HomeMinimal
          liveStats={liveStats}
          portalUpcomingEvents={portalUpcomingEvents}
        />
      )}
    </main>
  );
}
