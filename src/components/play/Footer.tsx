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
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  ShieldCheck,
  Terminal,
  Users,
} from "lucide-react";
import { chapter, interestGroups } from "@/lib/data";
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
  { label: "About", href: "/#about" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Upcoming events", href: "/#upcoming" },
  { label: "Event archive", href: "/#events" },
  { label: "Learning tracks", href: "/#interest-groups" },
  { label: "Gallery", href: "/#gallery" },
  { label: "ExeCom", href: "/#team" },
  { label: "Connect", href: "/#connect" },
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
    if (location.hash) window.history.replaceState(window.history.state, "", location.pathname + location.search);
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className="relative overflow-hidden border-t-2 border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)]">
      {/* Top chapter crest strip */}
      <div className="mx-auto hidden max-w-[1400px] px-4 py-7 lg:block sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(260px,34%)_1fr] items-center gap-6">
          {/* Left: Multi-element Campus Identity Composition */}
          <div className="hidden flex-wrap items-center justify-start gap-3 lg:flex">
            <div className="relative inline-flex items-center gap-3 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-3.5 py-2.5 shadow-[4px_4px_0_var(--ink)]">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0B2463] bg-[var(--sun)]">
                <MuSymbol className="h-4 w-auto" variant="color" />
                <span
                  className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-[#0B2463] bg-[var(--mint)]"
                  aria-hidden="true"
                />
              </div>
              <div className="leading-tight">
                <p className="font-mono text-[9.5px] font-bold tracking-[0.18em] uppercase text-[var(--coral)]">
                  Active Chapter
                </p>
                <p className="font-word text-xs tracking-tight text-[var(--ink)] mt-0.5">
                  CEC · CHN
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--ink)]">
                <Terminal className="h-3 w-3 text-[var(--coral)]" />
                <span>{interestGroups.length} Interest Groups</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink)] bg-[var(--bg-elev)] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--ink)]">
                <MapPin className="h-3 w-3 text-[var(--brand)]" />
                <span>Chengannur, KL</span>
              </div>
            </div>
          </div>

          {/* Center: Official µLearn CHN Logo + Tagline */}
          <div className="flex flex-col items-center text-center">
            <MulearnChnLogo className="h-11 sm:h-12 w-auto" variant="auto" />
            <p className="mt-3 text-sm font-medium text-[var(--ink-muted)] max-w-md leading-relaxed">
              A peer learning community at College of Engineering Chengannur.
            </p>
          </div>

          {/* Right: Clean geometric CEC campus emblem */}
          <div className="hidden items-center justify-end gap-3.5 lg:flex">
            <div className="text-center md:text-right">
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--coral)]">
                Est. 1993
              </p>
              <p className="font-display text-2xl font-black uppercase leading-none text-[var(--ink)]">
                Chengannur
              </p>
            </div>
            <div
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#0B2463] bg-[var(--sun)] shadow-[3px_3px_0_#0B2463]"
              aria-label="College of Engineering Chengannur emblem"
            >
              <svg
                viewBox="0 0 36 36"
                className="h-6 w-6 text-[#0B2463]"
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
                  strokeWidth="1.8"
                />
                <path
                  d="M11 24V14.5L18 10L25 14.5V24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 24V18.5H21V24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="14.2" r="1.4" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Vibrant Sunny Gold Value-Pillar Ticker Ribbon */}
      <div className="footer-marquee-group border-y-2 border-[#0B2463] bg-[var(--sun)] py-3.5 text-[#0B2463] overflow-hidden select-none">
        <div className="footer-marquee-track items-center">
          {[...tickerPillars, ...tickerPillars].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.label}-${idx}`}
                aria-hidden={idx >= tickerPillars.length}
                className="flex items-center gap-3 px-6 border-r-2 border-[#0B2463]/20 whitespace-nowrap"
              >
                <Icon className="h-4 w-4 text-[var(--coral)] shrink-0" />
                <span className="font-display text-[20px] font-black tracking-[0.04em] uppercase leading-none">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Deep Navy Lido Footer Body */}
      <div className="relative overflow-hidden bg-[#0B2463] text-[#F7F1E3]">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(247,241,227,.3) 0 1px, transparent 1px 64px), repeating-linear-gradient(90deg, rgba(247,241,227,.3) 0 1px, transparent 1px 64px)",
          }}
          aria-hidden="true"
        />

        {/* Giant subtle watermark behind lower grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden leading-none"
        >
          <span
            className="font-word uppercase tracking-[-0.02em] whitespace-nowrap translate-y-[18%]"
            style={{
              fontSize: "clamp(38px, 14vw, 220px)",
              backgroundImage:
                "linear-gradient(180deg, rgba(255,200,61,0.16) 0%, rgba(27,95,208,0.06) 78%, transparent 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            <span className="normal-case">µ</span>Learn CHN
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-9 sm:pt-16 pb-[calc(5rem+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-12 md:gap-6 xl:gap-10">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-5 lg:col-span-4 space-y-5">
              <div className="flex items-center gap-3">
                <MulearnLogo className="h-7 w-auto" variant="white" />
                <span className="h-4 w-[2px] bg-white/25" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--sun)]">
                    CHN
                  </p>
                  <p className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase text-[#F7F1E3]/75">
                    Campus Chapter
                  </p>
                </div>
              </div>

              <p className="text-sm leading-[1.8] text-[#F7F1E3]/80 max-w-sm">
                Official GTech µLearn campus chapter at College of Engineering Chengannur, Kerala.
              </p>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={chapter.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Discord Community"
                    title="Discord Community"
                    className="footer-social bg-[#5865F2]"
                  >
                    <DiscordIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={chapter.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Official Channel"
                    title="WhatsApp Official Channel"
                    className="footer-social bg-[#128C4B]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={chapter.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className="footer-social bg-gradient-to-tr from-[#ffb72b] via-[#e1306c] to-[#833ab4]"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href={chapter.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="footer-social bg-[#0A66C2]"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href={`mailto:${chapter.email}`}
                    aria-label="Email"
                    title="Email"
                    className="footer-social bg-[#d64537]"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Chapter sections column */}
            <div className="md:col-span-3 lg:col-span-2">
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--sun)] mb-1 lg:mb-4">
                Explore
              </p>
              <ul className="lg:space-y-2">
                {chapterLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group flex items-center justify-between border-b border-white/15 min-h-11 text-[13px] lg:min-h-0 lg:pb-2 text-[#F7F1E3]/80 transition-colors hover:border-[var(--sun)] hover:text-[var(--sun)]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#F7F1E3]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--sun)]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources & External Links column */}
            <div className="md:col-span-4 lg:col-span-3">
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--sun)] mb-1 lg:mb-4">
                Network
              </p>
              <ul className="lg:space-y-2">
                {resourceLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border-b border-white/15 min-h-11 text-[13px] lg:min-h-0 lg:pb-2 text-[#F7F1E3]/80 transition-colors hover:border-[var(--sun)] hover:text-[var(--sun)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#F7F1E3]/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--sun)]" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${chapter.email}`}
                    className="group flex items-center justify-between border-b border-white/15 min-h-11 text-[13px] lg:min-h-0 lg:pb-2 text-[#F7F1E3]/80 transition-colors hover:border-[var(--sun)] hover:text-[var(--sun)]"
                  >
                    <span className="hidden [overflow-wrap:anywhere] md:inline">{chapter.email}</span>
                    <span className="md:hidden">Email us</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F7F1E3]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--sun)]" />
                  </a>
                </li>
              </ul>
            </div>

            <a href={chapter.joinUrl} target="_blank" rel="noopener noreferrer"
              className="footer-invite group col-span-2 flex items-center justify-between gap-3 self-start rounded-3xl border-2 border-[#071436] bg-[var(--pool)] p-4 sm:p-6 md:col-span-12 lg:col-span-3 lg:flex-col lg:items-start lg:p-5">
              <p className="font-display text-[clamp(21px,6vw,32px)] font-black uppercase leading-none lg:text-[clamp(24px,2.2vw,32px)]">
                Learn in public.<br /><span className="text-[var(--sun)]">Build together.</span>
              </p>
              <span className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full bg-[var(--cream)] px-3 text-xs font-bold text-[var(--navy)] transition-colors group-hover:bg-[var(--mint)] sm:px-4 sm:text-sm lg:mt-2">
                Join µLearn <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>

          {/* Bottom bar */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/20 pt-5 font-mono text-xs text-white/80 lg:mt-12">
            <button type="button" onClick={scrollToTop}
              className="order-first mx-auto mb-2 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#071436] bg-[var(--sun)] px-4 font-sans text-sm font-bold text-[var(--navy)] shadow-[3px_3px_0_#071436] transition-transform hover:-translate-y-1 hover:bg-[var(--mint)] sm:order-last sm:mb-0 sm:ml-auto sm:mr-16">
              Back to Top <ArrowUp size={16} />
            </button>
            <div className="flex w-full flex-wrap justify-center gap-x-4 gap-y-1 sm:w-auto">
              <span>© {new Date().getFullYear()} µLearn CHN</span>
              <span className="text-[var(--sun)]">Powered by GTech µLearn</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
