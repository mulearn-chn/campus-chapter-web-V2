"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowUpRight, BrainCircuit, ChevronLeft, ChevronRight, Code2, PenTool, Rocket, ShieldCheck } from "lucide-react";
import Image from "@/components/ChapterImage";
import { chapter, interestGroups } from "@/lib/data";
import { getTeamMemberByName } from "@/lib/team";

const tracks = {
  ai: { Icon: BrainCircuit, label: "AI", color: "bg-[var(--sun)]", project: "Build a study quiz from your notes and check the answers with a friend." },
  design: { Icon: PenTool, label: "UI/UX", color: "bg-[#FF9287]", project: "Prototype a campus map in Figma. Can a new student find the library?" },
  cyber: { Icon: ShieldCheck, label: "Cyber", color: "bg-[var(--mint)]", project: "Design a phishing awareness quiz for your classmates." },
  web: { Icon: Code2, label: "Web", color: "bg-[#95ceff]", project: "Build a mobile timetable with a filter for each semester." },
  startup: { Icon: Rocket, label: "Startup", color: "bg-[#c3afff]", project: "Interview three students about a shared campus problem and pitch a solution." },
};

// One scroll interval per group, including a full interval for the last group.
function trackRange(panel: HTMLDivElement) {
  const journey = panel.parentElement!;
  const length = (journey.lastElementChild as HTMLElement).offsetHeight;
  const top = parseFloat(getComputedStyle(panel).top);
  const offset = top - journey.getBoundingClientRect().top;
  return { length, offset };
}

