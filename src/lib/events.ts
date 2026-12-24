import { eventArchive, type ArchiveEvent } from "./data.ts";
import type { PastEvent } from "./portal";

export type EventRecord = ArchiveEvent & {
  year: string;
  slug: string;
  format: string;
  audience: string;
  venue: string;
  monthIndex: number;
  calendarYear: number;
  startDate: string;
  focus: string[];
  context: string;
};

const MONTH_INFO: Record<string, { index: number; full: string }> = {
  Jan: { index: 0, full: "January" },
  Feb: { index: 1, full: "February" },
  Mar: { index: 2, full: "March" },
  Apr: { index: 3, full: "April" },
  May: { index: 4, full: "May" },
  Jun: { index: 5, full: "June" },
  Jul: { index: 6, full: "July" },
  Aug: { index: 7, full: "August" },
  Sept: { index: 8, full: "September" },
  Sep: { index: 8, full: "September" },
  Oct: { index: 9, full: "October" },
  Nov: { index: 10, full: "November" },
  Dec: { index: 11, full: "December" },
};

const FOCUS_BY_FORMAT: Record<string, string[]> = {
  Hackathon: [
    "Problem framing and team formation",
    "Rapid prototyping under a time limit",
    "Working with modern APIs and tooling",
    "Demos, feedback, and next steps",
  ],
  Workshop: [
    "Tooling setup and fundamentals",
    "Guided, hands-on practice",
    "Exercises that build real fluency",
    "Peer review and shared notes",
  ],
  Bootcamp: [
    "Core concepts explained from first principles",
    "Daily practice and problem-solving",
    "Building habits that outlast the week",
    "Peer accountability and support",
  ],
  Challenge: [
    "Creative thinking under constraints",
    "Time-boxed execution",
    "Clear judging and feedback",
    "A community showcase of the work",
  ],
  Program: [
    "A structured learning path",
    "Practical assignments between sessions",
    "Mentor and peer feedback",
    "Consistency over the full duration",
  ],
  Session: [
    "A real-world perspective from the speaker",
    "Open discussion and honest questions",
    "Live Q&A with the community",
    "Takeaways students can act on",
  ],
  "Flagship event": [
    "Multiple learning tracks in one place",
    "Expert-led sessions and challenges",
    "Campus-wide participation",
    "Hands-on work beyond the stage",
  ],
  "Chapter event": [
    "Peer learning in a relaxed setting",
    "A hands-on activity to anchor the idea",
    "Community connection across batches",
    "Something practical to carry forward",
  ],
};

