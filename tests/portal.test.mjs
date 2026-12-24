import assert from "node:assert/strict";
import test from "node:test";
import { getAllEvents, mergeArchive } from "../src/lib/events.ts";
import { getPortalEvents } from "../src/lib/portal.ts";

const event = { id: "1", title: "Workshop", status: "published", event_sort_date: "2026-12-24" };
const midnight = new Date("2026-12-23T18:30:00Z");
const portal = "https://example.org";
process.env.NEXT_PUBLIC_PORTAL_URL = portal + "/";

test("published dates roll over at Kolkata midnight", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async () => Response.json({
    events: [event, { ...event, id: "2", status: "draft" }, { ...event, id: "3", event_sort_date: null },
      { ...event, id: "4", event_sort_date: "2027-02-29" }],
  }));
  const before = await getPortalEvents(new Date(midnight.getTime() - 1));
  assert.deepEqual(before.upcoming.map(e => e.status), ["coming-soon"]);
  const today = await getPortalEvents(midnight);
  assert.deepEqual(today.upcoming.map(e => e.status), ["running"]);
  const after = await getPortalEvents(new Date("2026-12-24T18:30:00Z"));
  assert.deepEqual(after.upcoming, []);
  assert.deepEqual(after.past.map(item => item.id), ["1"]);
  const [url, options] = request.mock.calls[0].arguments;
  assert.equal(url, portal + "/api/public/events");
  assert.equal(options.cache, "no-store");
  assert.ok(options.signal instanceof AbortSignal);
});

test("only open, available registrations have public links", async (t) => {
  const open = { ...event, registration_open: true, registration_slug: "workshop-1", poster_url: "/poster.png" };
  t.mock.method(globalThis, "fetch", async () => Response.json({ events: [
    open,
    { ...open, registration_open: false, registration_url: "https://example.org/closed" },
    { ...open, registration_full: true },
    { ...open, registration_slug: null, registration_url: "https://forms.example.org/go" },
    { ...open, registration_slug: null, registration_url: "javascript:void(0)", poster_url: "data:bad" },
  ].map((item, index) => ({ ...item, id: String(index), slug: "event-" + index })) }));
  const { upcoming: events } = await getPortalEvents(midnight);
  assert.deepEqual(events.map(e => e.rsvpUrl), [
    portal + "/f/workshop-1", undefined, undefined, "https://forms.example.org/go", undefined,
  ]);
  assert.equal(events[0].posterUrl, portal + "/poster.png");
  assert.equal(events[4].posterUrl, undefined);
});

test("empty schedules are distinct from failed requests", async (t) => {
  const responses = [
    Response.json({ events: [] }), Response.json({ configured: false, events: [] }),
    Response.json({}), new Response("bad JSON"), new Response(null, { status: 503 }),
  ];
  t.mock.method(globalThis, "fetch", async () => {
    if (responses.length) return responses.shift();
    throw new DOMException("Timed out", "TimeoutError");
  });
  assert.deepEqual(await getPortalEvents(), { upcoming: [], past: [] });
  while (responses.length) assert.equal(await getPortalEvents(), undefined);
  assert.equal(await getPortalEvents(), undefined);
});

