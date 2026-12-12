import { ArrowUpRight, MapPin, Mail, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import PoolHeaderPlouf from "@/components/PoolHeaderPlouf";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ChatbotTrigger } from "@/components/ChatbotTrigger";
import { Achievements } from "@/components/Achievements";
import { UpcomingEvents } from "@/components/UpcomingEvents";
import { EventsShowcase } from "@/components/EventsShowcase";
import { InterestGroups } from "@/components/InterestGroups";
import { ExeComSection } from "@/components/ExeComSection";
import { GallerySection } from "@/components/GallerySection";
import { Footer } from "@/components/Footer";
import { chapter, highlights, type UpcomingEvent } from "@/lib/data";
import { getMulearnData } from "@/lib/mulearn";

export const revalidate = 300;

async function getPortalUpcomingEvents(): Promise<UpcomingEvent[] | undefined> {
  const configured =
    process.env.NEXT_PUBLIC_PORTAL_URL ||
    (process.env.NODE_ENV !== "production" ? "http://localhost:3001" : "");
  const portalUrl = configured.replace(/\/+$/, "");
  if (!portalUrl) return undefined;

  try {
    const res = await fetch(`${portalUrl}/api/public/events`, {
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

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const items = (json.events ?? [])
      .filter((ev) => ev.status === "published")
      .map((ev) => {
        const start = ev.event_sort_date
          ? new Date(`${ev.event_sort_date}T00:00:00`)
          : null;
        const dayDiff =
          start && !Number.isNaN(start.getTime())
            ? Math.round((start.getTime() - today.getTime()) / 86_400_000)
            : Number.POSITIVE_INFINITY;

        return { ev, dayDiff };
      })
      // Keep today's events plus anything still ahead.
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
            : undefined,
          status: dayDiff <= 0 ? "running" : "coming-soon",
        };
      });
    return items.length > 0 ? items : undefined;
  } catch {
    return undefined;
  }
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.44fr_0.56fr] lg:gap-16 items-start mb-10 sm:mb-14">
      <div>
        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3.5 py-1 text-[#0B2463] shadow-[2px_2px_0_var(--ink)]">
          <span className="h-2 w-2 rounded-full bg-[var(--coral)]" aria-hidden="true" />
          <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">
            {label}
          </p>
        </div>
        <h2 className="font-display text-[clamp(38px,5.2vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
          {title}
        </h2>
      </div>
      <p className="max-w-[700px] text-[16px] sm:text-[17px] leading-[1.85] text-[var(--ink-muted)] lg:pt-10">
        {description}
      </p>
    </div>
  );
}