function slugify(value: string): string {
  return value
    .replace(/µ/g, "u")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

function uniqueSlug(title: string, month: string, used: Set<string>): string {
  const base = slugify(title) || "chapter-event";
  let candidate = base;

  if (used.has(candidate)) {
    candidate = `${base}-${slugify(month)}`;
  }

  let counter = 2;
  while (used.has(candidate)) {
    candidate = `${base}-${slugify(month)}-${counter}`;
    counter += 1;
  }

  used.add(candidate);
  return candidate;
}

function detectFormat(record: ArchiveEvent): string {
  const text = `${record.title} ${record.description}`.toLowerCase();

  if (/\bhackathon\b|\bsprint\b/.test(text)) return "Hackathon";
  if (/\bbootcamp\b/.test(text)) return "Bootcamp";
  if (/\bworkshop\b|\bethical hacking\b/.test(text)) return "Workshop";
  if (/\bcompetition\b|\bchallenge\b|\bcontest\b/.test(text)) return "Challenge";
  if (/\bcertification\b|\btraining program\b/.test(text)) return "Program";
  if (/\bgala\b|\btechnical event\b|\bfest\b/.test(text)) return "Flagship event";
  if (/\btalk\b|\bsession\b|\btwitch\b/.test(text)) return "Session";
  if (/\bprogram\b|\binitiative\b|\bjourney\b/.test(text)) return "Program";

  return "Chapter event";
}

function detectAudience(record: ArchiveEvent): string {
  const text = `${record.title} ${record.description}`.toLowerCase();

  if (/all-kerala|intercollege/.test(text)) return "Students across Kerala";
  if (/online|discord|twitch|zoom/.test(text)) return "Open to µLearn students";
  return "CEC students and chapter members";
}

function detectVenue(record: ArchiveEvent): string {
  const text = `${record.title} ${record.description}`.toLowerCase();
  if (/online|discord|twitch|zoom/.test(text)) return "Online";
  return "College of Engineering Chengannur";
}

function getCalendarYear(
  academicYear: string,
  monthIndex: number,
  description: string
): number {
  // Many archive entries spell out the exact year in their copy. Prefer that
  // over guessing from the academic-year label, which is not perfectly
  // consistent across older archive entries.
  const yearInCopy = description.match(/\b(20\d{2})\b/)?.[1];
  if (yearInCopy) return Number(yearInCopy);

  const firstYear = Number(academicYear.split("-")[0]);
  if (Number.isNaN(firstYear)) return new Date().getFullYear();
  // Academic years run August → July.
  return monthIndex >= 7 ? firstYear : firstYear + 1;
}

function getStartDate(calendarYear: number, monthIndex: number, dateLabel: string): string {
  const firstDay = Number(dateLabel.match(/\d+/)?.[0] ?? 1);
  const daysInMonth = new Date(calendarYear, monthIndex + 1, 0).getDate();
  const safeDay = Number.isNaN(firstDay)
    ? 1
    : Math.min(Math.max(firstDay, 1), daysInMonth);
  const month = String(monthIndex + 1).padStart(2, "0");
  const day = String(safeDay).padStart(2, "0");
  return `${calendarYear}-${month}-${day}`;
}

function buildContext(record: ArchiveEvent, year: string, format: string, audience: string) {
  return `Part of the ${year} chapter calendar, ${record.title} was hosted by µLearn CHN as a ${format.toLowerCase()} for ${audience.toLowerCase()}. It reflects the chapter's core belief: the fastest way to learn is to build alongside other curious people, ask questions openly, and turn practice into proof of work.`;
}

function buildEvent(
  record: ArchiveEvent, year: string, slug: string, portal?: PastEvent, legacy?: EventRecord
): EventRecord {
  const monthIndex = MONTH_INFO[record.month]?.index ?? 0;
  const tag = portal?.tag;
  const format = tag
    ? Object.keys(FOCUS_BY_FORMAT).find(key => key.toLowerCase() === tag.toLowerCase()) ?? tag
    : detectFormat(record);
  // The public feed has no venue, audience or session notes.
  const audience = portal ? legacy?.audience ?? "" : detectAudience(record);
  const focus = Object.hasOwn(FOCUS_BY_FORMAT, format) ? FOCUS_BY_FORMAT[format] : FOCUS_BY_FORMAT["Chapter event"];
  const calendarYear = portal ? Number(portal.startDate.slice(0, 4)) : getCalendarYear(year, monthIndex, record.description);

  return {
    ...record,
    year,
    slug,
    format,
    audience,
    venue: portal ? legacy?.venue ?? "" : detectVenue(record),
    monthIndex,
    calendarYear,
    startDate: portal?.startDate ?? getStartDate(calendarYear, monthIndex, record.date),
    focus: portal ? legacy?.focus ?? [] : focus,
    context: audience ? buildContext(record, year, format, audience) : "",
  };
}

let cachedEvents: EventRecord[] | null = null;

export function getAllEvents(): EventRecord[] {
  if (cachedEvents) return cachedEvents;

  const used = new Set<string>();
  const records: EventRecord[] = [];

  for (const [year, items] of Object.entries(eventArchive)) {
    for (const item of items) {
      const slug = uniqueSlug(item.title, item.month, used);
      records.push(buildEvent(item, year, slug));
    }
  }

  cachedEvents = records;
  return records;
}

function academicYear({ year, startDate }: PastEvent) {
  const match = /^(\d{4})-(?:\d{2})?(\d{2})$/.exec(year);
  const first = Number(startDate.slice(0, 4)) - (Number(startDate.slice(5, 7)) < 8 ? 1 : 0);
  return match && (Number(match[1]) + 1) % 100 === Number(match[2])
    ? match[1] + "-" + match[2]
    : first + "-" + String(first + 1).slice(-2);
}

// Assign legacy slugs before sorting so bookmarked URLs survive new additions.
export function mergeArchive(past: PastEvent[] = []): EventRecord[] {
  const records = new Map(getAllEvents().map(item => [item.slug, item]));
  const replaced = new Set<string>();
  for (const event of past) {
    const month = new Date(event.startDate).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
    const titleKey = slugify(event.title);
    const legacy = getAllEvents().find(item =>
      item.startDate === event.startDate &&
      (item.slug === event.slug || (titleKey && slugify(item.title) === titleKey))
    );
    if (legacy && replaced.has(legacy.slug)) continue;
    const base = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(event.slug)
      ? event.slug : "event-" + slugify(event.id);
    let key = legacy?.slug ?? base;
    if (legacy) {
      replaced.add(key);
    } else if (records.has(key)) {
      // A recurring event can share a title with an earlier edition.
      key = base + "-" + slugify(event.id);
      let suffix = 2;
      while (records.has(key)) key = base + "-" + slugify(event.id) + "-" + suffix++;
    }
    const record = {
      title: event.title,
      month,
      date: legacy?.date ?? String(Number(event.startDate.slice(-2))),
      description: event.description || legacy?.description || "",
      image: event.posterUrl || legacy?.image || "/event-placeholder.svg",
    };
    const year = !event.year && legacy ? legacy.year : academicYear(event);
    records.set(key, buildEvent(record, year, key, event, legacy));
  }
  return [...records.values()].sort((a, b) => b.startDate.localeCompare(a.startDate));
}

export function getEventNeighbors(events: EventRecord[], slug: string): {
  previous: EventRecord | null;
  next: EventRecord | null;
} {
  const index = events.findIndex((event) => event.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? events[index - 1] : null,
    next: index < events.length - 1 ? events[index + 1] : null,
  };
}

export function getRelatedEvents(events: EventRecord[], record: EventRecord, limit = 3): EventRecord[] {
  const sameYear = events.filter(
    (event) => event.year === record.year && event.slug !== record.slug
  );

  if (sameYear.length >= limit) return sameYear.slice(0, limit);

  const fallback = events.filter(
    (event) => event.year !== record.year && event.slug !== record.slug
  );

  return [...sameYear, ...fallback].slice(0, limit);
}

export function getEventMonthName(record: EventRecord): string {
  return MONTH_INFO[record.month]?.full ?? record.month;
}