test("archived, invalid and duplicate rows are classified once without RSVP data", async (t) => {
  const past = { ...event, event_sort_date: "2026-12-23", registration_open: true,
    registration_slug: "old", tag: "HACKATHON", slug: "workshop", event_month: "FEB" };
  const request = t.mock.method(globalThis, "fetch", async () => Response.json({ events: [
    null, past, { ...past, slug: "duplicate" }, { ...past, id: "dup" },
    { ...past, status: "draft", id: "draft", slug: "draft" },
    { ...past, status: "unpublished", id: "hidden", slug: "hidden" },
    { ...past, status: "archived", id: "old", slug: "old", event_sort_date: "2026-07-23" },
    { ...event, status: "archived", id: "today" },
    { ...event, status: "archived", id: "future", event_sort_date: "2026-12-25" },
    { ...event, id: "missing", event_sort_date: undefined },
    { ...event, id: "year-zero", event_sort_date: "0000-01-01" },
    { ...event, id: "broken", event_sort_date: "2026-02-30" },
  ] }));
  const result = await getPortalEvents(midnight);
  assert.equal(request.mock.callCount(), 1);
  assert.deepEqual(result.upcoming, []);
  assert.deepEqual(result.past.map(row => row.id), ["1", "old"]);
  assert.ok(result.past.every(row => !("rsvpUrl" in row)));
  const records = mergeArchive(result.past);
  assert.equal(records.length, getAllEvents().length + 2);
  assert.equal(records[0].month, "Dec");
  assert.equal(records[0].year, "2026-27");
  assert.equal(records[0].format, "Hackathon");
  assert.equal(records[0].venue, "");
  assert.equal(records[0].context, "");
  assert.deepEqual(records[0].focus, []);
  assert.equal(records[0].image, "/event-placeholder.svg");
  assert.equal(records.find(item => item.slug === "old").year, "2025-26");
  assert.ok(records.every((row, i) => !i || row.startDate <= records[i - 1].startDate));
});

test("dashboard matches retain historical URLs and preserve distinct editions", async (t) => {
  const original = getAllEvents();
  const legacy = original.find(row => row.slug === "build-with-ai");
  const update = { ...event, slug: legacy.slug, title: "Updated workshop",
    event_sort_date: legacy.startDate, description: "New copy", academic_year: "2025-2026" };
  t.mock.method(globalThis, "fetch", async () => Response.json({ events: [
    update,
    { ...update, id: "2", slug: "other", title: legacy.title.toUpperCase() },
    { ...update, id: "3", slug: "new-edition", title: legacy.title, event_sort_date: "2026-04-09" },
  ] }));
  const { past } = await getPortalEvents(midnight);
  const records = mergeArchive(past);
  assert.equal(records.length, original.length + 1);
  assert.equal(new Set(records.map(row => row.slug)).size, records.length);
  const updated = records.find(row => row.slug === legacy.slug);
  assert.equal(updated.title, update.title);
  assert.equal(updated.description, "New copy");
  assert.equal(updated.image, legacy.image);
  assert.equal(updated.venue, legacy.venue);
  assert.equal(updated.year, legacy.year);
  assert.equal(records.filter(row => row.title === "Salt Mango Tree").length, 2);
  assert.equal(mergeArchive().find(row => row.slug === legacy.slug).title, legacy.title);
});

test("all historical events survive empty and failed requests", async (t) => {
  const expected = getAllEvents().map(row => row.slug).sort();
  assert.equal(expected.length, 30);
  const responses = [Response.json({ events: [] }), new Response(null, { status: 503 })];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  for (let i = 0; i < 2; i++) {
    const result = await getPortalEvents();
    assert.deepEqual(mergeArchive(result?.past).map(row => row.slug).sort(), expected);
  }
});

test("registration links match the dashboard slug and public route contract", async (t) => {
  const cases = [
    ["Workshop-1", "/f/other", "/f/workshop-1"],
    [null, "/f/workshop-1", "/f/workshop-1"],
    [null, null], ["a/b", "/f/a/b"], [".."], ["ab"], ["a".repeat(51)],
    ["bad-"], ["bad slug"], [null, "/f/"], [null, "/dashboard"],
    [null, "/f/invalid%2Fslug"], [null, "javascript:void(0)"],
    ["abc", null, "/f/abc"], ["a".repeat(50), null, "/f/" + "a".repeat(50)],
  ];
  t.mock.method(globalThis, "fetch", async () => Response.json({
    events: cases.map(([registration_slug, registration_url], i) => ({
      ...event, id: String(i), slug: "fixture-" + i, registration_open: true,
      registration_slug, registration_url,
    })),
  }));
  const { upcoming } = await getPortalEvents(midnight);
  assert.deepEqual(upcoming.map(item => item.rsvpUrl),
    cases.map(([, , path]) => path ? portal + path : undefined));
});
