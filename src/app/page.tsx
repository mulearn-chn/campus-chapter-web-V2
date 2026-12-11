import { ArrowUpRight, MapPin, Mail, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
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
    <div className="grid gap-8 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16 items-start mb-12 sm:mb-14">
      <div>
        <div className="flex items-center gap-4 mb-5">
          <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[var(--brand)]">
            {label}
          </p>
        </div>
        <h2 className="font-display text-[clamp(30px,4.5vw,56px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
          {title}
        </h2>
      </div>
      <p className="max-w-[700px] text-[16px] sm:text-[17px] leading-[1.9] text-[var(--ink-muted)] lg:pt-10">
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
      <Hero liveStats={mulearnData.stats} />

      {/* About */}
      <section id="about" className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <SectionHeading
            label="About the chapter"
            title="A place where curiosity becomes capability."
            description={chapter.about}
          />

          <div className="hidden gap-5 md:grid md:grid-cols-3">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-6 sm:p-7 shadow-[0_6px_24px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(46,133,254,0.25)] hover:shadow-[0_16px_36px_rgba(18,19,26,0.08)]"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--brand-soft)] text-[var(--brand)] font-display text-[14px] font-semibold">
                    0{i + 1}
                  </span>
                  <span className="h-px flex-1 bg-[var(--line)] group-hover:bg-[rgba(46,133,254,0.2)] transition-colors" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[22px] tracking-[-0.01em] text-[var(--ink)]">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.8] text-[var(--ink-muted)]">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 hidden gap-4 rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-6 sm:grid sm:grid-cols-3 sm:p-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">What we do</p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[var(--ink)]">Workshops, hackathons, learning circles, and mentorship that help students grow beyond the classroom.</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">Who it's for</p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[var(--ink)]">Any CEC student who wants to learn new skills, meet builders, and turn ideas into real projects.</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">How to join</p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[var(--ink)]">Sign up on the µLearn platform and connect with the CHN chapter on Discord to start learning with us.</p>
            </div>
          </div>

          <div className="divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] sm:hidden">
            {[
              { title: "Peer learning", text: highlights[0].text },
              { title: "Real projects", text: highlights[1].text },
              { title: "Growth mindset", text: highlights[2].text },
            ].map((item, index) => (
              <details key={item.title} className="group px-4">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center gap-3">
                    <span className="font-display text-xs text-[var(--brand)]">0{index + 1}</span>
                    <span className="font-display text-base text-[var(--ink)]">{item.title}</span>
                  </span>
                  <span className="text-xl leading-none text-[var(--brand)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 pl-8 text-sm leading-6 text-[var(--ink-muted)]">{item.text}</p>
              </details>
            ))}
          </div>

          <div className="mt-3 grid gap-2 sm:hidden">
            {[
              ["What we do", "Workshops, hackathons, learning circles, and mentorship that help students grow beyond the classroom."],
              ["Who it's for", "Any CEC student who wants to learn new skills, meet builders, and turn ideas into real projects."],
              ["How to join", "Sign up on the µLearn platform and connect with the CHN chapter on Discord to start learning with us."],
            ].map(([title, text]) => (
              <details key={title} className="group rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                  {title}<span className="text-lg text-[var(--brand)] transition-transform group-open:rotate-45">+</span>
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
      <section id="connect" className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="grid gap-8 rounded-[2rem] border border-[var(--line)] bg-[var(--bg-elev)] p-8 sm:p-10 lg:p-12 shadow-[var(--shadow)] lg:grid-cols-[1fr_auto] lg:items-end overflow-hidden relative">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.14),transparent_70%)] blur-2xl pointer-events-none" aria-hidden="true" />
            <div className="relative max-w-[720px]">
              <div className="flex items-center gap-4 mb-5">
                <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
                <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[var(--brand)]">Connect</p>
              </div>
              <h2 className="font-display text-[clamp(30px,4.8vw,60px)] leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
                Your next chapter starts here.
              </h2>
              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.85] text-[var(--ink-muted)]">
                Join the µLearn network, plug into the CHN community, and find people who build with you.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={chapter.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(46,133,254,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(46,133,254,0.3)]"
                >
                  Join µLearn
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={chapter.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-6 py-3.5 text-[14px] font-semibold text-[var(--ink)] transition-all duration-300 hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Discord
                </a>
              </div>
            </div>

            <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-1 min-w-[260px]">
              <a href={chapter.instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] px-5 py-4 transition-all duration-300 hover:border-[rgba(46,133,254,0.25)] hover:bg-[var(--bg-elev)]">
                <span className="flex items-center gap-3 text-[14px] font-medium text-[var(--ink)]"><Instagram className="h-4 w-4 text-[var(--brand)]" /> Instagram</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--brand)] transition-colors" />
              </a>
              <a href={chapter.linkedinUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] px-5 py-4 transition-all duration-300 hover:border-[rgba(46,133,254,0.25)] hover:bg-[var(--bg-elev)]">
                <span className="flex items-center gap-3 text-[14px] font-medium text-[var(--ink)]"><Linkedin className="h-4 w-4 text-[var(--brand)]" /> LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--brand)] transition-colors" />
              </a>
              <a href={`mailto:${chapter.email}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] px-5 py-4 transition-all duration-300 hover:border-[rgba(46,133,254,0.25)] hover:bg-[var(--bg-elev)]">
                <span className="flex items-center gap-3 text-[14px] font-medium text-[var(--ink)]"><Mail className="h-4 w-4 text-[var(--brand)]" /> Email</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--brand)] transition-colors" />
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] px-5 py-4 text-[14px] text-[var(--ink-muted)]">
                <MapPin className="h-4 w-4 text-[var(--brand)]" />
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
