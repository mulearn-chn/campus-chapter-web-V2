import { Suspense } from "react";
import { HomeExperience } from "@/components/HomeExperience";
import { EventsShowcase } from "@/components/play/EventsShowcase";
import { UpcomingEvents } from "@/components/play/UpcomingEvents";
import { getPortalEvents } from "@/lib/portal";
import { mergeArchive } from "@/lib/events";
import { getLiveChapterStats } from "@/lib/mulearn";

async function EventSections({ request }: { request: ReturnType<typeof getPortalEvents> }) {
  const schedule = await request;
  const archive = mergeArchive(schedule?.past).map(
    ({ title, date, month, description, image, year, slug, format }) =>
      ({ title, date, month, description, image, year, slug, format })
  );
  return (
    <>
      <UpcomingEvents portalEvents={schedule?.upcoming} />
      <EventsShowcase archive={archive} />
    </>
  );
}

export default async function Home() {
  const request = getPortalEvents();
  const liveStats = await getLiveChapterStats();
  return (
    <HomeExperience
      liveStats={liveStats}
      eventSections={
        <Suspense fallback={
          <div id="upcoming" role="status" className="py-24 text-center font-mono">
            <p className="min-h-[28rem]">Loading events...</p>
            <div id="events" className="min-h-[42rem]" />
          </div>
        }>
          <EventSections request={request} />
        </Suspense>
      }
    />
  );
}
