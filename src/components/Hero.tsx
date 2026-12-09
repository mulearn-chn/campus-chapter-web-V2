"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { chapter, team } from "@/lib/data";

export function Hero() {
  const avatars = team.slice(1, 5);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--bg)] pt-24 sm:pt-28"
    >
      {/* Atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-[-8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.14)_0%,transparent_68%)] blur-3xl" />
        <div className="absolute top-[15%] right-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(99,145,255,0.16)_0%,transparent_68%)] blur-3xl" />
        <div className="absolute -bottom-28 right-[-4%] h-[360px] w-[560px] rounded-[100%] bg-[radial-gradient(ellipse_at_bottom_right,rgba(46,133,254,0.24)_0%,rgba(46,133,254,0.06)_45%,transparent_72%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.24]"
          style={{
            backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 60% 60% at 28% 42%, black 20%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 60% at 28% 42%, black 20%, transparent 100%)",
          }}
        />
      </div>

      {/* Desktop full-bleed immersed campus backdrop */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] lg:block xl:w-[58%]"
        aria-hidden="true"
      >
        <div
          className="relative h-full w-full"
          style={{
            maskImage:
              "radial-gradient(ellipse 92% 90% at 68% 44%, black 48%, rgba(0,0,0,0.72) 70%, transparent 98%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 90% at 68% 44%, black 48%, rgba(0,0,0,0.72) 70%, transparent 98%)",
          }}
        >
          <Image
            src="/campus-hero.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="62vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(46,133,254,0.12) 0%, rgba(11,27,58,0.08) 55%, rgba(46,133,254,0.18) 100%)",
            }}
          />
        </div>

        {/* Soft edge fades into page background */}
        <div
          className="absolute inset-y-0 left-0 w-48"
          style={{
            background:
              "linear-gradient(to right, var(--bg) 0%, color-mix(in srgb, var(--bg) 78%, transparent) 45%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "linear-gradient(to bottom, var(--bg) 0%, color-mix(in srgb, var(--bg) 62%, transparent) 45%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              "linear-gradient(to top, var(--bg) 0%, color-mix(in srgb, var(--bg) 70%, transparent) 48%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pt-6 pb-6 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left editorial block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[600px]"
          >
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-1.5 shadow-[0_6px_20px_rgba(18,19,26,0.05)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand)] opacity-45" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand)]" />
              </span>
              <span className="text-[12px] font-semibold tracking-[0.06em] text-[var(--ink)]">
                µLearn <span className="text-[var(--brand)]">{chapter.code}</span>
              </span>
              <span className="h-3 w-px bg-[var(--line)]" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--ink-muted)]">
                CEC
              </span>
            </div>

            <h1 className="font-display text-[clamp(40px,5.6vw,74px)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              <span className="block">Learn. Collaborate.</span>
              <span className="mt-1.5 block text-[var(--brand)]">Grow.</span>
            </h1>

            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.75] text-[var(--ink-muted)] sm:text-[18px]">
              A community-driven ecosystem for learners, builders and innovators at{" "}
              <span className="font-medium text-[var(--ink)]">{chapter.name}</span>.
            </p>

            {/* Primary & secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={chapter.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-3.5 text-[14px] font-semibold text-[var(--bg)] shadow-[0_12px_28px_rgba(18,19,26,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--brand)] hover:text-white hover:shadow-[0_14px_30px_rgba(46,133,254,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
              >
                <span>Explore µLearn</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#about"
                className="group inline-flex items-center gap-3 rounded-full px-2 py-2 text-[14px] font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] shadow-[0_4px_14px_rgba(18,19,26,0.06)] transition-all duration-300 group-hover:border-[rgba(46,133,254,0.35)] group-hover:text-[var(--brand)] group-hover:scale-105">
                  <Compass className="h-4 w-4" />
                </span>
                <span className="underline decoration-[var(--line)] underline-offset-4 group-hover:decoration-[var(--brand)]">
                  Explore Chapter
                </span>
              </a>
            </div>

            {/* Social proof & chapter metrics */}
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  {avatars.map((person) => (
                    <div
                      key={person.name}
                      className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[var(--bg)] bg-[var(--bg-soft)]"
                    >
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        className="object-cover"
                        sizes="28px"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-[13px] text-[var(--ink-muted)]">
                  <strong className="font-display font-semibold text-[var(--ink)]">
                    {chapter.stats.students}+
                  </strong>{" "}
                  learners
                </span>
              </div>

              <span className="hidden sm:inline-block h-3.5 w-px bg-[var(--line)]" aria-hidden="true" />

              <div className="flex items-center gap-4 text-[13px] text-[var(--ink-muted)]">
                <span>
                  <strong className="font-display font-semibold text-[var(--ink)]">
                    {chapter.stats.karma}
                  </strong>{" "}
                  karma
                </span>
                <span>
                  <strong className="font-display font-semibold text-[var(--ink)]">
                    #{chapter.stats.rank}
                  </strong>{" "}
                  rank
                </span>
                <span>
                  <strong className="font-display font-semibold text-[var(--ink)]">
                    {chapter.stats.interestGroups}
                  </strong>{" "}
                  IGs
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right spacer on desktop */}
          <div className="hidden lg:block lg:min-h-[380px]" aria-hidden="true" />

          {/* Mobile / tablet full-bleed feathered campus visual */}
          <div className="relative -mx-5 aspect-[16/10] overflow-hidden sm:-mx-6 lg:hidden">
            <div
              className="relative h-full w-full"
              style={{
                maskImage:
                  "radial-gradient(ellipse 96% 88% at 50% 50%, black 52%, transparent 98%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 96% 88% at 50% 50%, black 52%, transparent 98%)",
              }}
            >
              <Image
                src="/campus-hero.jpg"
                alt="College of Engineering Chengannur campus building"
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, var(--bg) 0%, transparent 22%, transparent 74%, var(--bg) 100%)",
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom attribution */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center px-5 pb-5 pt-2 text-[12px] text-[var(--ink-muted)] sm:px-6 lg:px-8">
        <span>Powered by µLearn {chapter.code} &middot; CEC</span>
      </div>
    </section>
  );
}
