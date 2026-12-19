import type { Metadata } from "next";
import Image from "@/components/ChapterImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { chapter } from "@/lib/data";
import {
  getAvailability,
  getFocusPoints,
  getRoleFocus,
  getRoleSummary,
  getTeamMemberBySlug,
  getTeamMemberNeighbors,
  teamDirectory,
  type TeamGroupLabel,
} from "@/lib/team";

export function generateStaticParams() {
  return teamDirectory.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = getTeamMemberBySlug(slug);
  if (!record) return { title: "Member not found | µLearn CHN" };

  const summary = getRoleSummary(record.member, record.group);
  return {
    title: `${record.member.name} — ${record.member.role} | µLearn CHN`,
    description: summary,
    openGraph: {
      title: `${record.member.name} | µLearn CHN`,
      description: summary,
      images: [{ url: record.member.image }],
    },
  };
}

const GROUP_CONTEXT: Record<TeamGroupLabel, string> = {
  "Chapter Leadership":
    "Works at the chapter level — aligning the team, representing µLearn CHN, and keeping the community pointed at meaningful outcomes.",
  "Core Team Leads":
    "Leads a function inside the core team, setting the standard and keeping execution tight across events and programs.",
  "Core Team":
    "Supports the chapter's day-to-day engine — from logistics and design to content, media, and community touchpoints.",
  "Interest Group Lead":
    "Runs a domain track inside the chapter's peer-learning model, where students learn together and ship real projects.",
};

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const record = getTeamMemberBySlug(slug);
  if (!record) notFound();

  const { member, group } = record;
  const summary = getRoleSummary(member, group);
  const roleFocus = getRoleFocus(member, group);
  const focusPoints = getFocusPoints(member, group);
  const availability = getAvailability(member);
  const { previous, next } = getTeamMemberNeighbors(slug);
  const position = teamDirectory.findIndex((entry) => entry.slug === slug) + 1;

  const socials = [
    { label: "Portfolio", href: member.portfolio, icon: Globe },
    { label: "LinkedIn", href: member.linkedin, icon: Linkedin },
    { label: "GitHub", href: member.github, icon: Github },
    { label: "Instagram", href: member.instagram, icon: Instagram },
  ].filter((social) => Boolean(social.href));

  const primaryLink = member.linkedin || member.portfolio || chapter.discordUrl;
  const primaryLabel = member.linkedin
    ? "Connect on LinkedIn"
    : member.portfolio
      ? "Visit portfolio"
      : "Connect on Discord";
  const primaryIcon = member.linkedin
    ? Linkedin
    : member.portfolio
      ? Globe
      : MessageCircle;
  const PrimaryIcon = primaryIcon;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    image: member.image,
    description: summary,
    worksFor: {
      "@type": "Organization",
      name: chapter.fullName,
    },
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <Navbar />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16)_0%,transparent_68%)] blur-2xl" />
        <div className="absolute top-[38%] left-[-10%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.1)_0%,transparent_70%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.32]"
          style={{
            backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            maskImage:
              "radial-gradient(ellipse 72% 58% at 50% 20%, black 25%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 72% 58% at 50% 20%, black 25%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-[var(--ink-muted)]"
        >
          <Link href="/" className="transition-colors hover:text-[var(--brand)]">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link
            href="/#team"
            className="transition-colors hover:text-[var(--brand)]"
          >
            Team
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-[var(--ink)]">{member.name}</span>
        </nav>

        {/* Hero */}
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2 shadow-[0_4px_16px_rgba(18,19,26,0.04)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--brand)]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                {group} &middot; {pad2(position)} / {pad2(teamDirectory.length)}
              </p>
            </div>

            <h1 className="font-display text-[clamp(40px,6vw,76px)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
              {member.name}
            </h1>
            <p className="mt-4 text-[16px] font-medium text-[var(--brand)] sm:text-[18px]">
              {member.role}
            </p>
            <p className="mt-6 max-w-[600px] text-[15px] leading-[1.85] text-[var(--ink-muted)] sm:text-[16px]">
              {summary}
            </p>

            <div className="mt-7 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                Availability
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[var(--ink-muted)]">
                {availability}
              </p>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={primaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(46,133,254,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                <PrimaryIcon className="h-4 w-4" />
                {primaryLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/#team"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-3.5 text-[13px] font-semibold text-[var(--ink)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:text-[var(--brand)]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                All members
              </Link>
            </div>
          </div>

          {/* Portrait card */}
          <div className="order-1 mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:order-2 lg:mx-0 lg:max-w-[460px] lg:justify-self-end">
            <div className="relative pt-3">
              <span
                className="absolute left-1/2 -top-[3px] z-10 h-5 w-3 -translate-x-1/2 rounded-b-sm border border-[var(--line-strong)] bg-[var(--bg-elev)] shadow-sm"
                aria-hidden="true"
              />
              <div className="group relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--bg-elev)] p-4 shadow-[0_20px_50px_rgba(18,19,26,0.1)]">
                <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  <span>
                    <span className="normal-case">µ</span>LEARN CHN
                  </span>
                  <span className="font-display tabular-nums text-[var(--brand)]">
                    {pad2(position)}
                  </span>
                </div>

                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)]">
                  {member.thumbnail && <Image src={member.thumbnail} alt="" fill className="object-cover" />}
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) min(84vw, 306px), (max-width: 1024px) 386px, 426px"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="mt-4 flex flex-wrap items-start justify-between gap-2 px-1 pb-1">
                  <div className="min-w-0">
                    <p className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {member.name}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-[var(--brand)]">
                      {member.role}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                    {group}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <section className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  Role focus
                </h2>
                <Sparkles className="h-4 w-4 text-[var(--brand)]" />
              </div>
              <p className="mt-3 text-[14px] leading-[1.8] text-[var(--ink-muted)]">
                {roleFocus}
              </p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {focusPoints.map((point, index) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3.5"
                  >
                    <span className="font-display text-[11px] font-semibold tabular-nums text-[var(--brand)]">
                      0{index + 1}
                    </span>
                    <p className="mt-2 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                About
              </h2>
              <p className="mt-3 text-[14px] leading-[1.85] text-[var(--ink-muted)]">
                {GROUP_CONTEXT[group]}
              </p>
              <p className="mt-3 text-[14px] leading-[1.85] text-[var(--ink-muted)]">
                Part of the {group.toLowerCase()} at µLearn {chapter.code} —
                building a campus where students learn together, ship real
                projects, and grow into the people they want to become.
              </p>
            </section>
          </div>

          <div className="space-y-4">
            <section className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Connect
              </h2>

              {member.muid && (
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-[11.5px] text-[var(--ink-muted)]">
                  <User className="h-3 w-3 text-[var(--brand)]" />
                  {member.muid}
                </div>
              )}

              <div className="mt-4 space-y-2">
                {socials.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                    Personal handles are being added. Reach out through the
                    chapter Discord for now.
                  </p>
                ) : (
                  socials.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="truncate text-[12.5px] font-semibold text-[var(--ink)]">
                            {social.label}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--brand)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    );
                  })
                )}
              </div>

              <a
                href={chapter.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <span className="text-[12.5px] font-semibold text-[var(--ink)]">
                    Follow µLearn CHN
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--brand)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="mt-2 space-y-2">
                <a
                  href={chapter.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[var(--ink)]">
                      Say hi on Discord
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--brand)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`mailto:${chapter.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[var(--ink)]">
                      Email the chapter
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--brand)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </section>

            <section className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-[var(--shadow)] sm:p-6">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16),transparent_70%)] blur-2xl"
                aria-hidden="true"
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                The chapter
              </p>
              <h2 className="mt-2 font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                µLearn {chapter.code}
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                {chapter.fullName}
              </p>
              <Link
                href="/#about"
                className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--brand)] transition-colors hover:text-[var(--brand-ink)]"
              >
                Explore the chapter
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </section>
          </div>
        </div>

        {/* Prev / next */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {[
            { label: "Previous", entry: previous, align: "left" as const },
            { label: "Next", entry: next, align: "right" as const },
          ].map((item) => (
            <Link
              key={item.label}
              href={`/team/${item.entry.slug}`}
              className={`group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4 shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--line-strong)] ${
                item.align === "right" ? "sm:flex-row-reverse sm:text-right" : ""
              }`}
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--bg-soft)]">
                <Image
                  src={item.entry.member.thumbnail ?? item.entry.member.image}
                  alt={item.entry.member.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  {item.label} member
                </p>
                <p className="mt-1 truncate text-[13px] font-semibold text-[var(--ink)]">
                  {item.entry.member.name}
                </p>
                <p className="truncate text-[11px] text-[var(--brand)]">
                  {item.entry.member.role}
                </p>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-all duration-300 group-hover:text-[var(--brand)] ${
                  item.align === "left"
                    ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    : "rotate-180 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
                }`}
              />
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-[12px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {chapter.fullName}. Powered by GTech
            µLearn.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand)]"
          >
            Back to µLearn CHN
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
