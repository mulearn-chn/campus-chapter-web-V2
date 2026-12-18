"use client";

import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Code2,
  Compass,
  GraduationCap,
  Heart,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { chapter } from "@/lib/data";
import { MuSymbol, MulearnChnLogo, MulearnLogo } from "../Logo";

function DiscordIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.765.469 3.484 1.359 5L2 22l5.156-1.344c1.469.797 3.141 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969C22 6.453 17.547 2 12.031 2Zm5.828 14.125c-.25.703-1.453 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.437-.141-1-.328-1.719-.641-3.031-1.312-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.062-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.312.391-.453.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.703.797 2 .953.297.141.484.219.563.344.078.125.078.719-.172 1.422Z" />
    </svg>
  );
}

const tickerPillars = [
  { label: "Peer Learning", icon: Heart },
  { label: "Proof of Work", icon: ShieldCheck },
  { label: "Learn by Doing", icon: GraduationCap },
  { label: "Mentor by Sharing", icon: Users },
  { label: "Ship in Public", icon: Rocket },
  { label: "Earn Karma Points", icon: Award },
  { label: "Interest Groups", icon: Compass },
  { label: "Open Collaboration", icon: Code2 },
];

const chapterLinks = [
  { label: "About Chapter", href: "#about" },
  { label: "Events Corner", href: "#upcoming" },
  { label: "Events Archive", href: "#events" },
  { label: "Interest Groups", href: "#interest-groups" },
  { label: "ExeCom Team", href: "#team" },
];

