import { HomeExperience } from "@/components/HomeExperience";
import type { UpcomingEvent } from "@/lib/data";
import { getLiveChapterStats } from "@/lib/mulearn";

export const revalidate = 300;

async function getPortalUpcomingEvents(): Promise<UpcomingEvent[] | undefined> {
  const configured =
    process.env.NEXT_PUBLIC_PORTAL_URL ||
    (process.env.NODE_ENV !== "production" ? "http://localhost:3001" : "");
  const portalUrl = configured.replace(/\/+$/, "");
  if (!portalUrl) return undefined;

  try {
    const res = await fetch(`${portalUrl}/api/public/events`, {
      signal: AbortSignal.timeout(1200),
      next: { revalidate: 60 },
    });
    if (!res.ok) return undefined;
    const json = (await res.json()) as {
      events?: Array<{
        id: string;
        title: string;
        slug?: string;
        tag?: string;
        event_sort_date?: string;
        event_date_label?: string;
        description?: string;
        poster_url?: string;
        status?: string;
        registration_slug?: string | null;
        registration_url?: string | null;
        registration_open?: boolean;
      }>;
    };

    // Interpret date-only events in the campus time zone even on UTC hosts.
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

    const items = (json.events ?? [])
      .filter((ev) => ev.status === "published")
      .map((ev) => {
        const start = ev.event_sort_date
          ? new Date(`${ev.event_sort_date}T00:00:00`)
          : null;
        const dayDiff =
          start && !Number.isNaN(start.getTime())
            ? Math.round((start.getTime() - Date.parse(today + "T00:00:00")) / 86_400_000)
            : Number.POSITIVE_INFINITY;

        return { ev, dayDiff };
      })
      .filter(({ dayDiff }) => dayDiff >= 0)
      .map(({ ev, dayDiff }): UpcomingEvent => {
        const formSlug =
          ev.registration_open && ev.registration_slug
            ? ev.registration_slug
            : null;
        return {
          id: ev.id,
          title: ev.title,
          dateLabel: ev.event_date_label || "TBA",
          tag: ev.tag || "Event",
          description: ev.description || "",
          posterUrl: ev.poster_url || undefined,
          rsvpUrl: formSlug
            ? `${portalUrl}/f/${encodeURIComponent(formSlug)}`
            : ev.registration_open && /^https?:\/\//i.test(ev.registration_url ?? "")
              ? ev.registration_url ?? undefined
              : undefined,
          status: dayDiff <= 0 ? "running" : "coming-soon",
        };
      });
    return items.length > 0 ? items : undefined;
  } catch {
    return undefined;
  }
}

export default async function Home() {
  const [liveStats, portalUpcomingEvents] = await Promise.all([
    getLiveChapterStats(),
    getPortalUpcomingEvents(),
  ]);

  return (
    <HomeExperience
      liveStats={liveStats}
      portalUpcomingEvents={portalUpcomingEvents}
    />
  );
}
