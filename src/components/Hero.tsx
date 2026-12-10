import { ArrowUpRight, ChevronDown, Users, Sparkles, Trophy, Layers } from "lucide-react";
import { chapter } from "@/lib/data";
import type { LiveChapterStats } from "@/lib/mulearn";

export function Hero({ liveStats }: { liveStats?: LiveChapterStats }) {
  const activeStats = liveStats ?? {
    students: chapter.stats.students,
    karma: chapter.stats.karma,
    interestGroups: chapter.stats.interestGroups,
    rank: chapter.stats.rank,
  };

  const stats = [
    { value: `${activeStats.students}+`, label: "Students", icon: Users },
    { value: `${activeStats.karma}+`, label: "Karma earned", icon: Sparkles },
    { value: activeStats.interestGroups, label: "Interest groups", icon: Layers },
    { value: `#${activeStats.rank}`, label: "Campus rank", icon: Trophy },
  ];

  return (
    <section id="home" className="mobile-section relative min-h-[100svh] overflow-hidden bg-[var(--bg)] pt-[max(6rem,calc(5rem+env(safe-area-inset-top)))] sm:pt-28">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 right-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16)_0%,transparent_68%)] blur-2xl" />
        <div className="absolute top-[30%] -left-[8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.10)_0%,transparent_70%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 100%)",
          }}
        />
      </div>

      <div className="mobile-hero-reveal relative mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-[1400px] flex-col justify-center px-5 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 pb-8 pt-5 sm:gap-12 sm:pb-14 sm:pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pb-20 lg:pt-16">
          {/* Left */}
          <div className="max-w-[820px]">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-2 shadow-[0_4px_16px_rgba(18,19,26,0.04)]">
              <span className="h-2 w-2 rounded-full bg-[var(--brand)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                <span className="normal-case">µ</span>Learn Campus Chapter &middot; CHN
              </p>
            </div>

            <p className="mb-4 text-[15px] sm:text-[16px] text-[var(--ink-muted)]">
              College of Engineering Chengannur
            </p>

            <h1 className="max-w-[860px] font-display text-[clamp(38px,11vw,54px)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--ink)] sm:text-[clamp(40px,6.4vw,88px)]">
              <span className="block">A campus community</span>
              <span className="block mt-2">
                built to <span className="text-[var(--brand)]">learn &amp; ship.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-[600px] text-[16px] leading-[1.85] text-[var(--ink-muted)] sm:mt-8 sm:text-[18px]">
              µLearn CHN is where students at CEC pick up real skills, build
              projects with peers, and grow through workshops, hackathons, and
              learning circles — together.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <a
                href={chapter.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-1 items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-5 py-4 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(46,133,254,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(46,133,254,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 sm:flex-none sm:px-7"
              >
                <span>Join µLearn</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#about"
                className="group inline-flex flex-1 items-center justify-center gap-3 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-4 text-[14px] font-semibold text-[var(--ink)] transition-all duration-300 hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 sm:flex-none sm:px-7"
              >
                <span>See what we do</span>
                <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[var(--ink-muted)] sm:mt-10">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                {Number(activeStats.students).toLocaleString("en-IN")}+ learners
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                Rank #{activeStats.rank} campus
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                Powered by µLearn Foundation
              </span>
            </div>
          </div>

          {/* Right card */}
          <div className="lg:justify-self-end lg:self-center lg:-translate-y-3 w-full max-w-[480px]">
            <div className="group relative rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-5 sm:p-7 shadow-[var(--shadow)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(18,19,26,0.10)]">
              <div className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-[var(--brand)] to-transparent opacity-70" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[var(--ink-muted)]">
                    Chapter at a glance
                  </p>
                  <p className="mt-3 font-display text-[28px] leading-none tracking-[-0.02em] text-[var(--ink)]">
                    µLearn <span className="text-[var(--brand)]">{chapter.code}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-[rgba(46,133,254,0.2)] bg-[var(--brand-soft)] px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--brand)]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand)] opacity-40" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                  </span>
                  Active
                </div>
              </div>

              <p className="mt-5 text-[14px] leading-[1.75] text-[var(--ink-muted)]">
                Peer learning, real projects, and a community that shows up for each other.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-3.5 transition-all duration-300 hover:border-[rgba(46,133,254,0.25)] hover:bg-[var(--bg-elev)] sm:p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-display text-[24px] leading-none tracking-[-0.02em] text-[var(--ink)]">
                          {stat.value}
                        </p>
                        <Icon className="h-4 w-4 text-[var(--brand)]" />
                      </div>
                      <p className="mt-2 text-[11px] tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-[12px] text-[var(--ink-muted)]">
                <span className="tracking-[0.04em]">Chengannur, Kerala</span>
                <a
                  href={chapter.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--brand)] font-medium transition-colors hover:text-[var(--brand-ink)]"
                >
                  Join the Discord
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-6 border-t border-[var(--line)] py-5 text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[var(--brand)] font-semibold">CHN</span>
            <span className="hidden sm:inline h-px w-6 bg-[var(--line)]" aria-hidden="true" />
            <span>Learn &bull; Build &bull; Grow</span>
          </div>
        </div>
      </div>
    </section>
  );
}
