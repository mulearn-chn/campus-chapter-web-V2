"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { chapter, navLinks } from "@/lib/data";
import { MulearnLogo } from "./Logo";

type Theme = "light" | "dark";
type NavProps = {
  active: string;
  handleNavClick: (href: string) => void;
  linkHref: (href: string) => string;
  theme: Theme;
  toggleTheme: () => void;
};

function DesktopNavbar({ active, handleNavClick, linkHref, theme, toggleTheme }: NavProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const moveIndicator = (el: HTMLElement | null) => {
    const container = navRef.current;
    if (!el || !container) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const itemRect = el.getBoundingClientRect();
    setIndicator({ left: itemRect.left - containerRect.left, width: itemRect.width, opacity: 1 });
  };

  return (
    <header className="desktop-navbar fixed inset-x-0 top-0 z-50 hidden px-6 pt-[env(safe-area-inset-top)] xl:block">
      <div className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "mt-3 w-fit max-w-[calc(100vw-2rem)]" : "mt-5 max-w-[1400px]"}`}>
        <div className={`relative flex items-center justify-between transition-[border-radius,box-shadow,padding,gap] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "gap-2.5 rounded-full border-0 bg-[var(--nav-bg)] px-5 py-2 shadow-[var(--shadow)] backdrop-blur-xl" : "gap-3 rounded-2xl bg-transparent px-2 py-2"}`}>
          <a href={linkHref("#home")} onClick={() => handleNavClick("#home")} aria-label="µLearn CHN home" className={`group relative z-10 flex shrink-0 items-center transition-all duration-500 ${scrolled ? "gap-0" : "gap-2.5"}`}>
            <span className="flex h-10 items-center justify-center">
              <MulearnLogo animated delay={0.95} className={`w-auto transition-all duration-500 group-hover:brightness-110 ${scrolled ? "h-6" : "h-8"}`} variant="color" />
            </span>
            <span className={`hidden items-center gap-3 overflow-hidden transition-all duration-500 sm:flex ${scrolled ? "max-w-0 -translate-x-2 opacity-0" : "max-w-[180px] opacity-100"}`}>
              <span className="h-7 w-px bg-[var(--line)]" aria-hidden="true" />
              <span className="flex flex-col whitespace-nowrap leading-none">
                <span className="font-display text-[13px] font-semibold tracking-[0.26em] text-[var(--ink)]">{chapter.code}</span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">Campus Chapter</span>
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center justify-center">
            <div ref={navRef} onMouseLeave={() => setIndicator((prev) => ({ ...prev, opacity: 0 }))} className={`relative flex items-center gap-1 rounded-full border transition-[border-color,background-color,padding] duration-500 ${scrolled ? "border-transparent bg-transparent px-1 py-1" : "border-[var(--line)] bg-[var(--nav-bg)] px-2 py-1.5 backdrop-blur-xl"}`}>
              <span aria-hidden="true" className="pointer-events-none absolute bottom-1 top-1 rounded-full border border-[rgba(46,133,254,0.18)] bg-[var(--brand-soft)] transition-all duration-300" style={{ left: indicator.left, width: indicator.width, opacity: indicator.opacity }} />
              {navLinks.map((link) => (
                <a key={link.href} href={linkHref(link.href)} onClick={() => handleNavClick(link.href)} onMouseEnter={(event) => moveIndicator(event.currentTarget)} onFocus={(event) => moveIndicator(event.currentTarget)} className={`relative z-10 whitespace-nowrap rounded-full px-2.5 font-medium transition-all duration-300 xl:px-3.5 ${scrolled ? "py-1.5 text-[12.5px] xl:text-[13px]" : "py-2 text-[12.5px] xl:text-[13px]"} ${active === link.href ? "text-[var(--brand)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"}`}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={toggleTheme} className={`inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink-muted)] transition-all duration-300 hover:border-[rgba(46,133,254,0.3)] hover:bg-[var(--brand-soft)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${scrolled ? "h-9 w-9" : "h-10 w-10"}`} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a href={chapter.joinUrl} target="_blank" rel="noopener noreferrer" aria-label="Join µLearn" title="Join µLearn" className={`group inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--brand)] font-semibold text-white transition-all duration-500 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_24px_rgba(46,133,254,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 ${scrolled ? "h-9 w-9" : "gap-2 px-5 py-2.5 text-[13px]"}`}>
              <span className={scrolled ? "hidden" : "whitespace-nowrap"}>Join µLearn</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileNavbar({ active, handleNavClick, linkHref, theme, toggleTheme }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 1280) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`mobile-navbar fixed inset-x-0 top-0 z-50 border-b px-4 pt-[env(safe-area-inset-top)] transition-colors duration-150 sm:px-6 xl:hidden ${scrolled ? "border-[var(--line)] bg-[var(--bg)] shadow-sm" : "border-transparent bg-[var(--bg)]"}`}>
        <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between">
          <a href={linkHref("#home")} onClick={() => handleNavClick("#home")} aria-label="µLearn CHN home" className="flex h-10 items-center">
            <MulearnLogo animated delay={0.95} className="h-7 w-auto" variant="color" />
          </a>
          <div className="flex items-center gap-2">
            <button type="button" onClick={toggleTheme} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink-muted)] transition-colors hover:text-[var(--brand)]" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-colors hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-40 xl:hidden">
            <button aria-label="Close navigation menu" className="absolute inset-0 h-full w-full bg-[var(--bg)]" onClick={() => setOpen(false)} />
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] sm:px-8">
              <div>
                <p className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--ink-muted)]"><span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />Navigation</p>
                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {navLinks.map((link, index) => (
                    <motion.a key={link.href} href={linkHref(link.href)} onClick={() => { handleNavClick(link.href); setOpen(false); }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.3, delay: 0.03 + index * 0.035, ease: [0.22, 1, 0.36, 1] }} className="group flex items-center justify-between border-b border-[var(--line)] py-4 sm:py-3.5">
                      <span className="flex items-baseline gap-4"><span className="font-display text-[11px] tracking-[0.18em] text-[var(--ink-muted)]">0{index + 1}</span><span className={`font-display text-[25px] tracking-[-0.02em] transition-colors duration-300 sm:text-[32px] ${active === link.href ? "text-[var(--brand)]" : "text-[var(--ink)] group-hover:text-[var(--brand)]"}`}>{link.label}</span></span>
                      <ArrowUpRight className={`h-5 w-5 transition-all duration-300 ${active === link.href ? "text-[var(--brand)]" : "text-[var(--ink-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--brand)]"}`} />
                    </motion.a>
                  ))}
                </nav>
              </div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, delay: 0.25 }} className="mt-10 space-y-6">
                <a href={chapter.joinUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex w-full items-center justify-between rounded-full bg-[var(--brand)] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_10px_30px_rgba(46,133,254,0.2)]"><span>Join µLearn</span><ArrowUpRight className="h-5 w-5" /></a>
                <div className="flex items-center justify-between text-[12px] tracking-[0.06em] text-[var(--ink-muted)]"><span>{chapter.fullName}</span><span className="text-[var(--brand)]">{chapter.code}</span></div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const linkHref = (href: string) => (isHome ? href : `/${href}`);
  const [active, setActive] = useState("#home");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial: Theme = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    if (!isHome) { setActive(""); return; }
    const ids = navLinks.map((link) => link.href.replace("#", ""));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(`#${entry.target.id}`); });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  const handleNavClick = (href: string) => setActive(href);
  const sharedProps: NavProps = { active, handleNavClick, linkHref, theme, toggleTheme };

  return (
    <>
      <DesktopNavbar {...sharedProps} />
      <MobileNavbar {...sharedProps} />
    </>
  );
}
