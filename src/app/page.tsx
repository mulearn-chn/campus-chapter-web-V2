import Image from "next/image";
import { ArrowUpRight, CalendarDays, MapPin, Mail, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PageLoader } from "@/components/PageLoader";
import { ChatbotTrigger } from "@/components/ChatbotTrigger";
import { Achievements } from "@/components/Achievements";
import { EventArchive } from "@/components/EventArchive";
import { Leaderboard } from "@/components/Leaderboard";
import { chapter, events, gallery, highlights, team } from "@/lib/data";
import { getMulearnData } from "@/lib/mulearn";

export const revalidate = 3600;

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
  const mulearnData = await getMulearnData();

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <PageLoader />
      <Navbar />
      <ChatbotTrigger />
      <Hero liveStats={mulearnData.stats} />

      {/* About */}
      <section id="about" className="relative border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <SectionHeading
            label="About the chapter"
            title="A place where curiosity becomes capability."
            description={chapter.about}
          />

          <div className="grid gap-5 md:grid-cols-3">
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

          <div className="mt-8 grid gap-4 sm:grid-cols-3 rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-6 sm:p-8">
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
        </div>
      </section>

      <Achievements />

      {/* Events */}
      <section id="events" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <SectionHeading
            label="Events"
            title="Moments that move the campus."
            description="Workshops, hackathons, learning sprints, and community sessions — built to make students do more than just attend."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {events.map((event) => (
              <article
                key={event.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-[0_6px_24px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(18,19,26,0.08)]"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden bg-[var(--bg-soft)]">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center rounded-full bg-[var(--bg-elev)]/92 backdrop-blur px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--ink)] border border-[var(--line)]">
                    {event.tag}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--brand)]">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <span>{event.month} {event.date}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[22px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.75] text-[var(--ink-muted)]">
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <EventArchive />
        </div>
      </section>

      <Leaderboard data={mulearnData} />

      {/* Gallery */}
      <section id="gallery" className="relative border-t border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <SectionHeading
            label="Gallery"
            title="Proof of a chapter in motion."
            description="A glimpse of the people, energy, and moments behind µLearn CHN — from sessions and workshops to the community that makes it real."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((src, i) => (
              <div
                key={src}
                className={`group relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-soft)] shadow-[0_6px_24px_rgba(18,19,26,0.04)] ${
                  i === 0 ? "sm:col-span-2 lg:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={src}
                  alt={`µLearn CHN community moment ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <SectionHeading
            label="Team"
            title="The people behind the momentum."
            description="The core team and leads who guide, support, and keep the µLearn CHN community moving forward."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <article
                key={member.name}
                className="group rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[0_6px_24px_rgba(18,19,26,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(46,133,254,0.25)] hover:shadow-[0_16px_36px_rgba(18,19,26,0.08)]"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[var(--bg-soft)] border border-[var(--line)]">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--brand)]">
                      {member.role}
                    </p>
                    <h3 className="mt-2 font-display text-[22px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                      {member.name}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-[14px] text-[var(--ink-muted)]">
            And a wider team of co-leads, designers, content, media, and interest group leads who make every initiative happen.
          </p>
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="relative border-t border-[var(--line)] bg-[var(--bg)]">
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

          <div className="mt-8 flex flex-col gap-3 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[var(--ink-muted)]">
            <p>© {new Date().getFullYear()} {chapter.fullName}. Powered by GTech µLearn.</p>
            <p className="text-[12px]">Built for the CHN community.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