export default async function Home() {
  const [mulearnData, portalUpcomingEvents] = await Promise.all([
    getMulearnData(),
    getPortalUpcomingEvents(),
  ]);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <ScrollProgress />
      <Navbar />
      <ChatbotTrigger />
      <div id="home">
        <PoolHeaderPlouf liveStats={mulearnData.stats} />
      </div>

      {/* About */}
      <section id="about" className="mobile-section lido-tile-bg relative border-t-2 border-[var(--ink)] bg-[var(--bg)]">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-14 sm:py-24 lg:py-28">
          <SectionHeading
            label="Lane 01 · About"
            title="A deck where curiosity becomes capability."
            description={chapter.about}
          />

          <div className="hidden gap-6 md:grid md:grid-cols-3">
            {highlights.map((item, i) => {
              const chipBg =
                i === 0
                  ? "bg-[var(--sun)] text-[#0B2463]"
                  : i === 1
                    ? "bg-[var(--coral)] text-white"
                    : "bg-[var(--mint)] text-[#0B2463]";
              return (
                <div
                  key={item.title}
                  className="group rounded-[1.75rem] border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-6 sm:p-7 shadow-[5px_5px_0_var(--ink)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--ink)]"
                >
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[var(--ink)] font-word text-[16px] ${chipBg}`}>
                      0{i + 1}
                    </span>
                    <span className="h-[2px] flex-1 bg-[var(--line)]" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Lane 0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-[28px] font-black uppercase leading-none tracking-[-0.01em] text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-[1.75] text-[var(--ink-muted)]">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="my-8 hidden lido-rope md:block" aria-hidden="true" />

          <div className="mt-8 hidden gap-6 rounded-[1.75rem] border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-6 shadow-[5px_5px_0_var(--ink)] sm:grid sm:grid-cols-3 sm:p-8 md:mt-0">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--coral)]">What we do</p>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--ink)]">Workshops, hackathons, learning circles, and mentorship that help students grow beyond the classroom.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--brand)]">Who it&apos;s for</p>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--ink)]">Any CEC student who wants to learn new skills, meet builders, and turn ideas into real projects.</p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">How to join</p>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--ink)]">Sign up on the µLearn platform and connect with the CHN chapter on Discord to start learning with us.</p>
            </div>
          </div>

          <div className="divide-y-2 divide-[var(--line)] rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] shadow-[4px_4px_0_var(--ink)] md:hidden">
            {[
              { title: "Peer learning", text: highlights[0].text },
              { title: "Real projects", text: highlights[1].text },
              { title: "Growth mindset", text: highlights[2].text },
            ].map((item, index) => (
              <details key={item.title} className="group px-4">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3">
                    <span className="font-word text-xs text-[var(--coral)]">0{index + 1}</span>
                    <span className="font-display text-xl font-black uppercase text-[var(--ink)]">{item.title}</span>
                  </span>
                  <span className="text-xl leading-none text-[var(--brand)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 pl-8 text-sm leading-6 text-[var(--ink-muted)]">{item.text}</p>
              </details>
            ))}
          </div>

          <div className="mt-4 grid gap-2.5 sm:hidden">
            {[
              ["What we do", "Workshops, hackathons, learning circles, and mentorship that help students grow beyond the classroom."],
              ["Who it's for", "Any CEC student who wants to learn new skills, meet builders, and turn ideas into real projects."],
              ["How to join", "Sign up on the µLearn platform and connect with the CHN chapter on Discord to start learning with us."],
            ].map(([title, text]) => (
              <details key={title} className="group rounded-xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-4 shadow-[3px_3px_0_var(--ink)]">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                  {title}<span className="text-lg text-[var(--coral)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-sm leading-6 text-[var(--ink-muted)]">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Achievements />

      <UpcomingEvents portalEvents={portalUpcomingEvents} />

      <EventsShowcase />

      <InterestGroups />

      <GallerySection />

      <ExeComSection />

      {/* Connect */}
      <section id="connect" className="mobile-section relative border-t-2 border-[var(--ink)] bg-[var(--bg)]">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] border-2 border-[var(--ink)] bg-[#1B5FD0] p-6 text-[#F7F1E3] shadow-[5px_5px_0_var(--ink)] sm:p-10 sm:shadow-[8px_8px_0_var(--ink)] lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10 lg:p-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(11,36,99,.45) 0 2px, transparent 2px 64px), repeating-linear-gradient(90deg, rgba(11,36,99,.45) 0 2px, transparent 2px 64px)",
              }}
              aria-hidden="true"
            />
            <div className="relative max-w-[720px]">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] px-3.5 py-1 text-[#0B2463] shadow-[2px_2px_0_#0B2463]">
                <span className="h-2 w-2 rounded-full bg-[var(--coral)]" aria-hidden="true" />
                <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">Dive In · Connect</p>
              </div>
              <h2 className="font-display text-[clamp(42px,6vw,76px)] font-black uppercase leading-[0.92] tracking-[-0.01em] text-[#F7F1E3]">
                Your next chapter{" "}
                <span className="text-[var(--sun)]">starts here.</span>
              </h2>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.8] text-[#F7F1E3]/90">
                Join the <span className="normal-case">µ</span>Learn network, plug into the CHN community, and find people who build with you.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={chapter.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] px-6 py-3.5 text-[14px] font-bold text-[#0B2463] shadow-[4px_4px_0_#0B2463] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white"
                >
                  Join µLearn
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={chapter.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[#F7F1E3] px-6 py-3.5 text-[14px] font-bold text-[#0B2463] shadow-[4px_4px_0_#0B2463] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--mint)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Discord
                </a>
              </div>
            </div>

            <div className="relative mt-8 grid w-full gap-3 sm:grid-cols-2 lg:mt-0 lg:w-auto lg:min-w-[270px] lg:grid-cols-1">
              <a href={chapter.instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-[#0B2463] bg-[#F7F1E3] px-5 py-3.5 text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)]">
                <span className="flex items-center gap-3 text-[14px] font-bold"><Instagram className="h-4 w-4 text-[var(--coral)]" /> Instagram</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={chapter.linkedinUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-[#0B2463] bg-[#F7F1E3] px-5 py-3.5 text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)]">
                <span className="flex items-center gap-3 text-[14px] font-bold"><Linkedin className="h-4 w-4 text-[#1B5FD0]" /> LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={`mailto:${chapter.email}`} className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-[#0B2463] bg-[#F7F1E3] px-5 py-3.5 text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)]">
                <span className="flex items-center gap-3 text-[14px] font-bold"><Mail className="h-4 w-4 text-[#0F3C93]" /> Email</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <div className="flex items-center gap-3 rounded-2xl border-2 border-[#0B2463] bg-[var(--mint)] px-5 py-3.5 text-[14px] font-bold text-[#0B2463] shadow-[3px_3px_0_#0B2463]">
                <MapPin className="h-4 w-4 text-[#0B2463]" />
                <span>Chengannur, Kerala</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
