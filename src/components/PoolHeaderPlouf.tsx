// @ts-nocheck
'use client'
// Static hero first. Load a single unified WebGL2 renderer (pool water + 3D toys) for visible, motion-enabled devices.
import type { LiveChapterStats } from '@/lib/mulearn'
import { useEffect, useRef } from 'react'

const CSS = String.raw`
.hd-plouf { position: relative; min-height: 100vh; }
.hd-plouf {
  --pool: #1B5FD0;
  --deep: #0F3C93;
  --navy: #0B2463;
  --cream: #F7F1E3;
  --coral: #FF5E4D;
  --sun: #FFC83D;
  --mint: #5ED6B4;

  --f-word: "Titan One", "Arial Rounded MT Bold", system-ui, sans-serif;
  --f-cond: "Big Shoulders Display", "Arial Narrow", sans-serif;
  --f-ui: "Instrument Sans", system-ui, sans-serif;
  --f-mono: "DM Mono", ui-monospace, monospace;

  --gutter: clamp(16px, 3.9vw, 56px);
  --lane-top: clamp(30px, 6svh, 76px);
}
.hd-plouf, .hd-plouf *, .hd-plouf::before, .hd-plouf *::before, .hd-plouf::after, .hd-plouf *::after { box-sizing: border-box; }
.hd-plouf { background: var(--pool); }
.hd-plouf { margin: 0; background: var(--pool); color: var(--cream); font-family: var(--f-ui); -webkit-font-smoothing: antialiased; overflow-x: clip; }
.hd-plouf a { color: inherit; text-decoration: none; }
.hd-plouf .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.hd-plouf .status {
  display: inline-flex; align-items: center; gap: 9px; min-height: 46px;
  color: var(--cream); background: var(--navy); border: 2px solid var(--cream);
  border-radius: 24px; padding: 4px 6px 4px 15px; box-shadow: 0 3px 0 var(--navy);
  transition: transform .2s ease;
}
.hd-plouf .status:hover { transform: translateY(-2px); }
.hd-plouf .status b {
  font: 700 13px/1 var(--f-ui); letter-spacing: 0; text-transform: none;
  padding: 8px 11px; background: var(--sun); color: var(--navy); border-radius: 18px;
}
.hd-plouf .hero { position: relative; height: 100vh; height: 100svh; min-height: 560px; overflow: hidden; background: var(--pool); }
.hd-plouf .hero-bg { position: absolute; inset: -12%; will-change: transform; background:
  radial-gradient(120% 80% at 50% 0%, #3A7DE6 0%, transparent 60%),
  repeating-linear-gradient(0deg, rgba(11,36,99,.18) 0 2px, transparent 2px 64px),
  repeating-linear-gradient(90deg, rgba(11,36,99,.18) 0 2px, transparent 2px 64px), var(--pool);
  transition: visibility 0s linear 0s; }
.hd-plouf.has-gl .hero-bg { visibility: hidden; will-change: auto; transition: visibility 0s linear .38s; }
.hd-plouf .rope { position: absolute; z-index: 4; left: 0; right: 0; top: calc(var(--lane-top) + env(safe-area-inset-top)); margin: 0; display: flex; justify-content: center; gap: clamp(18px, 3.4vw, 56px); padding: 0 var(--gutter); font: 900 clamp(13px, .55vw + 9px, 18px)/1 var(--f-cond); letter-spacing: .06em; text-transform: uppercase; }
.hd-plouf .rope::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 8px; margin-top: -4px; z-index: -1; border-radius: 4px;
  background: repeating-linear-gradient(90deg, var(--coral) 0 16px, var(--navy) 16px 18px, var(--cream) 18px 34px, var(--navy) 34px 36px); }
.hd-plouf .title { width: max-content; position: absolute; pointer-events: none; z-index: 3; left: 50%; top: 50%; margin: 0; translate: -50% -50%;  will-change: transform; font-weight: 400; line-height: 1; }
.hd-plouf .word { display: flex; align-items: flex-end; font: 400 min(19.5vw, 35svh)/.86 var(--f-word); color: var(--cream); letter-spacing: -.01em; white-space: nowrap; }
.hd-plouf .l { position: relative; display: inline-block; transform: rotate(var(--r)) translateY(var(--dy)); transform-origin: 50% 100%; }
.hd-plouf .li { display: inline-block; transform-origin: 50% 100%; }
.hd-plouf .drop { position: absolute; left: 50%; top: -.2em; width: .17em; margin-left: -.085em; overflow: visible; }
.hd-plouf .drop path { fill: var(--sun); }
.hd-plouf .drop .drop-hi { fill: none; stroke: var(--cream); stroke-width: 3.2; stroke-linecap: round; opacity: .9; }
.hd-plouf .view { position: absolute; z-index: 2; inset: 0; }
.hd-plouf .title { transform: translateY(calc(var(--progress, 0) * 24svh)) scale(calc(1 - var(--progress, 0) * .14)); }
.hd-plouf .hero-bg { transform: rotate(calc(var(--progress, 0) * 5deg)) scale(calc(1 + var(--progress, 0) * .15)); }
.hd-plouf .hero :is(.rope, .foot, .stamp, .scroll) { opacity: calc(1 - var(--progress, 0) * 2.2); }
@keyframes plouf-float {
  0%, 100% { transform: translateY(-7px) rotate(-.8deg); }
  50% { transform: translateY(8px) rotate(.8deg); }
}
@keyframes plouf-wave {
  0%, 100% { translate: 0 -.022em; }
  50% { translate: 0 .022em; }
}
@media (prefers-reduced-motion: no-preference) {
  .hd-plouf .word { animation: plouf-float 5.4s ease-in-out infinite; }
  .hd-plouf .l { animation: plouf-wave 3.8s ease-in-out infinite; }
  .hd-plouf .l:nth-child(2) { animation-delay: -.5s; }
  .hd-plouf .l:nth-child(3) { animation-delay: -1s; }
  .hd-plouf .l:nth-child(4) { animation-delay: -1.5s; }
  .hd-plouf .l:nth-child(5) { animation-delay: -2s; }
  .hd-plouf .l:nth-child(6) { animation-delay: -2.5s; }
  .hd-plouf .ribbon-track { animation: ticker 36s linear infinite; }
  .hd-plouf .ribbon-b .ribbon-track { animation-direction: reverse; animation-duration: 28s; }
}
.hd-plouf .pool-ripple {
  position: absolute; width: 128px; height: 128px; border-radius: 50%;
  border: 3px solid #fff9; box-shadow: inset 0 0 16px #fff5;
  pointer-events: none; animation: pool-ripple .75s ease-out forwards;
}
@keyframes pool-ripple {
  from { transform: translate(-50%, -50%) scale(.05); }
  to { transform: translate(-50%, -50%) scale(1.6); opacity: 0; }
}
.hd-plouf .view canvas { transition: opacity .36s ease; position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; }
.hd-plouf.has-gl .view canvas { opacity: 1; }
.hd-plouf.is-offscreen :is(.word, .l, .stamp-ring, .scroll i::after) { animation-play-state: paused; }
/* Staggered hero entrance synced to the 5-panel curtain peel (pure CSS, zero GSAP) */
@keyframes hero-letter-in {
  from { transform: translateY(120%) rotate(var(--enter-r, -12deg)); opacity: 0; }
  to { transform: translateY(0) rotate(0deg); opacity: 1; }
}
@keyframes hero-drop-in {
  0% { transform: translateY(-280%); opacity: 0; }
  36% { transform: translateY(0%); opacity: 1; }
  54% { transform: translateY(-48%); opacity: 1; }
  72% { transform: translateY(0%); opacity: 1; }
  84% { transform: translateY(-18%); opacity: 1; }
  94% { transform: translateY(0%); opacity: 1; }
  100% { transform: translateY(0%); opacity: 1; }
}
@keyframes hero-rope-in {
  from { transform: translateY(-34px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
@keyframes hero-foot-in {
  from { transform: translateY(40px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
@keyframes hero-stamp-in {
  from { transform: scale(0) rotate(-180deg); opacity: 0; }
  to { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes hero-scroll-in {
  from { transform: translateX(-50%) translateY(20px); opacity: 0; }
  to { transform: translateX(-50%) translateY(0); opacity: 1; }
}
.hd-plouf.is-pre :is(.li, #drop, #rope, #foot, #stamp, #scrollHint) { opacity: 0; }
.hd-plouf.is-pre .li { transform: translateY(120%) rotate(var(--enter-r, -12deg)); }
.hd-plouf.is-pre #drop { transform: translateY(-280%); }
.hd-plouf.is-pre #rope { transform: translateY(-34px); }
.hd-plouf.is-pre #foot { transform: translateY(40px); }
.hd-plouf.is-pre #stamp { transform: scale(0) rotate(-180deg); }
.hd-plouf.is-pre #scrollHint { transform: translateX(-50%) translateY(20px); }
.hd-plouf .l:nth-child(odd) .li { --enter-r: -12deg; }
.hd-plouf .l:nth-child(even) .li { --enter-r: 12deg; }
@media (prefers-reduced-motion: no-preference) {
  .hd-plouf.is-entering .li {
    animation: hero-letter-in 1.1s cubic-bezier(.34, 1.48, .64, 1) calc(.22s + var(--li-i, 0) * .06s) both;
  }
  .hd-plouf.is-entering .l:nth-child(1) .li { --li-i: 0; }
  .hd-plouf.is-entering .l:nth-child(2) .li { --li-i: 1; }
  .hd-plouf.is-entering .l:nth-child(3) .li { --li-i: 2; }
  .hd-plouf.is-entering .l:nth-child(4) .li { --li-i: 3; }
  .hd-plouf.is-entering .l:nth-child(5) .li { --li-i: 4; }
  .hd-plouf.is-entering .l:nth-child(6) .li { --li-i: 5; }
  .hd-plouf.is-entering #drop {
    animation: hero-drop-in .9s linear .58s both;
  }
  .hd-plouf.is-entering #rope {
    animation: hero-rope-in .85s cubic-bezier(.16, 1, .3, 1) .48s both;
  }
  .hd-plouf.is-entering #foot {
    animation: hero-foot-in .95s cubic-bezier(.16, 1, .3, 1) .58s both;
  }
  .hd-plouf.is-entering #stamp {
    animation: hero-stamp-in 1.1s cubic-bezier(.34, 1.56, .64, 1) .68s both;
  }
  .hd-plouf.is-entering #scrollHint {
    animation: hero-scroll-in .8s cubic-bezier(.16, 1, .3, 1) .95s both;
  }
}
@media (max-aspect-ratio: 17/20) {
  .hd-plouf .title { top: 40%; }
}
.hd-plouf .stamp { position: absolute; z-index: 3; left: calc(var(--gutter) + 1vw); top: max(104px, 15%); width: clamp(78px, min(9vw, 14vh), 126px); aspect-ratio: 1; }
.hd-plouf .stamp { transition: transform .25s ease; }
.hd-plouf .stamp:is(:hover, :focus-visible) { transform: rotate(-7deg) scale(1.08); }
.hd-plouf .stamp-ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: hd-plouf-spin 18s linear infinite; overflow: visible; }
.hd-plouf .stamp-ring circle { fill: var(--coral); }
.hd-plouf .stamp-ring text { font: 900 19.5px var(--f-cond); letter-spacing: .09em; fill: var(--cream); }
@keyframes hd-plouf-spin { to { transform: rotate(360deg); } }
.hd-plouf .stamp-c { position: absolute; inset: 27%; margin: 0; border-radius: 50%; background: var(--cream); color: var(--navy); display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: .9; }
.hd-plouf .stamp-c b { font: 400 clamp(24px, 2.4vw, 36px)/.9 var(--f-word); }
.hd-plouf .stamp-c span { font: 900 clamp(9px, .7vw, 12px)/1 var(--f-cond); text-transform: uppercase; letter-spacing: .1em; }
.hd-plouf .foot { position: absolute; z-index: 4; left: var(--gutter); right: var(--gutter); bottom: clamp(24px, 4.6vh, 56px); display: flex; justify-content: flex-end; align-items: flex-end; gap: 24px; pointer-events: none; }
.hd-plouf .tag { text-align: right; }
.hd-plouf .tag p { margin: 0; }
.hd-plouf .tag-k { font: 400 clamp(22px, 1.6vw + 8px, 34px)/1 var(--f-word); color: var(--sun); }
.hd-plouf .tag-t { font: 900 clamp(26px, 2.3vw + 8px, 46px)/.92 var(--f-cond); text-transform: uppercase; letter-spacing: .01em; margin-top: 6px !important; }
.hd-plouf .tag-h { font: 600 clamp(11px, .35vw + 9px, 14px)/1 var(--f-ui); margin-top: 10px !important; opacity: .85; }
.hd-plouf .scroll { position: absolute; z-index: 4; left: 50%; bottom: 14px; margin: 0; transform: translateX(-50%); display: flex; flex-direction: row; align-items: center; gap: 10px;  font: 900 12px/1 var(--f-cond); letter-spacing: .16em; text-transform: uppercase; }
.hd-plouf .scroll i { position: relative; width: 2px; height: 22px; background: rgba(247,241,227,.3); border-radius: 2px; overflow: hidden; }
.hd-plouf .scroll i::after { content: ""; position: absolute; left: -2px; top: -8px; width: 6px; height: 8px; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; background: var(--sun); animation: hd-plouf-drip 1.8s cubic-bezier(.5,0,.75,0) infinite; }
@keyframes hd-plouf-drip { 0% { transform: translateY(0); } 80%, 100% { transform: translateY(32px); } }
.hd-plouf .band { position: relative; padding: clamp(34px, 5vw, 62px) 0; background: var(--navy); overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.hd-plouf .ribbon { position: relative; width: 130%; margin-left: -15%; overflow: hidden; white-space: nowrap; }
.hd-plouf .ribbon-track { display: inline-flex; align-items: center; gap: clamp(20px, 2.6vw, 44px); padding-right: clamp(20px, 2.6vw, 44px); will-change: transform; }
.hd-plouf .ribbon-a { background: var(--sun); color: var(--navy); transform: rotate(-4deg); padding: clamp(12px, 1.4vw, 22px) 0; }
.hd-plouf .ribbon-a span { font: 400 clamp(40px, 6.4vw, 108px)/1 var(--f-word); text-transform: uppercase; }
.hd-plouf .ribbon-a i { font-style: normal; color: var(--coral); font: 400 clamp(28px, 4.4vw, 72px)/1 var(--f-word); }
.hd-plouf .ribbon-b { background: var(--cream); color: var(--coral); transform: rotate(2.5deg); margin-top: -10px; padding: clamp(9px, 1vw, 16px) 0; }
.hd-plouf .ribbon-b span { font: 900 clamp(26px, 3.6vw, 58px)/1 var(--f-cond); text-transform: uppercase; }
.hd-plouf .ribbon-b i { font-style: normal; color: var(--pool); font-size: clamp(14px, 1.8vw, 28px); }
.hd-plouf .after { background: var(--bg, var(--cream)); color: var(--ink, var(--navy)); padding: clamp(34px, 5vw, 60px) var(--gutter); border-top: 2px solid var(--ink, var(--navy)); }
.hd-plouf .stats-wrap { max-width: 1400px; margin: 0 auto; }
.hd-plouf .stats-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; margin-bottom: clamp(18px, 2.4vw, 28px); }
.hd-plouf .stats-sub { font: 900 clamp(18px, 2.1vw, 28px)/1.05 var(--f-cond); text-transform: uppercase; letter-spacing: .02em; margin: 0; color: var(--ink, var(--navy)); }
.hd-plouf .stats-live { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; border: 2px solid var(--navy); background: var(--mint); color: var(--navy); font: 700 10.5px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase; box-shadow: 2px 2px 0 var(--navy); }
.hd-plouf .stats-live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--navy); animation: hd-plouf-pulse 1.8s infinite; }
@keyframes hd-plouf-pulse { 0% { box-shadow: 0 0 0 0 rgba(11,36,99,.55); } 70% { box-shadow: 0 0 0 7px rgba(11,36,99,0); } 100% { box-shadow: 0 0 0 0 rgba(11,36,99,0); } }
.hd-plouf .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.6vw, 20px); }
.hd-plouf .stat-card { border-radius: 20px; border: 2px solid var(--ink, var(--navy)); padding: clamp(16px, 2vw, 24px); box-shadow: 4px 4px 0 var(--ink, var(--navy)); display: flex; flex-direction: column; justify-content: space-between; min-width: 0; }
.hd-plouf .stat-card--sun { background: var(--sun); color: var(--navy); border-color: var(--navy); box-shadow: 4px 4px 0 var(--navy); }
.hd-plouf .stat-card--pool { background: var(--pool); color: var(--cream); border-color: var(--navy); box-shadow: 4px 4px 0 var(--navy); }
.hd-plouf .stat-card--coral { background: var(--coral); color: var(--navy); border-color: var(--navy); box-shadow: 4px 4px 0 var(--navy); }
.hd-plouf .stat-card--elev { background: var(--bg-elev, #FFFDF7); color: var(--ink, var(--navy)); }
.hd-plouf .stat-k { font: 700 clamp(9.5px, .8vw, 11px)/1.2 var(--f-mono); text-transform: uppercase; letter-spacing: .14em; opacity: .82; margin: 0; }
.hd-plouf .stat-v { font: 400 clamp(28px, 3.2vw, 44px)/.98 var(--f-word); font-variant-numeric: tabular-nums; margin: 10px 0 4px; word-break: break-word; }
.hd-plouf .stat-d { font: 600 clamp(11px, .9vw, 12.5px)/1.35 var(--f-ui); opacity: .82; margin: 0; }
@media (min-width: 768px) {
.hd-plouf .foot { right: max(100px, var(--gutter)); }
}
@media (max-width: 900px) {
.hd-plouf .stamp { top: auto; bottom: 18%; left: var(--gutter); width: 80px; }
.hd-plouf .scroll { display: none; }
.hd-plouf .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 767px) {
.hd-plouf { --lane-top: clamp(24px, 5svh, 54px); --gutter: clamp(14px, 4vw, 24px); }
.hd-plouf .hero { min-height: calc(560px + env(safe-area-inset-top)); }
.hd-plouf .rope { padding: 0 7px; font-size: clamp(12px, 3.55vw, 16px); letter-spacing: .03em; }
.hd-plouf .status { gap: 8px; padding-left: 11px; white-space: nowrap; }
.hd-plouf .status b { font-size: 12px; padding: 8px 9px; }
.hd-plouf .stamp { width: clamp(60px, 16vw, 80px); bottom: 25%; }
.hd-plouf .stamp-c b { font-size: 18px; }
.hd-plouf .stamp-c span { font-size: 8px; }
.hd-plouf .foot { justify-content: center; bottom: calc(26px + env(safe-area-inset-bottom)); }
.hd-plouf .tag { text-align: center; }
.hd-plouf .tag-t { font-size: clamp(26px, 4svh, 36px); }
.hd-plouf .tag-h { font-size: 12px; }
.hd-plouf .band { padding: 28px 0; }
.hd-plouf .stat-card { border-radius: 16px; padding: 14px; box-shadow: 3px 3px 0 var(--navy); }
.hd-plouf .stat-v { font-size: clamp(24px, 7vw, 34px); }
.hd-plouf .stat-k { letter-spacing: .08em; }
.hd-plouf .stats-grid { gap: 14px; }
}
@media (max-width: 359px) {
.hd-plouf .status { font-size: 11.5px; }
.hd-plouf .status b { font-size: 11px; }
.hd-plouf .tag-h { font-size: 11px; }
}
@media (max-width: 767px) and (min-aspect-ratio: 17/20) {
.hd-plouf .foot { right: 80px; justify-content: flex-end; }
.hd-plouf .tag { text-align: right; }
}
@media (orientation: landscape) and (max-height: 540px) {
.hd-plouf .title { top: 46%; }
.hd-plouf .word { font-size: min(19vw, 31svh); }
.hd-plouf .stamp { top: auto; bottom: 14%; width: 66px; }
.hd-plouf .foot { right: var(--gutter); }
.hd-plouf .tag-t { font-size: 25px; }
.hd-plouf .scroll { display: none; }
}
@media (prefers-reduced-motion: reduce) {
.hd-plouf .stamp-ring, .hd-plouf .scroll i::after { animation: none; }
}
`

