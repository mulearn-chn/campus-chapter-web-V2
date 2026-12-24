"use client";

import type { LiveChapterStats } from "@/lib/mulearn";
import { ScrollProgress } from "./ScrollProgress";
import { ChapterSplash } from "./ChapterSplash";
import { Navbar } from "./Navbar";
import { HomePlay } from "./HomePlay";

export function HomeExperience({
  liveStats,
  eventSections,
}: {
  liveStats: LiveChapterStats;
  eventSections: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <ChapterSplash reveal />
      <ScrollProgress />
      <Navbar />
      <HomePlay
        liveStats={liveStats}
        eventSections={eventSections}
      />
    </main>
  );
}
