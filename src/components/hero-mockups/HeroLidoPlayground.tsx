"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MessageCircle, Ticket, Dices, Flame } from "lucide-react";
import type { LiveChapterStats } from "@/lib/mulearn";
import { chapter } from "@/lib/data";
import { MuSymbol } from "./MuSymbol";
import { HeroBandAndStats } from "./HeroBandAndStats";

const WORD_LETTERS = [
  { key: "mu", isMu: true, rot: -5, color: "#FFC83D" },
  { key: "L", isMu: false, rot: 3, color: "#FF5E4D" },
  { key: "E", isMu: false, rot: -2, color: "#1B5FD0" },
  { key: "A", isMu: false, rot: 3, color: "#5ED6B4" },
  { key: "R", isMu: false, rot: -3, color: "#FF5E4D" },
  { key: "N", isMu: false, rot: 2, color: "#FFC83D" },
];

const TRACK_CHIPS = [
  { name: "Artificial Intelligence", note: "Build with models, prompt engineering & ship AI", color: "bg-[#FFC83D] text-[#0B2463]" },
  { name: "UI / UX", note: "Wireframing, Figma prototyping & product design", color: "bg-[#FF5E4D] text-white" },
  { name: "Cybersecurity", note: "Security fundamentals, CTFs & hands-on defence", color: "bg-[#5ED6B4] text-[#0B2463]" },
  { name: "Web Development", note: "Build modern web apps & get peer code feedback", color: "bg-[#1B5FD0] text-white" },
  { name: "Entrepreneurship", note: "Develop ideas, validate problems & pitch solutions", color: "bg-[#FFC83D] text-[#0B2463]" },
  { name: "MuV", note: "Video storytelling, editing, motion & visual media", color: "bg-[#5ED6B4] text-[#0B2463]" },
  { name: "Blender", note: "3D modeling, sculpting, rendering & creative worlds", color: "bg-[#FF5E4D] text-white" },
];

type Burst = { id: number; x: number; y: number; color: string };
const BURST_COLORS = ["#FF5E4D", "#FFC83D", "#5ED6B4", "#1B5FD0"];