export function InterestGroups() {
  const selector = useRef<HTMLDivElement>(null);
  const revealed = useInView(selector, { once: true, amount: "some" });
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const group = interestGroups[index];
  const lead = getTeamMemberByName(group.lead);
  const { Icon, project, color } = tracks[group.icon];
  const count = interestGroups.length;
  useEffect(() => {
    const panel = selector.current!;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const { length, offset } = trackRange(panel);
      if (!length) return;
      const current = Math.floor(offset * count / length);
      setIndex(Math.min(count - 1, Math.max(0, current)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(panel.parentElement!);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [count]);

  function choose(next: number) {
    setIndex(next);
    const { length, offset } = trackRange(selector.current!);
    if (!length) return;
    // Keep manual selection and subsequent wheel/touch movement on the same track.
    window.scrollBy({ top: (next + 0.5) * length / count - offset, behavior: "instant" });
  }

  const step = (delta: number) => choose((index + delta + count) % count);

  return (
    <section id="interest-groups" className="mobile-section lido-tile-bg border-t-2 border-[var(--ink)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mb-6 grid gap-3 lg:mb-12 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[var(--navy)] bg-[var(--sun)] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[.16em] shadow-[2px_2px_0_var(--navy)]">
              <span className="h-2 w-2 rounded-full bg-[var(--coral)]" />Learning tracks
            </p>
            <h2 className="font-display text-[clamp(40px,5.2vw,68px)] font-black uppercase leading-[.96]">
              Find your <br className="hidden lg:block" /><span className="inline-block text-[var(--pool)]">interest group.</span>
            </h2>
          </div>
          <p className="max-w-xl text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
            Scroll through the tracks or choose one to meet your circle lead and try a first project.
          </p>
        </div>

        <div className="track-journey">
          <div ref={selector} data-revealed={revealed} className="track-explorer grid gap-4 lg:grid-cols-[.8fr_1.4fr] lg:gap-7">
            <div role="group" aria-label="Choose a learning track" className="grid grid-cols-5 gap-1.5 sm:gap-3 lg:grid-cols-1">
              {interestGroups.map((item, i) => {
                const track = tracks[item.icon];
                const selected = index === i;
                return (
                  <button key={item.icon} type="button" aria-pressed={selected} aria-controls="track-detail"
                    aria-label={item.title} onClick={() => choose(i)}
                    className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border-2 border-[var(--navy)] py-2 transition-colors sm:rounded-2xl lg:flex-row lg:justify-start lg:gap-4 lg:px-5 ${
                      selected ? "bg-[var(--navy)] text-[var(--cream)]" : "bg-[var(--bg-elev)] shadow-[2px_3px_0_var(--navy)] hover:bg-white"
                    }`}>
                    <span className={`grid h-8 w-8 place-items-center rounded-lg text-[var(--navy)] sm:h-11 sm:w-11 sm:rounded-xl ${track.color}`}>
                      <track.Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                    <span className="text-[clamp(10px,2.8vw,14px)] font-bold lg:hidden">{track.label}</span>
                    <span className="hidden font-display text-2xl font-black uppercase lg:block">{item.title}</span>
                    <ChevronRight className={`ml-auto hidden lg:block ${selected ? "text-[var(--sun)]" : "opacity-40"}`} />
                  </button>
                );
              })}
            </div>

            <div id="track-detail"
              onTouchStart={e => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
              onTouchEnd={e => {
                if (!start.current) return;
                const dx = e.changedTouches[0].clientX - start.current.x;
                const dy = e.changedTouches[0].clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
              }}
              className="lido-tile-bg flex touch-pan-y touch-pinch-zoom flex-col rounded-3xl border-2 border-[var(--navy)] bg-[var(--pool)] p-4 text-[var(--cream)] shadow-[5px_5px_0_var(--navy)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium uppercase tracking-widest">Track {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
                <div className="lido-rope flex-1" />
                <div className="flex gap-2">
                  {[-1, 1].map(delta => (
                    <button key={delta} type="button" aria-label={delta < 0 ? "Previous track" : "Next track"} onClick={() => step(delta)}
                      className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--navy)] bg-[var(--cream)] text-[var(--navy)] shadow-[2px_2px_0_var(--navy)] hover:bg-[var(--sun)]">
                      {delta < 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                    </button>
                  ))}
                </div>
              </div>
              <div aria-live="polite" aria-atomic="true" className="flex-1">
                <div key={group.icon} className={`track-copy mt-5 ${revealed ? "motion-safe:animate-[track-arrive_240ms_ease-out]" : ""}`}>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[clamp(30px,8.8vw,54px)] font-black uppercase leading-none">{group.title}</h3>
                    <span className={`hidden h-20 w-20 shrink-0 rotate-6 place-items-center rounded-3xl border-[3px] border-[var(--navy)] text-[var(--navy)] shadow-[4px_4px_0_var(--navy)] sm:grid ${color}`}>
                      <Icon size={44} />
                    </span>
                  </div>
                  <p className="track-description mt-3 max-w-lg text-[15px] leading-relaxed sm:text-base">{group.description}</p>
                  <div className="track-project my-5 rounded-2xl border-2 border-[var(--navy)] bg-[var(--bg-elev)] p-4 text-[var(--navy)] sm:my-6">
                    <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[var(--pool)]">First project</p>
                    <p className="text-sm font-semibold leading-relaxed sm:text-base">{project}</p>
                  </div>
                </div>
              </div>
              <div className="track-actions flex flex-wrap items-center justify-between gap-4">
                {lead && (
                  <Link href={`/team/${lead.slug}`} className="flex items-center gap-3 hover:text-[var(--sun)]">
                    <Image key={lead.slug} src={lead.member.thumbnail ?? lead.member.image} alt="" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-[var(--cream)] object-cover" />
                    <span className="text-sm font-bold"><span className="block font-mono text-[10px] uppercase tracking-widest">Circle lead</span>{group.lead}</span>
                    <ArrowUpRight size={16} />
                  </Link>
                )}
                <a href={chapter.discordUrl} target="_blank" rel="noopener noreferrer"
                  className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--navy)] bg-[var(--sun)] px-5 text-sm font-bold text-[var(--navy)] shadow-[3px_3px_0_var(--navy)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white sm:w-auto">
                  Join the circle <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
            <div className="track-cue" aria-hidden="true">
              <div className="flex gap-1.5">
                {interestGroups.map((item, i) => (
                  <span key={item.icon} className={i === index ? "w-8 bg-[var(--pool)]" : "w-2 bg-[var(--navy)]/25"} />
                ))}
              </div>
              {index === count - 1 ? "Gallery below" : "Scroll for next track"} ↓
            </div>
          </div>
          <div className="track-distance" aria-hidden="true" style={{ height: `calc(${count} * var(--track-step))` }} />
        </div>
        <div className="mt-7 flex flex-wrap justify-between gap-3 text-sm font-semibold">
          <a href="https://app.mulearn.org/dashboard/search" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:underline">Browse µLearn circles <ArrowUpRight size={16} /></a>
          <a href={chapter.discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-[var(--pool)] hover:underline">Ask the chapter on Discord <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