/* static markup — the effect below brings it to life */
function buildMarkup(stats: LiveChapterStats) {
  return String.raw`
<div id="ploufRoot">
  <section class="hero" id="top" aria-label="µLearn CHN at College of Engineering Chengannur">
    <div class="hero-bg" id="heroBg" aria-hidden="true"></div>
    <div class="rope" id="rope">
      <a class="status" href="#stats">College of Engineering Chengannur
        <b>${stats.rank ? 'Rank #' + stats.rank : 'Stats'}</b>
      </a>
    </div>
    <h1 class="title" id="title">
      <span class="sr-only">µLearn CHN — College of Engineering Chengannur campus chapter</span>
      <span class="word" id="word" aria-hidden="true">
        <span class="l" style="--r:-5deg;--dy:.04em"><span class="li"><svg viewBox="0 0 26 36" style="display:block;height:.82em;width:auto;fill:currentColor;transform:translateY(.08em)" aria-hidden="true"><path d="M24.1383 20.3296C25.1491 20.3296 25.9685 21.149 25.9685 22.1598V22.8523C25.9685 24.2455 24.839 25.3749 23.4458 25.3749H23.1985C20.6923 25.3749 18.9281 24.4186 17.9059 22.506C16.2571 24.8473 13.7674 26.018 10.4368 26.018C8.14779 26.018 5.34208 27.6679 5.34208 29.9569V32.5966C5.34208 34.0718 4.14622 35.2677 2.67104 35.2677C1.19587 35.2677 0 34.0718 0 32.5966V3.31407C0 1.83889 1.19587 0.643029 2.67104 0.643029C4.14622 0.643029 5.34208 1.83889 5.34208 3.31407V15.2843C5.34208 17.098 5.83672 18.5159 6.82599 19.5382C7.81527 20.5275 9.15079 21.0221 10.8326 21.0221C12.7452 21.0221 14.2785 20.445 15.4327 19.2909C16.5868 18.1037 17.1639 16.2901 17.1639 13.8499V3.31407C17.1639 1.8389 18.3598 0.643029 19.835 0.643029C21.3101 0.643029 22.506 1.83889 22.506 3.31407V18.6973C22.506 19.1919 22.6544 19.5877 22.9512 19.8844C23.248 20.1812 23.6437 20.3296 24.1383 20.3296Z"/></svg></span></span>
        <span class="l" style="--r:3deg;--dy:-.03em"><span class="li">L</span></span>
        <span class="l" style="--r:-2deg;--dy:.02em"><span class="li">E</span></span>
        <span class="l l-o" style="--r:3deg;--dy:-.02em"><span class="li">A</span>
          <svg class="drop" id="drop" viewBox="0 0 40 56"><path d="M20 2C20 2 4 24 4 35a16 16 0 0 0 32 0C36 24 20 2 20 2Z"/><path class="drop-hi" d="M12 36c0 5 3 8 7 9"/></svg>
        </span>
        <span class="l" style="--r:-3deg;--dy:.03em"><span class="li">R</span></span>
        <span class="l" style="--r:2deg;--dy:-.02em"><span class="li">N</span></span>
      </span>
    </h1>
    <div class="view" id="view" aria-hidden="true"></div>
    <a class="stamp" id="stamp" href="#interest-groups" aria-label="Explore learning tracks">
      <svg class="stamp-ring" viewBox="0 0 200 200">
        <defs><path id="stampPath" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs>
        <circle cx="100" cy="100" r="96"/>
        <text><textPath href="#stampPath">PEER LEARNING ✱ PROOF OF WORK ✱ BUILD TOGETHER ✱ </textPath></text>
      </svg>
      <p class="stamp-c"><b>${stats.interestGroups}</b><span>tracks</span></p>
    </a>
    <div class="foot" id="foot">
      <div class="tag">
        <p class="tag-k">Chengannur!</p>
        <p class="tag-t">Learn in public.<br>Build together.</p>
        <p class="tag-h">${stats.students} Learners · ${stats.karma} Karma</p>
      </div>
    </div>
    <a href="#stats" class="scroll" id="scrollHint"><span>Dive in</span><i></i></a>
  </section>
  <section class="band" aria-label="Chapter pillars and tracks">
    <div class="ribbon ribbon-a"><div class="ribbon-track">
      <span>Peer Learning</span><i>✱</i><span>Build Sprints</span><i>✱</i><span>Hackathons</span><i>✱</i><span>Ship Work</span><i>✱</i>
      <span>Peer Learning</span><i>✱</i><span>Build Sprints</span><i>✱</i><span>Hackathons</span><i>✱</i><span>Ship Work</span><i>✱</i>
    </div></div>
    <div class="ribbon ribbon-b"><div class="ribbon-track">
      <span>Artificial Intelligence</span><i>●</i><span>UI / UX</span><i>●</i><span>Cybersecurity</span><i>●</i><span>Web Dev</span><i>●</i><span>Startups</span><i>●</i>
      <span>Artificial Intelligence</span><i>●</i><span>UI / UX</span><i>●</i><span>Cybersecurity</span><i>●</i><span>Web Dev</span><i>●</i><span>Startups</span><i>●</i>
    </div></div>
  </section>
  <section class="after" id="stats" aria-label="µLearn CHN chapter statistics">
    <div class="stats-wrap">
      <div class="stats-head">
        <p class="stats-sub">College of Engineering Chengannur · Powered by GTech <span style="text-transform:none">µ</span>Learn</p>
        <span class="stats-live">${stats.isLive ? '<i class="stats-live-dot"></i>µLearn leaderboard' : 'Chapter snapshot'}</span>
      </div>
      <div class="stats-grid">
        <div class="stat-card stat-card--sun">
          <p class="stat-k">Learners Enrolled</p>
          <p class="stat-v">${stats.students}</p>
          <p class="stat-d">CEC builders on the µLearn grid</p>
        </div>
        <div class="stat-card stat-card--pool">
          <p class="stat-k">Total Karma Earned</p>
          <p class="stat-v">${stats.karma}</p>
          <p class="stat-d">Karma earned by CHN learners</p>
        </div>
        <div class="stat-card stat-card--coral">
          <p class="stat-k">Overall campus rank</p>
          <p class="stat-v">${stats.rank ? '#' + stats.rank : '—'}</p>
          <p class="stat-d">${stats.monthlyRank ? 'This month · #' + stats.monthlyRank : stats.rank ? 'All-time leaderboard' : 'Rank unavailable'}</p>
        </div>
        <div class="stat-card stat-card--elev">
          <p class="stat-k">Interest Groups</p>
          <p class="stat-v">${stats.interestGroups}</p>
          <p class="stat-d">AI · UI/UX · Cyber · Web · Startups</p>
        </div>
      </div>
    </div>
  </section>
</div>
`
}

