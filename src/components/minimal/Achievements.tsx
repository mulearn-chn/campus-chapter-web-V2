import Image from "next/image";
import { Award, Trophy } from "lucide-react";
import { achievements } from "@/lib/data";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg-elev)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mb-12 grid items-start gap-8 sm:mb-14 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[var(--brand)]">
                Achievements
              </p>
            </div>
            <h2 className="font-display text-[clamp(30px,4.5vw,56px)] leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
              Milestones built by our community.
            </h2>
          </div>
          <p className="max-w-[700px] text-[16px] leading-[1.9] text-[var(--ink-muted)] sm:text-[17px] lg:pt-10">
            Recognitions earned through consistent peer learning, campus initiatives, and students showing up for one another.
          </p>
        </div>

        <div className="space-y-8">
          {achievements.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--bg)] p-5 shadow-[var(--shadow)] transition-all duration-300 hover:border-[rgba(46,133,254,0.28)] sm:p-8 lg:p-10"
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.12),transparent_70%)] blur-2xl"
                aria-hidden="true"
              />

              <div className="relative grid items-center gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:gap-12">
                {/* Award visual */}
                <div className="mx-auto w-full max-w-[400px] lg:mx-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-soft)] shadow-[0_14px_36px_rgba(18,19,26,0.1)]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                </div>

                {/* Editorial story & key facts */}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(46,133,254,0.25)] bg-[var(--brand-soft)] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--brand)]">
                      <Trophy className="h-3.5 w-3.5" />
                      {item.year} Recognition
                    </span>
                    <span className="text-[12px] font-medium text-[var(--ink-muted)]">
                      {item.event}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(26px,3.2vw,40px)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[14px] font-medium text-[var(--brand)]">
                    {item.subtitle}
                  </p>

                  <p className="mt-5 text-[16px] leading-[1.85] text-[var(--ink)]">
                    {item.summary}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.85] text-[var(--ink-muted)]">
                    {item.note}
                  </p>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
                      <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                        Yearly Ranking
                      </p>
                      <p className="mt-2 font-display text-[26px] leading-none tracking-[-0.02em] text-[var(--ink)]">
                        {item.rank}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-4">
                      <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                        Awarded At
                      </p>
                      <p className="mt-2 flex items-center gap-2 font-display text-[17px] leading-snug tracking-[-0.01em] text-[var(--ink)]">
                        <Award className="h-4 w-4 shrink-0 text-[var(--brand)]" />
                        <span>Permute &middot; {item.year}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