export function HeroLidoPlayground({
  stats,
  isHome = false,
}: {
  stats: LiveChapterStats;
  isHome?: boolean;
}) {
  const [popId, setPopId] = useState<number | null>(null);
  const [chnPop, setChnPop] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<number>(0);
  const [passFlipped, setPassFlipped] = useState(false);
  const [stickerFlipped, setStickerFlipped] = useState(false);
  const [dicePop, setDicePop] = useState<string | null>(null);
  const [ballSpin, setBallSpin] = useState(false);
  const [buoyWiggle, setBuoyWiggle] = useState<number | null>(null);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const bid = useRef(0);

  const tracksHref = isHome ? "#interest-groups" : "/#interest-groups";

  const handleTap = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const id = ++bid.current;
    const color = BURST_COLORS[id % BURST_COLORS.length];
    setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX - rect.left, y: e.clientY - rect.top, color }]);
    setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== id)), 750);
  };

  const rollKarma = () => {
    const boosts = ["+50 Karma!", "+100 Karma!", "Shipped!", "Level Up!", "Proof of Work!"];
    setDicePop(boosts[Math.floor(Math.random() * boosts.length)]);
    setTimeout(() => setDicePop(null), 950);
  };

  const activeTrack = TRACK_CHIPS[selectedTrack] ?? TRACK_CHIPS[0];

  return (
    <div className="w-full">
      <section
        onPointerDown={handleTap}
        aria-label="µLearn CHN at College of Engineering Chengannur"
        className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#F7F1E3] pt-24 pb-16 text-[#0B2463] select-none"
      >
        {/* Lido Tile Grid Background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(27,95,208,0.12) 0 2px, transparent 2px 64px), repeating-linear-gradient(90deg, rgba(27,95,208,0.12) 0 2px, transparent 2px 64px)",
          }}
        />

        {/* Subtle Sunny Radial Glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 55% at 50% 42%, rgba(255,200,61,0.18) 0%, transparent 72%)",
          }}
        />

        {/* Animated Pool Lane Rope across Top (continuous wave + hover/tap wiggle) */}
        <div className="pointer-events-none absolute inset-x-0 top-14 z-10 hidden items-center justify-between px-4 opacity-95 sm:flex">
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-[#0B2463]/20" />
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.button
              key={i}
              type="button"
              onMouseEnter={() => setBuoyWiggle(i)}
              onClick={() => setBuoyWiggle(i)}
              animate={
                buoyWiggle === i
                  ? { y: [-8, 5, -3, 0], rotate: [-14, 14, 0], scale: 1.15 }
                  : { y: [-2.5, 2.5, -2.5], rotate: [-2, 2, -2] }
              }
              transition={
                buoyWiggle === i
                  ? { duration: 0.45 }
                  : { duration: 2.6, repeat: Infinity, delay: i * 0.14, ease: "easeInOut" }
              }
              aria-label="Pool buoy"
              className={`pointer-events-auto relative h-3.5 w-7 cursor-pointer rounded-full border-2 border-[#0B2463] shadow-[2px_2px_0_#0B2463] ${
                i % 2 === 0 ? "bg-[#FF5E4D]" : "bg-white"
              }`}
            />
          ))}
        </div>

        {/* Tap Pop Rings */}
        {bursts.map((b) => (
          <div
            key={b.id}
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: b.x, top: b.y }}
          >
            <span
              className="block h-20 w-20 rounded-full border-4 animate-ping"
              style={{ borderColor: b.color, animationDuration: "0.65s" }}
            />
          </div>
        ))}

        {/* Rotating 7 Tracks Stamp */}
        <motion.a
          href={tracksHref}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          whileHover={{ scale: 1.12 }}
          className="absolute left-6 top-28 z-20 hidden h-24 w-24 items-center justify-center rounded-full border-2 border-[#0B2463] bg-[#FF5E4D] text-[#F7F1E3] shadow-[4px_4px_0_#0B2463] sm:flex lg:left-14"
        >
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
            <defs>
              <path id="lido-stamp" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
            </defs>
            <text className="fill-current font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
              <textPath href="#lido-stamp">• 7 TRACKS • PROOF OF WORK • BUILD TOGETHER</textPath>
            </text>
          </svg>
          <span className="rounded-full border-2 border-[#0B2463] bg-[#F7F1E3] px-2.5 py-0.5 font-word text-3xl text-[#0B2463]">
            7
          </span>
        </motion.a>

        {/* Decorative Floating Lido Swim Ring (Left Mid Margin) */}
        <motion.div
          animate={{ y: [-6, 6, -6], rotate: [-8, 8, -8] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-8 top-[55%] z-10 hidden h-14 w-14 rounded-full border-[10px] border-[#1B5FD0] bg-transparent shadow-[3px_3px_0_#0B2463] xl:block"
          aria-hidden="true"
        >
          <span className="absolute -top-2.5 left-1/2 h-2.5 w-3 -translate-x-1/2 bg-[#F7F1E3]" />
          <span className="absolute -bottom-2.5 left-1/2 h-2.5 w-3 -translate-x-1/2 bg-[#F7F1E3]" />
        </motion.div>

        {/* Top-Right Interactive Sticker */}
        <motion.button
          type="button"
          onClick={() => setStickerFlipped((s) => !s)}
          animate={{ y: [-6, 6, -6], rotate: stickerFlipped ? [2, -4, 2] : [-4, 2, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="absolute right-8 top-28 z-20 hidden cursor-pointer rounded-2xl border-2 border-[#0B2463] bg-[#5ED6B4] px-4 py-2 font-display text-lg font-black uppercase text-[#0B2463] shadow-[4px_4px_0_#0B2463] lg:block"
        >
          {stickerFlipped ? "Ship In Public!" : "Zero Gatekeeping!"}
        </motion.button>

        {/* Decorative Spinning Beach Ball (Right Mid Margin) */}
        <motion.button
          type="button"
          onClick={() => setBallSpin((s) => !s)}
          animate={{
            y: [-7, 7, -7],
            rotate: ballSpin ? 360 : 0,
          }}
          transition={{
            y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 0.6, ease: "easeOut" },
          }}
          whileHover={{ scale: 1.12 }}
          title="Tap beach ball!"
          aria-label="Beach ball"
          className="absolute right-10 top-[54%] z-20 hidden h-14 w-14 cursor-pointer rounded-full border-2 border-[#0B2463] shadow-[3px_3px_0_#0B2463] xl:block"
          style={{
            background:
              "conic-gradient(#FF5E4D 0deg 90deg, #F7F1E3 90deg 180deg, #FFC83D 180deg 270deg, #1B5FD0 270deg 360deg)",
          }}
        />

        {/* Bottom-Left Interactive Builder Pass */}
        <motion.button
          type="button"
          onClick={() => setPassFlipped((f) => !f)}
          whileHover={{ y: -4, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-8 left-6 z-20 hidden cursor-pointer rounded-2xl border-2 border-[#0B2463] bg-white px-4 py-3 text-left shadow-[4px_4px_0_#0B2463] lg:block xl:left-14"
        >
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5E4D]">
            <Ticket className="h-3.5 w-3.5" />
            <span>{passFlipped ? "CEC • CHN PASS" : "BUILDER DECK"}</span>
          </div>
          <p className="mt-1 font-display text-lg font-black uppercase text-[#0B2463]">
            {passFlipped ? `${stats.karma} Karma` : `${stats.students} Builders`}
          </p>
        </motion.button>

        {/* Bottom-Right Interactive Karma Dice */}
        <motion.button
          type="button"
          onClick={rollKarma}
          whileHover={{ scale: 1.08, rotate: 6 }}
          whileTap={{ scale: 0.9, rotate: -12 }}
          className="absolute bottom-8 right-6 z-20 hidden cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#0B2463] bg-[#FFC83D] px-4 py-3 font-display text-base font-black uppercase text-[#0B2463] shadow-[4px_4px_0_#0B2463] lg:flex xl:right-14"
        >
          <Dices className="h-5 w-5" />
          <span>{dicePop ?? "Roll Karma"}</span>
        </motion.button>

        {/* Main Content */}
        <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center">
          {/* Top Live Pill */}
          <motion.a
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            href="#stats"
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border-2 border-[#0B2463] bg-white px-4 py-1.5 text-xs font-bold text-[#0B2463] shadow-[3px_3px_0_#0B2463] transition-transform hover:-translate-y-0.5"
          >
            <span>{chapter.name}</span>
            <span className="rounded-full bg-[#FFC83D] px-2.5 py-0.5 text-[11px] font-black text-[#0B2463]">
              Rank #{stats.rank ?? "7"}
            </span>
          </motion.a>

          {/* Catchy Multi-Color µLEARN + CHN Wordmark */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <div className="flex items-end justify-center gap-1 sm:gap-2">
              {WORD_LETTERS.map((item, idx) => (
                <motion.button
                  key={item.key}
                  type="button"
                  initial={{ opacity: 0, y: 40, rotate: item.rot * 2 }}
                  animate={{
                    opacity: 1,
                    y: [0, -7, 0],
                    rotate: item.rot,
                    scale: popId === idx ? [1, 1.22, 0.9, 1] : 1,
                  }}
                  transition={{
                    opacity: { duration: 0.45, delay: idx * 0.06 },
                    y: { duration: 3.4, repeat: Infinity, delay: idx * 0.2, ease: "easeInOut" },
                    scale: { duration: 0.35 },
                  }}
                  whileHover={{ y: -12, scale: 1.08 }}
                  onClick={() => {
                    setPopId(idx);
                    setTimeout(() => setPopId(null), 400);
                  }}
                  className="cursor-pointer font-word text-[clamp(3.6rem,12vw,8.8rem)] leading-[0.86]"
                  style={{
                    color: item.color,
                    textShadow: "4px 5px 0 #0B2463",
                    WebkitTextStroke: "2.5px #0B2463",
                  }}
                >
                  {item.isMu ? (
                    <MuSymbol
                      thick
                      className="inline-block h-[0.84em] w-auto translate-y-[0.06em] drop-shadow-[4px_5px_0_#0B2463]"
                    />
                  ) : (
                    item.key
                  )}
                </motion.button>
              ))}
            </div>

            {/* CHN Badge Attached to µLEARN */}
            <motion.button
              type="button"
              onClick={() => setChnPop((p) => !p)}
              animate={{ rotate: chnPop ? [0, -10, 6] : 6, scale: chnPop ? 1.1 : 1 }}
              whileHover={{ scale: 1.08, rotate: 2 }}
              whileTap={{ scale: 0.94 }}
              className="cursor-pointer self-start rounded-2xl border-2 border-[#0B2463] bg-[#0B2463] px-3.5 py-1.5 font-word text-[clamp(1.35rem,3vw,2.3rem)] leading-none text-[#FFC83D] shadow-[4px_4px_0_#FF5E4D] sm:mt-2"
            >
              CHN
            </motion.button>
          </div>

          {/* Subordinate Headline (without Chengannur) */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="font-display text-[clamp(1.35rem,3vw,2.35rem)] font-black uppercase tracking-wide text-[#0B2463]"
          >
            Learn in public.{" "}
            <span className="text-[#FF5E4D]">Build together.</span>
          </motion.h1>

          <p className="mt-2 max-w-lg text-sm font-semibold text-[#0B2463]/75 sm:text-base">
            A friendly, student-led peer learning playground powered by{" "}
            <span className="inline-flex items-baseline gap-0.5 font-bold text-[#0B2463]">
              <MuSymbol className="h-[0.75em] w-auto translate-y-[0.06em]" />
              Learn Foundation
            </span>
            .
          </p>

          {/* Working CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <motion.a
              whileHover={{ x: -2, y: -2 }}
              whileTap={{ x: 2, y: 2 }}
              href={chapter.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[#FFC83D] px-6 py-3.5 text-sm font-extrabold text-[#0B2463] shadow-[4px_4px_0_#0B2463] transition-colors hover:bg-[#FF5E4D] hover:text-white"
            >
              Dive In &amp; Join
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ x: -2, y: -2 }}
              whileTap={{ x: 2, y: 2 }}
              href={tracksHref}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[#5ED6B4] px-6 py-3.5 text-sm font-extrabold text-[#0B2463] shadow-[4px_4px_0_#0B2463]"
            >
              Explore 7 Tracks
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ x: -2, y: -2 }}
              whileTap={{ x: 2, y: 2 }}
              href={chapter.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-white px-5 py-3.5 text-sm font-extrabold text-[#0B2463] shadow-[4px_4px_0_#0B2463]"
            >
              <MessageCircle className="h-4 w-4 text-[#1B5FD0]" />
              Discord
            </motion.a>
          </div>

          {/* Interactive 7 Interest Groups Strip */}
          <div className="mt-8 flex max-w-3xl flex-col items-center gap-2.5">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {TRACK_CHIPS.map((t, idx) => (
                <motion.button
                  key={t.name}
                  type="button"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedTrack(idx)}
                  className={`cursor-pointer rounded-full border-2 border-[#0B2463] px-3.5 py-1 text-xs font-extrabold shadow-[2px_2px_0_#0B2463] transition-all ${
                    selectedTrack === idx ? `${t.color} -translate-y-0.5` : "bg-white text-[#0B2463]"
                  }`}
                >
                  {t.name}
                </motion.button>
              ))}
            </div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0B2463]/80">
              <Flame className="h-3.5 w-3.5 text-[#FF5E4D]" />
              <span>
                {activeTrack.name} — {activeTrack.note}
              </span>
            </p>
          </div>

          <a
            href="#stats"
            className="mt-6 font-mono text-[10.5px] font-bold tracking-[0.2em] text-[#0B2463]/70 uppercase transition-colors hover:text-[#0B2463]"
          >
            ↓ Dive in
          </a>
        </div>
      </section>

      <HeroBandAndStats stats={stats} theme="lido" />
    </div>
  );
}
