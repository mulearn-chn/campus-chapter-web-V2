"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { chapter, navLinks } from "@/lib/data";
import { MulearnLogo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  // Vercel ISR prerenders "/" with RSC path segment ["", "index"], so usePathname() can return "/index".
  const home = pathname === "/" || pathname === "/index";
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("#home");
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const active = home ? current : pathname.startsWith("/team/") ? "#team" : "#upcoming";
  const href = (hash: string) => home ? hash : "/" + hash;

  useEffect(() => {
    if (!home) return;
    // Read the ordered section positions together so crossing multiple sections
    // in a single frame (hash links, fast swipes, back/forward) stays deterministic.
    const sections = navLinks.map(link => ({
      href: link.href,
      element: document.getElementById(link.href.slice(1)),
    }));
    // A streamed page may mount after the browser has tried to follow the fragment.
    const target = document.getElementById(window.location.hash.slice(1));
    const initialScroll = requestAnimationFrame(() => {
      if (target && window.scrollY === 0 && target.getBoundingClientRect().top > 100) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    });
    let frame = 0;
    const update = () => {
      frame = 0;
      setAtTop(window.scrollY < 96);
      const marker = Math.max(100, Math.min(200, window.innerHeight * 0.23));
      let next = "#home";
      for (const { href, element } of sections) {
        if (element && element.getBoundingClientRect().top <= marker) next = href;
      }
      setCurrent(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    update();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(initialScroll);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const dialog = menu.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    window.addEventListener("hashchange", close);
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      desktop.removeEventListener("change", close);
      window.removeEventListener("hashchange", close);
      menuButton.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const brand = (
    <a href={href("#home")} onClick={() => setOpen(false)} aria-label="µLearn CHN home"
      className="flex h-11 shrink-0 items-center gap-2 pl-1 sm:pl-2">
      <MulearnLogo className="h-[21px] w-auto sm:h-6" variant="auto" />
      <span className="border-l-2 border-[var(--line)] pl-2 font-word text-[11px] tracking-wide text-[var(--navy)]">CHN</span>
    </a>
  );

  return (
    <header data-at-top={home && atTop && !open} className="site-nav pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex max-w-[1140px] items-center justify-between gap-1 rounded-full border-2 border-[var(--navy)] bg-[var(--bg-elev)] py-1.5 pl-2.5 pr-1.5 shadow-[3px_4px_0_var(--navy)] sm:gap-3 sm:pl-4 sm:pr-2">
        {brand}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map(link => (
            <a key={link.href} href={href(link.href)}
              aria-current={active === link.href ? "location" : undefined}
              className="flex min-h-10 items-center rounded-full px-3 text-[13px] font-bold transition-colors hover:bg-[var(--bg-soft)] aria-[current=location]:bg-[var(--sun)] xl:px-4">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a href={chapter.joinUrl} target="_blank" rel="noopener noreferrer" aria-label="Join µLearn"
            className="group inline-flex h-11 items-center gap-1 rounded-full border-2 border-[var(--navy)] bg-[var(--sun)] px-3 text-[13px] font-bold text-[var(--navy)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white sm:px-4">
            Join <span className="hidden min-[420px]:inline">µLearn</span><ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button ref={menuButton} type="button" aria-label="Open menu" aria-controls="mobile-nav" aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full bg-[var(--navy)] text-[var(--cream)] lg:hidden">
            <Menu size={21} />
          </button>
        </div>
      </div>
      <dialog id="mobile-nav" ref={menu} aria-label="Chapter navigation"
        onCancel={event => { event.preventDefault(); setOpen(false); }}
        onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}
        className="pointer-events-auto fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-transparent text-[var(--navy)] backdrop:bg-[var(--navy)]/60">
        <div className="menu-sheet mx-auto max-w-xl rounded-3xl border-2 border-[var(--navy)] bg-[var(--bg-elev)] px-4 pb-5 pt-3 shadow-[4px_5px_0_var(--navy)] sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            {brand}
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-[var(--navy)] text-white"><X size={21} /></button>
          </div>
          <div className="lido-rope mb-3" aria-hidden="true" />
          <nav aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <a key={link.href} href={href(link.href)} onClick={() => setOpen(false)}
                aria-current={active === link.href ? "location" : undefined}
                className="flex min-h-[clamp(44px,6.6dvh,60px)] items-center gap-4 rounded-xl px-3 transition-colors hover:bg-[var(--bg-soft)] aria-[current=location]:bg-[var(--sun)]">
                <span className="font-mono text-xs">0{index + 1}</span>
                <span className="flex-1 font-display text-2xl font-black uppercase">{link.label}</span>
                <ArrowUpRight size={19} />
              </a>
            ))}
          </nav>
          <a href={chapter.joinUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
            className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--pool)] font-bold text-white">
            Join µLearn <ArrowUpRight size={18} />
          </a>
        </div>
      </dialog>
    </header>
  );
}
