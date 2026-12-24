import type { UpcomingEvent } from "./data";
import { campusDate } from "./campus-date.ts";

function label(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function publicUrl(value: unknown, origin: string) {
  const path = label(value);
  if (!/^(https?:\/\/|\/(?!\/))/i.test(path)) return undefined;
  try {
    const url = new URL(path, origin);
    if (url.username || url.password || (path.startsWith("/") && url.origin !== origin)) {
      return undefined;
    }
    return url.href;
  } catch {
    return undefined;
  }
}

// Match the portal's form creation rule. A malformed slug must not turn into
// a clickable link to a nonexistent form or a different destination.
const formSlug = /^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/;

function registrationLink(slugValue: unknown, urlValue: unknown, origin: string) {
  const slug = label(slugValue).toLowerCase();
  if (slug) return formSlug.test(slug) ? origin + "/f/" + slug : undefined;

  const href = publicUrl(urlValue, origin);
  if (!href) return undefined;
  const url = new URL(href);
  if (url.origin !== origin) return href;
  const match = /^\/f\/([^/]+)\/?$/.exec(url.pathname);
  return match && formSlug.test(match[1]) ? href : undefined;
}

export type PastEvent = {
  id: string;
  slug: string;
  title: string;
  startDate: string;
  year: string;
  tag: string;
  description: string;
  posterUrl?: string;
};

export type PortalEvents = { upcoming: UpcomingEvent[]; past: PastEvent[] };

// A successful response always has both lists. Only failures return undefined.
export async function getPortalEvents(now?: Date): Promise<PortalEvents | undefined> {
  try {
    const portal = new URL(process.env.NEXT_PUBLIC_PORTAL_URL?.trim() || "https://dashboard-chn.vercel.app");
    if (!["http:", "https:"].includes(portal.protocol) || portal.username || portal.password) {
      return undefined;
    }
    const { origin } = portal;
    const response = await fetch(origin + "/api/public/events", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return undefined;
    const payload = await response.json();
    if (payload?.configured === false || !Array.isArray(payload?.events)) return undefined;

    // Compare calendar days directly, independent of the server's time zone.
    const today = campusDate.format(now ?? new Date());
    const upcoming: UpcomingEvent[] = [];
    const past: PastEvent[] = [];
    const ids = new Set<string>();
    const keys = new Set<string>();
    for (const event of payload.events) {
      if (event?.status !== "published" && event?.status !== "archived") continue;
      const date = label(event.event_sort_date);
      const id = label(event.id);
      const title = label(event.title);
      if (!id || !title || date.startsWith("0000-") || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
      const timestamp = Date.parse(date);
      if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date) continue;

      if (event.status === "archived" && date >= today) continue;

      const slug = label(event.slug).toLowerCase();
      const key = slug || date + ":" + title.toLowerCase();
      if (ids.has(id) || keys.has(key)) continue;
      ids.add(id);
      keys.add(key);

      const common = {
        id, title,
        tag: label(event.tag) || label(event.category),
        description: label(event.description),
        posterUrl: publicUrl(event.poster_url, origin),
      };
      if (date < today) {
        past.push({ ...common, slug, startDate: date, year: label(event.academic_year) });
        continue;
      }

      let rsvpUrl: string | undefined;
      if (event.registration_open === true && event.registration_full !== true) {
        rsvpUrl = registrationLink(event.registration_slug, event.registration_url, origin);
      }
      upcoming.push({
        ...common,
        dateLabel: label(event.event_date_label) || date,
        tag: common.tag || "Event",
        rsvpUrl,
        status: date === today ? "running" : "coming-soon",
      });
    }
    return { upcoming, past };
  } catch {
    return undefined;
  }
}
