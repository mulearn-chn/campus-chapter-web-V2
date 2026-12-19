import Image from "@/components/ChapterImage";
import { Award, Trophy } from "lucide-react";
import { achievements } from "@/lib/data";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="mobile-section relative border-t-2 border-[var(--ink)] bg-[var(--bg-elev)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mb-12 grid items-start gap-8 sm:mb-14 lg:grid-cols-[0.44fr_0.56fr] lg:gap-16">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-3.5 py-1 text-white shadow-[2px_2px_0_var(--ink)]">
              <Trophy className="h-3.5 w-3.5" />
              <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">
                Trophy Deck · Achievements
              </p>
            </div>
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
              Milestones built by our community.
            </h2>
          </div>
          <p className="max-w-[700px] text-[16px] leading-[1.85] text-[var(--ink-muted)] sm:text-[17px] lg:pt-10">
            Recognitions earned through consistent peer learning, campus initiatives, and students showing up for one another.
          </p>
        </div>

        <div className="space-y-8">
          {achievements.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-[2rem] border-2 border-[var(--ink)] bg-[var(--bg)] p-5 shadow-[6px_6px_0_var(--ink)] sm:p-8 lg:p-10"
            >
              <div className="relative grid items-center gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:gap-12">
                {/* Award visual */}
                <div className="relative mx-auto w-full max-w-[400px] lg:mx-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-soft)] shadow-[5px_5px_0_var(--ink)]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                  <div className="absolute right-2 top-2 sm:-right-3 sm:-top-3 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] px-3 py-1 sm:px-3.5 sm:py-1.5 font-word text-[11px] sm:text-xs text-[#0B2463] shadow-[3px_3px_0_#0B2463] rotate-6">
                    {item.year} WIN
                  </div>
                </div>

                {/* Editorial story & key facts */}
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--mint)] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B2463]">
                      <Trophy className="h-3.5 w-3.5" />
                      {item.year} Recognition
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[var(--ink-muted)]">
                      {item.event}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(32px,4vw,52px)] font-black uppercase leading-[0.96] tracking-[-0.01em] text-[var(--ink)]">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-mono text-[13px] font-semibold text-[var(--brand)]">
                    {item.subtitle}
                  </p>

                  <p className="mt-5 text-[16px] leading-[1.8] text-[var(--ink)]">
                    {item.summary}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.8] text-[var(--ink-muted)]">
                    {item.note}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border-2 border-[#0B2463] bg-[var(--sun)] p-4 text-[#0B2463] shadow-[4px_4px_0_#0B2463]">
                      <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase">
                        Yearly Ranking
                      </p>
                      <p className="mt-2 font-word text-[32px] leading-none">
                        {item.rank}
                      </p>
                    </div>

                    <div className="rounded-2xl border-2 border-[#0B2463] bg-[var(--pool)] p-4 text-[#F7F1E3] shadow-[4px_4px_0_#0B2463]">
                      <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] uppercase text-[var(--sun)]">
                        Awarded At
                      </p>
                      <p className="mt-2 flex items-center gap-2 font-display text-[24px] font-black uppercase leading-none">
                        <Award className="h-5 w-5 shrink-0 text-[var(--sun)]" />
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