export default function PoolHeaderPlouf({ liveStats }: { liveStats: LiveChapterStats }) {
  const ref = useRef<HTMLDivElement>(null)
  const markup = buildMarkup(liveStats)
  useEffect(() => runHero(ref.current), [markup])
  return (
    <>
      <style>{CSS}</style>
      <div ref={ref} className="hd-plouf" dangerouslySetInnerHTML={{ __html: markup }} />
    </>
  )
}

function runHero(rootEl) {
  if (!rootEl) return;
  let alive = true;
  const cleanups = [];
  const events = new AbortController();
  const listen = (target, type, handler, options = {}) =>
    target.addEventListener(type, handler, { ...options, signal: events.signal });
  const yieldToMain = () =>
    typeof globalThis.scheduler?.yield === 'function'
      ? globalThis.scheduler.yield()
      : new Promise((resolve) => setTimeout(resolve, 0));

  async function loadGraphics() {
    const [THREE, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
      import("three"),
      import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
    ]);

    /* PLOUF — unified single-context WebGL2 stage (pool water backdrop + 3D floating toys).
     * Renders the tileable water caustic into a 256x256 repeat-wrapped render target once per frame,
     * composites crisp pool tiles + drifting caustics + click ripples onto the opaque background,
     * then renders the 3D ring, duck, GPU-waving pennant, and orbiting toys on top. */

    const C = {
      coral: '#FF5E4D', cream: '#F7F1E3', sun: '#FFC83D', mint: '#5ED6B4', pool: '#1B5FD0', navy: '#0B2463',
      duck: '#FFD21F', beak: '#FF8A1E', lemon: '#FFE45C', rind: '#3FA34D', melon: '#FF4D5E', wood: '#D9A86C', pink: '#FF8FB1',
    };

    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const easeOutBack = (t, s = 1.7) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
    function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

    /* ---------- shaders ---------- */
    const quadVert = /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

    const causticFrag = /* glsl */`
    precision highp float;
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec2 p = mod(vUv * 6.2831853, 6.2831853) - 250.0;
      vec2 i = p;
      float c = 1.0;
      float inten = 0.005;
      float t = uTime * 0.45;
      for (int n = 0; n < 5; n++) {
        float tt = t * (1.0 - (3.5 / float(n + 1)));
        i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
        float dx = sin(i.x + tt);
        float dy = cos(i.y + tt);
        dx = (dx >= 0.0 ? 1.0 : -1.0) * max(abs(dx), 0.001);
        dy = (dy >= 0.0 ? 1.0 : -1.0) * max(abs(dy), 0.001);
        vec2 v = p * (inten / vec2(dx, dy));
        c += 1.0 / max(length(v), 0.001);
      }
      c /= 5.0;
      c = 1.17 - pow(max(c, 0.0), 1.4);
      float outC = clamp(pow(abs(c), 8.0), 0.0, 1.0);
      gl_FragColor = vec4(outC, outC, outC, 1.0);
    }`;

    const poolFrag = /* glsl */`
    precision highp float;
    uniform float uTime;
    uniform float uProgress;
    uniform vec2 uRes;
    uniform vec4 uRip[4];
    uniform vec3 uDeep, uPool, uTile, uLight;
    uniform sampler2D uCaustic;
    varying vec2 vUv;

    void main() {
      vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
      float t = uTime;

      // Apply scroll parallax rotation/scale in the shader instead of rotating an oversized canvas layer
      vec2 center = uRes * 0.5;
      vec2 rel = px - center;
      float ang = -uProgress * 0.0872665;
      float cs = cos(ang), sn = sin(ang);
      float invScale = 1.0 / (1.0 + uProgress * 0.15);
      vec2 worldPx = mat2(cs, -sn, sn, cs) * rel * invScale + center;

      // Click ripples: ring height + radial push in viewport space
      float ring = 0.0;
      vec2 bend = vec2(0.0);
      for (int k = 0; k < 4; k++) {
        if (uRip[k].w < 0.5) continue;
        float age = t - uRip[k].z;
        if (age < 0.0 || age > 3.0) continue;
        vec2 d = px - uRip[k].xy;
        float r = length(d);
        float front = (r - age * 420.0) / 26.0;
        float h = exp(-front * front) * exp(-age * 1.3);
        ring += h;
        bend += (r > 0.001 ? d / r : vec2(0.0)) * h * 10.0;
      }

      // Water wobble on the 64px tile grid (crisp at full display resolution)
      vec2 q = worldPx + vec2(sin(worldPx.y * 0.018 + t * 1.1), cos(worldPx.x * 0.016 - t * 0.9)) * 3.5 + bend;
      vec2 g = abs(fract(q / 64.0) - 0.5) * 64.0;
      float grout = smoothstep(29.2, 31.2, max(g.x, g.y));

      float y = vUv.y;
      vec3 col = mix(uDeep, uPool, smoothstep(0.0, 0.85, y));
      col = mix(col, uTile, grout * 0.38);

      // Two-layer drifting caustics sampled from the 256x256 tileable target
      vec2 cu = worldPx / 340.0 + vec2(t * 0.02, -t * 0.015) + bend / 340.0;
      float c1 = texture2D(uCaustic, cu).r;
      float c2 = texture2D(uCaustic, cu * 1.7 + vec2(0.31, 0.67) + vec2(-t * 0.014, t * 0.01)).r;
      float c = c1 * 0.75 + c2 * 0.35;
      col += uLight * c * (0.24 + 0.14 * y);
      col += uLight * ring * 0.35;

      gl_FragColor = vec4(col, 1.0);
    }`;

    /* ---------- materials ---------- */
    const vinyl = (o = {}) => new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, ...o });
    const rubber = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3 });
    const matte = (color, r = 0.6) => new THREE.MeshStandardMaterial({ color, roughness: r });

    function canvasTex(w, h, draw) {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      draw(c.getContext('2d'), w, h);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      return t;
    }
    const stripes = (n, a, b) => canvasTex(256, 4, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * w) / n, 0, w / n + 1, h); } });

    /* ---------- pieces ---------- */
    function swimRing(R, r, n, a, b, tubular = 72, radial = 28) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(R, r, radial, tubular), vinyl({ map: stripes(n, a, b) }));
      m.rotation.x = Math.PI / 2;
      return m;
    }

    function duck(scale = 1) {
      const g = new THREE.Group();
      const yellow = rubber(C.duck);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 20), yellow);
      body.scale.set(1.25, 0.82, 1);
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), yellow);
      tail.scale.set(1, 0.8, 0.8); tail.position.set(-0.68, 0.26, 0); tail.rotation.z = 0.7;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 24, 18), yellow);
      head.position.set(0.42, 0.72, 0);
      const beak = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 10), rubber(C.beak));
      beak.scale.set(1.15, 0.42, 0.85); beak.position.set(0.8, 0.64, 0);
      const wingGeo = new THREE.SphereGeometry(0.32, 16, 12);
      const wings = [1, -1].map((s) => { const w = new THREE.Mesh(wingGeo, yellow); w.scale.set(1.2, 0.6, 0.35); w.position.set(-0.06, 0.12, s * 0.58); w.rotation.z = 0.35; return w; });
      const eyeM = new THREE.MeshPhysicalMaterial({ color: '#111522', roughness: 0.15, clearcoat: 1 });
      const eyeGeo = new THREE.SphereGeometry(0.065, 12, 8);
      const eyes = [1, -1].map((s) => { const e = new THREE.Mesh(eyeGeo, eyeM); e.position.set(0.7, 0.84, s * 0.2); return e; });
      g.add(body, tail, head, beak, ...wings, ...eyes);
      g.scale.setScalar(scale);
      return g;
    }

    /* Flag on a stick — animated completely on the GPU (zero per-frame JS vertex uploads). */
    function flag() {
      const g = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.1, 10), matte(C.wood, 0.5));
      pole.position.y = 1.05;
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), vinyl({ color: C.sun }));
      knob.position.y = 2.12;
      const flagCanvas = document.createElement('canvas');
      flagCanvas.width = 512; flagCanvas.height = 300;
      const drawFlag = () => {
        const c = flagCanvas.getContext('2d');
        c.clearRect(0, 0, flagCanvas.width, flagCanvas.height);
        c.fillStyle = C.coral;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(flagCanvas.width, flagCanvas.height * 0.5); c.lineTo(0, flagCanvas.height); c.closePath(); c.fill();
        c.fillStyle = C.cream; c.font = '88px "Titan One", sans-serif'; c.textBaseline = 'middle';
        c.fillText('CHN', 26, flagCanvas.height * 0.52);
      };
      drawFlag();
      const tex = new THREE.CanvasTexture(flagCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.premultiplyAlpha = false;
      const W = 1.15, H = 0.68;
      const geo = new THREE.PlaneGeometry(W, H, 16, 4);
      geo.translate(W / 2, 0, 0);
      const uniforms = {
        uMap: { value: tex },
        uTime: { value: 0 },
        uW: { value: W },
        uLightDir: { value: new THREE.Vector3(4.6, 6.2, 2.8).normalize() },
      };
      const clothMat = new THREE.ShaderMaterial({
        uniforms,
        side: THREE.DoubleSide,
        vertexShader: /* glsl */`
          uniform float uTime;
          uniform float uW;
          varying vec2 vUv;
          varying vec3 vNormalW;
          void main() {
            vUv = uv;
            vec3 p = position;
            float k = p.x / uW;
            float phase = p.x * 5.2 - uTime * 5.5 + p.y * 1.2;
            p.z += sin(phase) * 0.1 * k;
            p.y -= k * k * 0.06;
            float dzdx = (sin(phase) / uW + cos(phase) * 5.2 * k) * 0.1;
            float dzdy = cos(phase) * 1.2 * 0.1 * k;
            vec3 n = normalize(vec3(-dzdx, -dzdy, 1.0));
            vNormalW = normalize(mat3(modelMatrix) * n);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }`,
        fragmentShader: /* glsl */`
          uniform sampler2D uMap;
          uniform vec3 uLightDir;
          varying vec2 vUv;
          varying vec3 vNormalW;
          void main() {
            vec4 texel = texture2D(uMap, vUv);
            if (texel.a < 0.5) discard;
            vec3 n = gl_FrontFacing ? vNormalW : -vNormalW;
            float ndl = max(dot(normalize(n), uLightDir), 0.0);
            vec3 col = texel.rgb * (0.68 + 0.52 * ndl);
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      });
      const cloth = new THREE.Mesh(geo, clothMat);
      cloth.position.set(0.03, 1.72, 0);
      g.add(pole, knob, cloth);
      return {
        group: g,
        wave(t) { uniforms.uTime.value = t; },
        refreshFont() { drawFlag(); tex.needsUpdate = true; },
      };
    }

    function beachBall(r = 0.42) {
      const tex = canvasTex(256, 128, (g, w, h) => {
        const cols = [C.coral, C.cream, C.sun, C.cream, C.mint, C.cream];
        cols.forEach((c, i) => { g.fillStyle = c; g.fillRect((i * w) / 6, 0, w / 6 + 1, h); });
        g.fillStyle = C.cream; g.fillRect(0, 0, w, h * 0.09); g.fillRect(0, h * 0.91, w, h * 0.09);
      });
      return new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), vinyl({ map: tex }));
    }

    function lemonSlice(r = 0.38) {
      const face = canvasTex(192, 192, (g, w) => {
        g.fillStyle = '#F3D23A'; g.beginPath(); g.arc(w / 2, w / 2, w / 2, 0, 7); g.fill();
        g.fillStyle = '#FFF6C9'; g.beginPath(); g.arc(w / 2, w / 2, w * 0.44, 0, 7); g.fill();
        g.fillStyle = C.lemon;
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2, b = ((i + 1) / 9) * Math.PI * 2;
          g.beginPath(); g.moveTo(w / 2 + Math.cos(a + 0.06) * 9, w / 2 + Math.sin(a + 0.06) * 9);
          g.arc(w / 2, w / 2, w * 0.4, a + 0.08, b - 0.08); g.closePath(); g.fill();
        }
      });
      const side = matte('#F3C928', 0.5);
      const top = new THREE.MeshPhysicalMaterial({ map: face, roughness: 0.35, clearcoat: 0.8 });
      return new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.1, 32), [side, top, top]);
    }

    function iceLolly(a, b) {
      const g = new THREE.Group();
      const tex = canvasTex(4, 128, (c, w, h) => { c.fillStyle = a; c.fillRect(0, 0, w, h * 0.46); c.fillStyle = b; c.fillRect(0, h * 0.46, w, h); });
      const pop = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.72, 0.17, 3, 0.085), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.25, clearcoat: 1 }));
      const stick = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.42, 0.035, 2, 0.017), matte(C.wood, 0.7));
      stick.position.y = -0.5;
      g.add(pop, stick);
      g.children.forEach((m) => (m.position.y += 0.12));
      return g;
    }

    function starfish(r = 0.42) {
      const s = new THREE.Shape();
      const n = 5, inner = r * 0.42;
      for (let i = 0; i <= n * 2; i++) {
        const a = (i / (n * 2)) * Math.PI * 2 + Math.PI / 2;
        const rr = i % 2 ? inner : r;
        const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
        if (i === 0) s.moveTo(x, y);
        else {
          const am = ((i - 0.5) / (n * 2)) * Math.PI * 2 + Math.PI / 2;
          const rm = (i % 2 ? r : inner) * 0.78 + (i % 2 ? inner : r) * 0.22;
          s.quadraticCurveTo(Math.cos(am) * rm, Math.sin(am) * rm, x, y);
        }
      }
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 5 });
      geo.center();
      return new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#FF7A45', roughness: 0.55, clearcoat: 0.3 }));
    }

    function sunglasses() {
      const g = new THREE.Group();
      const frame = vinyl({ color: C.pink });
      const lens = new THREE.MeshPhysicalMaterial({ color: '#122047', roughness: 0.05, metalness: 0.2, clearcoat: 1, transparent: true, opacity: 0.88 });
      const rimGeo = new THREE.TorusGeometry(0.17, 0.038, 10, 28);
      const lensGeo = new THREE.CircleGeometry(0.16, 20);
      const templeGeo = new RoundedBoxGeometry(0.035, 0.035, 0.42, 2, 0.015);
      for (const s of [-1, 1]) {
        const rim = new THREE.Mesh(rimGeo, frame); rim.position.x = s * 0.22;
        const l = new THREE.Mesh(lensGeo, lens); l.position.x = s * 0.22;
        const temple = new THREE.Mesh(templeGeo, frame); temple.position.set(s * 0.38, 0.04, -0.2);
        g.add(rim, l, temple);
      }
      const bridge = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 8, 12, Math.PI), frame); bridge.position.y = 0.04;
      g.add(bridge);
      return g;
    }

    function flipFlop() {
      const g = new THREE.Group();
      const s = new THREE.Shape();
      s.moveTo(0, -0.42);
      s.bezierCurveTo(0.17, -0.42, 0.17, -0.18, 0.13, -0.05);
      s.bezierCurveTo(0.1, 0.06, 0.2, 0.18, 0.18, 0.3);
      s.bezierCurveTo(0.16, 0.45, -0.14, 0.47, -0.17, 0.3);
      s.bezierCurveTo(-0.19, 0.18, -0.1, 0.06, -0.13, -0.05);
      s.bezierCurveTo(-0.17, -0.18, -0.17, -0.42, 0, -0.42);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 12 });
      geo.center();
      const sole = new THREE.Mesh(geo, rubber(C.mint));
      const strapM = rubber(C.coral);
      const strapGeo = new THREE.TorusGeometry(0.17, 0.025, 8, 16, Math.PI * 0.62);
      for (const s2 of [-1, 1]) {
        const strap = new THREE.Mesh(strapGeo, strapM);
        strap.position.set(s2 * 0.02, 0.1, 0.03);
        strap.rotation.set(0, s2 * 1.1, Math.PI / 2 + (s2 > 0 ? 0 : Math.PI));
        g.add(strap);
      }
      g.add(sole);
      return g;
    }

    function watermelon() {
      const s = new THREE.Shape();
      const R = 0.5, a0 = -Math.PI / 2 - 0.5, a1 = -Math.PI / 2 + 0.5;
      s.moveTo(0, 0.12); s.lineTo(Math.cos(a0) * R, Math.sin(a0) * R + 0.12);
      s.absarc(0, 0.12, R, a0, a1, false); s.lineTo(0, 0.12);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2, curveSegments: 16 });
      geo.center();
      const red = new THREE.Color(C.melon).convertSRGBToLinear(), wht = new THREE.Color('#F4F7DE').convertSRGBToLinear(), grn = new THREE.Color(C.rind).convertSRGBToLinear();
      geo.computeBoundingBox();
      const top = geo.boundingBox.max.y;
      const p = geo.attributes.position; const col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const d = Math.hypot(p.getX(i), p.getY(i) - top);
        const c = d > 0.47 ? grn : d > 0.42 ? wht : red;
        col.set([c.r, c.g, c.b], i * 3);
      }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.6 })));
      const seedM = matte('#1d1410', 0.3);
      const seedGeo = new THREE.SphereGeometry(0.025, 8, 6);
      const r = rng(9);
      for (let i = 0; i < 6; i++) {
        const sd = new THREE.Mesh(seedGeo, seedM);
        sd.scale.set(0.7, 1.3, 0.4);
        sd.position.set((r() - 0.5) * 0.28, top - 0.18 - r() * 0.15, 0.09);
        g.add(sd);
      }
      return g;
    }

    function iceCube() {
      return new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.34, 0.34, 2, 0.06),
        new THREE.MeshPhysicalMaterial({ color: '#CFEFFF', roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.62, ior: 1.31, specularIntensity: 1 }));
    }

    function contactShadow(w, d) {
      const tex = canvasTex(192, 192, (g, s) => {
        const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
        gr.addColorStop(0, 'rgba(5,18,60,.85)'); gr.addColorStop(0.45, 'rgba(5,18,60,.35)'); gr.addColorStop(1, 'rgba(5,18,60,0)');
        g.fillStyle = gr; g.fillRect(0, 0, s, s);
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.renderOrder = -1;
      return m;
    }

    /* ---------- unified stage ---------- */
    async function createStage(canvas, state, isAlive) {
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'default' });
      if (!renderer.getContext()) throw new Error('no webgl');
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.autoClear = false;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      const mobile = matchMedia('(pointer: coarse)').matches;
      let dpr = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      renderer.setPixelRatio(dpr);

      // Pool backdrop + 256x256 tileable caustic target
      const hex = (h) => new THREE.Color().setHex(parseInt(h.slice(1), 16), THREE.LinearSRGBColorSpace);
      const cssVars = getComputedStyle(document.documentElement);
      const getVar = (n, d) => (cssVars.getPropertyValue(n).trim() || d);

      const causticRT = new THREE.WebGLRenderTarget(256, 256, {
        wrapS: THREE.RepeatWrapping,
        wrapT: THREE.RepeatWrapping,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });
      const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const quadGeo = new THREE.PlaneGeometry(2, 2);
      const causticUniforms = { uTime: { value: 0 } };
      const causticScene = new THREE.Scene();
      causticScene.add(new THREE.Mesh(quadGeo, new THREE.ShaderMaterial({
        uniforms: causticUniforms,
        vertexShader: quadVert,
        fragmentShader: causticFrag,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      })));

      const poolUniforms = {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uRip: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -9, 0)) },
        uDeep: { value: hex('#134AB3') },
        uPool: { value: hex(getVar('--pool', '#1B5FD0')) },
        uTile: { value: hex('#0E3A8F') },
        uLight: { value: hex('#CFF4FF') },
        uCaustic: { value: causticRT.texture },
      };
      const poolScene = new THREE.Scene();
      poolScene.add(new THREE.Mesh(quadGeo, new THREE.ShaderMaterial({
        uniforms: poolUniforms,
        vertexShader: quadVert,
        fragmentShader: poolFrag,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      })));

      const scene = new THREE.Scene();
      const envTarget = (() => {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envScene = new RoomEnvironment();
        const target = pmrem.fromScene(envScene, 0.04);
        envScene.dispose();
        pmrem.dispose();
        return target;
      })();
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 0.55;

      const disposeAll = () => {
        const geometries = new Set();
        const materials = new Set();
        const textures = new Set();
        const collect = (s) => s.traverse((o) => {
          if (o.geometry) geometries.add(o.geometry);
          if (!o.material) return;
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            materials.add(m);
            if (m.map) textures.add(m.map);
            if (m.uniforms?.uMap?.value) textures.add(m.uniforms.uMap.value);
          }
        });
        collect(scene);
        collect(poolScene);
        collect(causticScene);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        causticRT.dispose();
        envTarget.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };

      await yieldToMain();
      if (!isAlive()) { disposeAll(); return null; }

      // Lights: warm key casting tight soft shadows only on the centrepiece, cool rim, pool bounce
      const keyPos = [4.6, 6.2, 2.8];
      const key = new THREE.DirectionalLight('#FFF0D6', 3);
      key.position.set(...keyPos);
      key.castShadow = true;
      Object.assign(key.shadow.camera, { left: -2.8, right: 2.8, top: 2.8, bottom: -2.8, near: 2, far: 20 });
      key.shadow.mapSize.set(512, 512);
      key.shadow.bias = -0.0004; key.shadow.normalBias = 0.018; key.shadow.radius = 2.5;
      scene.add(key, key.target);
      const rim = new THREE.DirectionalLight('#E8F6FF', 2.2); rim.position.set(-5, 3.5, -4);
      const hemi = new THREE.HemisphereLight('#FFF6E8', '#1B4FB0', 0.7);
      const front = new THREE.DirectionalLight('#FFEBD6', 0.7); front.position.set(0, 1.5, 8);
      scene.add(rim, hemi, front);

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

      // Centre piece (cast/receive shadows only here — orbiting toys sit outside the shadow frustum)
      const spin = new THREE.Group();
      const body = new THREE.Group();
      body.position.y = -0.2;
      const ring = swimRing(1.22, 0.5, 8, C.coral, C.cream);
      const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.12, 12), vinyl({ color: C.cream }));
      valve.position.set(0, 0.5, 1.22);
      const d = duck(0.95); d.position.set(0, -0.05, 0); d.rotation.y = -0.5;
      const f = flag();
      f.group.position.set(-1.05, 0.2, -0.55);
      f.group.rotation.set(0, 0.9, 0.08);
      body.add(ring, valve, d, f.group);
      ring.castShadow = ring.receiveShadow = true;
      valve.castShadow = valve.receiveShadow = true;
      d.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      spin.add(body);
      scene.add(spin);

      const shadow = contactShadow(4.4, 3.2);
      shadow.position.y = -1.5;
      scene.add(shadow);

      // Orbiting side-framing elements
      const r = rng(77);
      const toys = [
        beachBall(), lemonSlice(), iceLolly(C.coral, C.sun), starfish(), sunglasses(), flipFlop(),
        swimRing(0.27, 0.11, 6, C.mint, C.cream, 36, 14), iceCube(), watermelon(), iceCube(), iceLolly(C.mint, C.pool), starfish(0.32),
      ];
      const box = new THREE.Box3(), sph = new THREE.Sphere();
      const orbit = toys.map((m, i, all) => {
        const g = new THREE.Group(); g.add(m); scene.add(g);
        box.setFromObject(m).getBoundingSphere(sph);
        const o = {
          g, a: (i / all.length) * Math.PI * 2 + r() * 0.3,
          rad: 2.9 + r() * 1.15, y: -1.35 + r() * 2.9,
          sp: (0.07 + r() * 0.08) * (r() < 0.5 ? -1 : 1), ph: r() * 6,
          rot: new THREE.Vector3((r() - 0.5) * 1.4, (r() - 0.5) * 1.4, (r() - 0.5) * 1.4),
          s: 0.56 + r() * 0.22, r0: sph.radius * 0.82,
          off: new THREE.Vector3(), vel: new THREE.Vector3(), pos: new THREE.Vector3(), cr: 0,
        };
        g.rotation.set(r() * 6, r() * 6, r() * 6);
        o.rot0 = o.rot.clone();
        return o;
      });

      const tmp = new THREE.Vector3();
      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const mouse = new THREE.Vector3(99, 99, 0);
      const click = new THREE.Vector3();
      const ndc = new THREE.Vector2();
      const push = (o, nx, ny, nz, depth, strength) => {
        o.off.x += nx * depth; o.off.y += ny * depth; o.off.z += nz * depth;
        o.vel.x += nx * depth * strength; o.vel.y += ny * depth * strength; o.vel.z += nz * depth * strength;
        o.rot.x += (Math.random() - 0.5) * depth * 8; o.rot.z += (Math.random() - 0.5) * depth * 8;
      };

      const sm = { x: 0, y: 0 };
      let boing = 0, lastSplash = 0, slot = 0;
      let W = 1, H = 1, asp = 1;

      function resize() {
        const p = canvas.parentElement;
        if (!p) return;
        const nw = p.clientWidth, nh = p.clientHeight;
        if (nw < 1 || nh < 1) return;
        W = nw; H = nh; asp = W / H;
        camera.aspect = asp;
        camera.updateProjectionMatrix();
        renderer.setSize(W, H, false);
        poolUniforms.uRes.value.set(W, H);
      }
      resize();

      let slow = 0;
      function render(dt, t) {
        const s = state.hero;
        const portrait = asp < 0.85;
        sm.x += (s.mx - sm.x) * Math.min(1, dt * 3);
        sm.y += (s.my - sm.y) * Math.min(1, dt * 3);
        const enter = easeOutBack(clamp(s.enter), 1.4);
        const exit = s.p;

        camera.position.set(sm.x * 0.6, 0.5 - sm.y * 0.3, portrait ? 14 : 10);
        camera.lookAt(0, portrait ? 0.95 : 0.25, 0);

        if (state.splash && state.splash.id !== lastSplash) {
          lastSplash = state.splash.id;
          ndc.set(state.splash.x, -state.splash.y);
          ray.setFromCamera(ndc, camera);
          if (ray.ray.intersectPlane(plane, click)) {
            for (const o of orbit) {
              tmp.subVectors(o.pos, click); const dd = Math.max(0.4, tmp.length()); tmp.normalize();
              const k = 2.6 / dd;
              o.vel.addScaledVector(tmp, k * 3.2); o.vel.y += k * 1.2;
              o.rot.x += (Math.random() - 0.5) * 8 * k; o.rot.z += (Math.random() - 0.5) * 8 * k;
            }
            boing = 1;
          }
        }
        boing *= Math.exp(-dt * 2.2);
        const wob = Math.sin(t * 18) * boing * 0.08;

        const base = portrait ? Math.min(0.43, asp * 0.95) : 0.29;
        if (spin.visible) {
          spin.scale.set(
            Math.max(0.001, base * enter * (1 + exit * 0.5) * (1 + wob)),
            Math.max(0.001, base * enter * (1 + exit * 0.5) * (1 - wob)),
            Math.max(0.001, base * enter * (1 + exit * 0.5) * (1 + wob)));
          spin.rotation.y = t * 0.42 + sm.x * 0.7 + (1 - enter) * 4 + exit * 2.4;
          spin.rotation.x = 0.5 + sm.y * 0.15 - exit * 0.4;
          spin.rotation.z = Math.sin(t * 0.7) * 0.05;
          const drop = portrait ? -0.28 : -1.56;
          spin.position.y = drop + Math.sin(t * 1.25) * 0.075 - exit * 0.65;
          shadow.position.y = drop - base * 0.9;
          f.wave(t);
          key.target.position.set(0, spin.position.y + 0.4, 0);
          key.position.set(keyPos[0], spin.position.y + 0.4 + keyPos[1], keyPos[2]);
          shadow.material.opacity = clamp(enter) * (1 - exit) * (0.8 - Math.sin(t * 1.25) * 0.15);
          shadow.scale.setScalar(base * (1 + Math.sin(t * 1.25) * 0.05));
        }

        ndc.set(s.mx, -s.my);
        ray.setFromCamera(ndc, camera);
        if (!ray.ray.intersectPlane(plane, mouse)) mouse.set(99, 99, 0);

        const k = clamp(enter * 1.2 - 0.1);
        const scl = portrait ? 0.72 : 1;
        const damp = Math.exp(-dt * 3.2);
        const home = Math.exp(-dt * 0.9);
        for (const o of orbit) {
          const a = o.a + t * o.sp;
          const rad = o.rad * (portrait ? asp * 1.05 : 1.15) * (0.4 + 0.6 * k) * (1 + exit * 1.6);
          o.vel.multiplyScalar(damp);
          o.off.addScaledVector(o.vel, dt).multiplyScalar(home);
          const ox = Math.cos(a) * rad * (portrait ? 0.95 : 1.28);
          let oy = (o.y + Math.sin(t * 0.9 + o.ph) * 0.18) * (portrait ? 1.55 : 1) + (portrait ? 1 : 0) + exit * 2;
          if (Math.abs(ox) < 2.25 && Math.abs(oy) < 0.95) {
            oy = oy >= 0 ? 1.05 : -1.05;
          }
          o.pos.set(ox, oy, Math.sin(a) * rad * 0.45 - 0.9).add(o.off);
          o.cr = o.r0 * o.s * k * scl;
        }
        if (k > 0.2 && exit < 0.6) {
          for (let pass = 0; pass < 2; pass++) {
            for (let i = 0; i < orbit.length; i++) {
              const A = orbit[i];
              for (let j = i + 1; j < orbit.length; j++) {
                const B = orbit[j];
                tmp.subVectors(A.pos, B.pos);
                const dd = tmp.length(), min = A.cr + B.cr;
                if (dd < min && dd > 1e-4) {
                  tmp.divideScalar(dd);
                  const depth = (min - dd) * 0.5;
                  push(A, tmp.x, tmp.y, tmp.z, depth, 7); push(B, -tmp.x, -tmp.y, -tmp.z, depth, 7);
                  A.pos.addScaledVector(tmp, depth); B.pos.addScaledVector(tmp, -depth);
                }
              }
              if (pass === 0) {
                tmp.subVectors(A.pos, mouse); tmp.z = 0;
                const dd = tmp.length(), min = A.cr + 0.55;
                if (dd < min && dd > 1e-4) { tmp.divideScalar(dd); push(A, tmp.x, tmp.y, 0, (min - dd) * 0.6, 14); }
              }
            }
          }
        }
        for (const o of orbit) {
          o.g.position.copy(o.pos);
          o.g.rotation.x += o.rot.x * dt; o.g.rotation.y += o.rot.y * dt; o.g.rotation.z += o.rot.z * dt;
          o.rot.lerp(o.rot0, 1 - Math.exp(-dt * 0.6));
          o.g.scale.setScalar(Math.max(0.001, o.s * k * scl));
        }

        // Pass 1: update 256x256 tileable caustic map
        causticUniforms.uTime.value = t;
        renderer.setRenderTarget(causticRT);
        renderer.render(causticScene, quadCam);

        // Pass 2: crisp pool floor + drifting caustics + click ripples (opaque)
        poolUniforms.uTime.value = t;
        poolUniforms.uProgress.value = exit;
        renderer.setRenderTarget(null);
        renderer.clear(true, true, false);
        renderer.render(poolScene, quadCam);

        // Pass 3: 3D toys floating on top
        renderer.render(scene, camera);

        if (dt > 0.034) slow++; else slow = Math.max(0, slow - 1);
        if (slow > 30 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); renderer.setPixelRatio(dpr); resize(); slow = 0; }
      }

      return {
        resize,
        render,
        ripple(x, y) {
          poolUniforms.uRip.value[slot].set(x, y, poolUniforms.uTime.value, 1);
          slot = (slot + 1) % 4;
        },
        refreshFont() { f.refreshFont(); },
        dispose: disposeAll,
      };
    }

    return { createStage };
  }

  async function start() {
    const root = rootEl;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (selector) => root.querySelector(selector);
    const revealEl = document.querySelector('.chapter-reveal');
    const hasNonHomeHash = Boolean(window.location.hash && window.location.hash !== '#home');
    const revealPending =
      !reduced &&
      Boolean(revealEl) &&
      getComputedStyle(revealEl).visibility !== 'hidden' &&
      document.documentElement.dataset.curtainPeeled !== '1' &&
      window.scrollY < 96 &&
      !hasNonHomeHash;
    const state = { hero: { p: 0, mx: 0, my: 0, enter: revealPending ? 0 : 1 }, splash: null };
    let enterStart = 0;
    let entered = !revealPending;
    if (revealPending) {
      root.classList.add('is-pre');
      const startEnter = () => {
        if (!alive || entered) return;
        entered = true;
        root.classList.remove('is-pre');
        root.classList.add('is-entering');
        enterStart = performance.now() / 1000;
        const doneTimer = window.setTimeout(() => {
          if (alive) root.classList.remove('is-entering');
        }, 2150);
        cleanups.push(() => window.clearTimeout(doneTimer));
      };
      listen(window, 'chapter-curtain-peel', startEnter, { once: true });
      const safetyTimer = window.setTimeout(startEnter, 3600);
      cleanups.push(() => window.clearTimeout(safetyTimer));
    }

    /* ---------- title fit: the word fills the width, never taller than ~56 % of the hero ---------- */
    const word = $('#word'), title = $('#title'), hero = $('.hero'), view = $('#view');
    function fitTitle() {
      word.style.fontSize = '100px';
      const w = word.offsetWidth, h = word.offsetHeight + 20;
      const W = hero.clientWidth, H = hero.clientHeight;
      const portrait = W / H < 0.85;
      const rope = $('#rope'), foot = $('#foot');
      const top = rope.offsetTop + rope.offsetHeight + (portrait ? 28 : 18);
      const bottom = portrait ? H * 0.60 : Math.min(H * 0.70, foot.offsetTop - 14);
      const landscapePhone = W > H && innerHeight <= 540;
      const maxSize = landscapePhone ? innerHeight * .31 : H * .36;
      const k = Math.min((W * (portrait ? 0.9 : 0.86)) / w, Math.max(80, bottom - top) / h, maxSize / 100);
      word.style.fontSize = `${(100 * k).toFixed(1)}px`;
      title.style.top = `${((top + bottom) / 2 + 10 * k).toFixed(1)}px`;
    }

    /* ---------- single WebGL2 canvas (created fresh per mount so StrictMode/HMR never inherit a lost context) ---------- */
    let stage = null;
    let fontLoaded = false;
    async function initGL() {
      const { createStage } = await loadGraphics();
      if (!alive) return;
      await yieldToMain();
      if (!alive) return;

      const glCanvas = document.createElement('canvas');
      glCanvas.id = 'gl';
      view.prepend(glCanvas);
      let stageCleaned = false;
      const cleanupCanvas = () => {
        if (!stageCleaned) {
          stageCleaned = true;
          stage?.dispose();
          stage = null;
          glCanvas.remove();
        }
      };
      cleanups.push(cleanupCanvas);

      listen(glCanvas, 'webglcontextlost', (e) => {
        e.preventDefault();
        root.classList.remove('has-gl');
      });
      listen(glCanvas, 'webglcontextrestored', () => {
        stage?.resize();
        root.classList.add('has-gl');
      });

      try {
        const created = await createStage(glCanvas, state, () => alive);
        if (!created) { cleanupCanvas(); return; }
        if (!alive) { created.dispose(); cleanupCanvas(); return; }
        stage = created;
        if (fontLoaded) stage.refreshFont();
        stage.render(0, 0);
        root.classList.add('has-gl');
      } catch (e) {
        console.warn('[plouf] WebGL unavailable', e);
        cleanupCanvas();
        root.classList.add('no-gl');
        state.hero.enter = 1;
      }
    }

    function initPointer() {
      listen(hero, 'pointermove', (e) => {
        state.hero.mx = (e.clientX / innerWidth) * 2 - 1;
        state.hero.my = (e.clientY / innerHeight) * 2 - 1;
      }, { passive: true });

      let sid = 0;
      listen(hero, 'pointerdown', (e) => {
        if (e.target.closest('a, button')) return;
        const vr = view.getBoundingClientRect();
        const x = e.clientX - vr.left;
        const y = e.clientY - vr.top;
        state.hero.mx = (x / vr.width) * 2 - 1;
        state.hero.my = (y / vr.height) * 2 - 1;
        state.splash = { id: ++sid, x: state.hero.mx, y: state.hero.my };
        if (stage) {
          stage.ripple(x, y);
        } else {
          const ring = document.createElement('span');
          ring.className = 'pool-ripple';
          ring.style.left = x + 'px';
          ring.style.top = y + 'px';
          view.appendChild(ring);
          ring.addEventListener('animationend', () => ring.remove(), { once: true });
        }
      });
    }

    /* ---------- render loop (stops when off-screen, hidden, or scrolled past hero) ---------- */
    function initLoop() {
      let last = performance.now() / 1000, t = 0;
      let frame = 0;
      let running = false;
      let height = hero.offsetHeight;
      let previousY = -1;
      const onFrame = () => {
        if (!alive || !running || document.hidden) { running = false; return; }
        frame = requestAnimationFrame(onFrame);
        if (previousY !== window.scrollY) {
          previousY = window.scrollY;
          state.hero.p = Math.min(1, Math.max(0, previousY / height));
          hero.style.setProperty('--progress', state.hero.p.toFixed(4));
        }
        const now = performance.now() / 1000;
        const dt = Math.min(0.05, now - last); last = now;
        t += dt;
        if (enterStart > 0) {
          const u = Math.min(1, Math.max(0, (now - enterStart - 0.3) / 1.8));
          state.hero.enter = 1 - (1 - u) * (1 - u);
          if (u >= 1) {
            state.hero.enter = 1;
            enterStart = 0;
          }
        }
        if (state.hero.p >= 0.999) return;
        stage?.render(dt, t);
      };
      const setRunning = (enabled) => {
        if (enabled && !document.hidden && !running) {
          running = true;
          last = performance.now() / 1000;
          frame = requestAnimationFrame(onFrame);
        } else if (!enabled && running) {
          running = false;
          cancelAnimationFrame(frame);
        }
      };
      cleanups.push(() => { running = false; cancelAnimationFrame(frame); });
      const resize = new ResizeObserver(() => {
        fitTitle();
        height = Math.max(1, hero.offsetHeight);
        previousY = -1;
        stage?.resize();
      });
      resize.observe(hero);
      cleanups.push(() => resize.disconnect());
      return setRunning;
    }

    let loading = false;
    let inView = false;
    fitTitle();
    document.fonts?.load('100px "Titan One"').then(() => {
      fontLoaded = true;
      if (!alive) return;
      fitTitle();
      stage?.refreshFont();
    }).catch(() => {});
    if (!reduced) initPointer();
    const setRendering = initLoop();

    listen(document, 'visibilitychange', () => {
      setRendering(inView && !reduced && !document.hidden);
    });

    const observer = new IntersectionObserver(([entry]) => {
      if (!alive) return;
      inView = entry.isIntersecting;
      root.classList.toggle('is-offscreen', !inView);
      setRendering(inView && !reduced && !document.hidden);
      if (!inView || reduced || loading || !window.WebGL2RenderingContext) return;
      loading = true;
      initGL().catch(() => root.classList.add('no-gl'));
    });
    observer.observe(hero);
    cleanups.push(() => observer.disconnect());
  }

  start().catch((error) => {
    console.warn('Hero animation unavailable', error);
  });

  return () => {
    alive = false
    events.abort()
    cleanups.forEach((f) => f())
    rootEl.classList.remove('has-gl', 'no-gl', 'is-offscreen', 'is-pre', 'is-entering')
  }
}