const resourceLinks = [
  { label: "µLearn Platform", href: "https://mulearn.org" },
  { label: "Join µLearn", href: chapter.joinUrl },
  { label: "Discord Community", href: chapter.discordUrl },
  { label: "WhatsApp Channel", href: chapter.whatsappUrl },
  { label: "Instagram Feed", href: chapter.instagramUrl },
  { label: "LinkedIn Page", href: chapter.linkedinUrl },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mobile-section relative overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]">
      {/* Top chapter crest strip */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8">
          {/* Left: Multi-element Campus Identity Composition */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            {/* Orbital µ crest chip */}
            <div className="relative inline-flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2.5 shadow-sm">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] border border-[rgba(46,133,254,0.22)]">
                <MuSymbol className="h-4 w-auto" variant="color" />
                <span
                  className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-elev)] bg-emerald-500"
                  aria-hidden="true"
                />
              </div>
              <div className="leading-tight">
                <p className="font-mono text-[9px] font-semibold tracking-[0.2em] uppercase text-[var(--brand)]">
                  Active Chapter
                </p>
                <p className="font-display text-xs font-bold tracking-tight text-[var(--ink)] mt-0.5">
                  CEC · CHN
                </p>
              </div>
            </div>

            {/* Layered technical micro-pills */}
            <div className="flex flex-col gap-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-2.5 py-1 text-[10px] font-mono text-[var(--ink-muted)]">
                <Terminal className="h-3 w-3 text-[var(--brand)]" />
                <span>5 Interest Groups</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg-soft)] px-2.5 py-1 text-[10px] font-mono text-[var(--ink-muted)]">
                <MapPin className="h-3 w-3 text-[var(--brand)]" />
                <span>Chengannur, KL</span>
              </div>
            </div>
          </div>

          {/* Center: Official µLearn CHN Logo + Tagline */}
          <div className="flex flex-col items-center text-center">
            <MulearnChnLogo className="h-11 sm:h-12 w-auto" variant="color" />
            <p className="mt-3 text-sm text-[var(--ink-muted)] max-w-md leading-relaxed">
              Students learning together. Building together. Shipping together.
            </p>
          </div>

          {/* Right: Clean geometric CEC campus emblem */}
          <div className="flex items-center justify-center md:justify-end gap-3.5">
            <div className="text-right">
              <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                Est. 1993
              </p>
              <p className="font-display text-sm font-bold tracking-tight text-[var(--ink)]">
                Chengannur
              </p>
            </div>
            <div
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-sm"
              aria-label="College of Engineering Chengannur emblem"
            >
              <svg
                viewBox="0 0 36 36"
                className="h-6 w-6 text-[var(--brand)]"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="4"
                  y="4"
                  width="28"
                  height="28"
                  rx="8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeOpacity="0.35"
                />
                <path
                  d="M11 24V14.5L18 10L25 14.5V24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 24V18.5H21V24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="14.2" r="1.3" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous value-pillar ticker strip */}
      <div className="footer-marquee-group border-y border-[var(--line)] bg-[var(--bg-elev)] py-3.5 overflow-hidden select-none">
        <div className="footer-marquee-track items-center">
          {[...tickerPillars, ...tickerPillars].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.label}-${idx}`}
                className="flex items-center gap-3 px-6 border-r border-[var(--line)] whitespace-nowrap"
              >
                <Icon className="h-3.5 w-3.5 text-[var(--brand)] shrink-0" />
                <span className="text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-[var(--ink)]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main footer body + layered backdrop watermark */}
      <div className="relative overflow-hidden">
        {/* Giant subtle watermark behind lower grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden leading-none"
        >
          <span
            className="font-display font-extrabold uppercase tracking-[-0.04em] whitespace-nowrap translate-y-[18%]"
            style={{
              fontSize: "clamp(72px, 14.5vw, 220px)",
              backgroundImage:
                "linear-gradient(180deg, rgba(46,133,254,0.14) 0%, rgba(46,133,254,0.03) 78%, transparent 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            <span className="normal-case">µ</span>Learn CHN
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
            {/* Brand column */}
            <div className="md:col-span-5 lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <MulearnLogo className="h-5 w-auto" variant="color" />
                <span className="h-4 w-px bg-[var(--line-strong)]" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[var(--ink)]">
                    CHN
                  </p>
                  <p className="text-[9px] font-mono font-semibold tracking-[0.18em] uppercase text-[var(--brand)]">
                    Campus Chapter
                  </p>
                </div>
              </div>

              <p className="text-sm leading-[1.8] text-[var(--ink-muted)] max-w-sm">
                College of Engineering Chengannur&apos;s official chapter of the GTech{" "}
                <span className="normal-case">µ</span>Learn Foundation — empowering students through peer learning circles, hands-on workshops, and public proof of work.
              </p>

              <div>
                <p className="text-[10px] font-mono font-semibold tracking-[0.22em] uppercase text-[var(--ink-muted)] mb-3">
                  Socials &amp; Channels
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={chapter.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Discord Community"
                    title="Discord Community"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                  >
                    <DiscordIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={chapter.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Official Channel"
                    title="WhatsApp Official Channel"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={chapter.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={chapter.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${chapter.email}`}
                    aria-label="Email"
                    title="Email"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Chapter sections column */}
            <div className="md:col-span-3 lg:col-span-2">
              <p className="text-[10px] font-mono font-semibold tracking-[0.22em] uppercase text-[var(--ink-muted)] mb-4">
                Explore
              </p>
              <ul className="space-y-3">
                {chapterLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group flex items-center justify-between border-b border-[var(--line)] pb-2 text-[13px] text-[var(--ink-muted)] transition-colors hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--ink)]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources & External Links column */}
            <div className="md:col-span-4 lg:col-span-3">
              <p className="text-[10px] font-mono font-semibold tracking-[0.22em] uppercase text-[var(--ink-muted)] mb-4">
                Network &amp; Contact
              </p>
              <ul className="space-y-3">
                {resourceLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border-b border-[var(--line)] pb-2 text-[13px] text-[var(--ink-muted)] transition-colors hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--ink)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${chapter.email}`}
                    className="group flex items-center justify-between border-b border-[var(--line)] pb-2 text-[13px] text-[var(--ink-muted)] transition-colors hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--ink)]"
                  >
                    <span className="truncate">{chapter.email}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Right column: Back to Top + Architectural Chapter Manifesto Card */}
            <div className="md:col-span-12 lg:col-span-3 flex flex-col justify-between gap-5">
              <div className="flex lg:justify-end">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="group inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-elev)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  <span>Back to Top</span>
                  <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
                </button>
              </div>

              <div className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-[0.18em] uppercase text-[var(--brand)]">
                    <Sparkles className="h-3 w-3" />
                    Chapter Ethos
                  </span>
                  <Layers className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </div>

                <p className="font-display text-lg font-bold leading-snug tracking-tight text-[var(--ink)]">
                  Small circles.
                  <br />
                  <span className="text-[var(--brand)]">Real proof of work.</span>
                </p>

                <div className="mt-4 pt-3.5 border-t border-[var(--line)] flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--brand)] shrink-0" />
                  <span className="truncate">{chapter.name}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 pt-6 border-t border-[var(--line)] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[12px] text-[var(--ink-muted)]">
            <p>
              © {new Date().getFullYear()} <span className="normal-case">µ</span>Learn CHN Chapter. All rights reserved.
            </p>

            <p className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
              <span>
                Built for <span className="text-[var(--ink)] font-medium">CEC Chengannur</span>
              </span>
            </p>

            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
              Powered by GTech <span className="normal-case">µ</span>Learn
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
