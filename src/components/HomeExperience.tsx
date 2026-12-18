"use client";

import type { UpcomingEvent } from "@/lib/data";
import type { LiveChapterStats } from "@/lib/mulearn";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { ChatbotTrigger } from "./ChatbotTrigger";
import { HomePlay } from "./HomePlay";

export function HomeExperience({
  liveStats,
  portalUpcomingEvents,
}: {
  liveStats: LiveChapterStats;
  portalUpcomingEvents?: UpcomingEvent[];
}) {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <ScrollProgress />
      <Navbar />
      <ChatbotTrigger />
      <HomePlay
        liveStats={liveStats}
        portalUpcomingEvents={portalUpcomingEvents}
      />
    </main>
  );
}
