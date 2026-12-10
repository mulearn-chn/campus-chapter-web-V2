"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { chapter, navLinks } from "@/lib/data";
import { MulearnLogo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const linkHref = (href: string) => (isHome ? href : `/${href}`);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const ids = navLinks.map((l) => l.href.replace("#", ""));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  const moveIndicator = (el: HTMLElement | null) => {
    const container = navRef.current;
    if (!el || !container) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const c = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setIndicator({ left: r.left - c.left, width: r.width, opacity: 1 });
  };

  const handleNavClick = (href: string) => {
    setActive(href);
    setOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6">
        <div
          className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "mt-3 w-full lg:w-fit max-w-[calc(100vw-2rem)]"
              : "mt-5 max-w-[1400px]"
          }`}
        >
          <div
            className={`relative flex items-center justify-between transition-[background-color,border-radius,box-shadow,padding,gap] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? "gap-2 sm:gap-2.5 rounded-full bg-[var(--nav-bg)] backdrop-blur-xl shadow-[var(--shadow)] px-4 sm:px-5 py-2"
                : "gap-3 rounded-2xl bg-transparent px-2 py-2"
            }`}
          >
            {/* Brand */}
            <a
              href={linkHref("#home")}
              className={`group relative z-10 flex items-center shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled ? "gap-0" : "gap-2.5"
              }`}
              onClick={() => handleNavClick("#home")}
              aria-label="µLearn CHN home"
            >
              <span className="relative flex h-10 items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <MulearnLogo
                  animated
                  delay={0.95}
                  className={`w-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-110 ${
                    scrolled ? "h-6" : "h-7 sm:h-8"
                  }`}
                  variant="color"
                />
              </span>

              <span
                className={`hidden sm:flex items-center gap-3 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled ? "max-w-0 opacity-0 -translate-x-2" : "max-w-[180px] opacity-100 translate-x-0"
                }`}
              >
                <span className="h-7 w-px bg-[var(--line)]" aria-hidden="true" />
                <span className="flex flex-col leading-none whitespace-nowrap">
                  <span className="font-display text-[13px] font-semibold tracking-[0.26em] text-[var(--ink)]">
                    {chapter.code}
                  </span>
                  <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[var(--ink-muted)]">
                    Campus Chapter
                  </span>
                </span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center justify-center" aria-label="Primary navigation">
              <div
                ref={navRef}
                className={`relative flex items-center gap-1 rounded-full border transition-[border-color,background-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled
                    ? "border-transparent bg-transparent px-1 py-1"
                    : "border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-xl px-2 py-1.5"
                }`}
                onMouseLeave={() => setIndicator((prev) => ({ ...prev, opacity: 0 }))}
              >
                <span
                  className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-[var(--brand-soft)] border border-[rgba(46,133,254,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ left: indicator.left, width: indicator.width, opacity: indicator.opacity }}
                  aria-hidden="true"
                />
                {navLinks.map((link) => {
                  const isActive = active === link.href;
                  return (
                    <a
                      key={link.href}
                      href={linkHref(link.href)}
                      onClick={() => handleNavClick(link.href)}
                      onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                      onFocus={(e) => moveIndicator(e.currentTarget)}
                      className={`relative z-10 whitespace-nowrap rounded-full font-medium transition-all duration-300 ${
                        isActive ? "text-[var(--brand)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      } ${scrolled ? "px-2.5 xl:px-3 py-1.5 text-[12.5px] xl:text-[13px]" : "px-2.5 xl:px-3.5 py-2 text-[12.5px] xl:text-[13px]"}`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </nav>

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className={`inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink-muted)] transition-all duration-300 hover:text-[var(--brand)] hover:border-[rgba(46,133,254,0.3)] hover:bg-[var(--brand-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                  scrolled ? "h-9 w-9" : "h-10 w-10"
                }`}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                title={theme === "dark" ? "Light mode" : "Dark mode"}
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <a
                href={chapter.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center justify-center shrink-0 rounded-full bg-[var(--brand)] text-white font-semibold transition-all duration-500 hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(46,133,254,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 ${
                  scrolled ? "h-9 w-9 px-0" : "px-5 py-2.5 text-[13px] gap-2"
                }`}
                aria-label="Join µLearn"
                title="Join µLearn"
              >
                <span className={`whitespace-nowrap ${scrolled ? "hidden" : "inline"}`}>
                  Join µLearn
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Mobile actions */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink-muted)] transition-all duration-300 hover:text-[var(--brand)]"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button
                type="button"
                className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] transition-all duration-300 hover:border-[rgba(46,133,254,0.35)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-[var(--bg)]/95 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain px-6 pb-10 pt-28 sm:px-8">
              <div>
                <p className="mb-8 flex items-center gap-3 text-[11px] font-medium tracking-[0.28em] uppercase text-[var(--ink-muted)]">
                  <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
                  Navigation
                </p>
                <nav className="flex flex-col">
                  {navLinks.map((link, i) => {
                    const isActive = active === link.href;
                    return (
                      <motion.a
                        key={link.href}
                        href={linkHref(link.href)}
                        onClick={() => handleNavClick(link.href)}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.35, delay: 0.03 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        className="group flex items-center justify-between border-b border-[var(--line)] py-3.5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-display text-[11px] tracking-[0.18em] text-[var(--ink-muted)]">0{i + 1}</span>
                          <span className={`font-display text-[25px] sm:text-[32px] tracking-[-0.02em] transition-colors duration-300 ${isActive ? "text-[var(--brand)]" : "text-[var(--ink)] group-hover:text-[var(--brand)]"}`}>
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight className={`h-5 w-5 transition-all duration-300 ${isActive ? "text-[var(--brand)]" : "text-[var(--ink-muted)] group-hover:text-[var(--brand)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"}`} />
                      </motion.a>
                    );
                  })}
                </nav>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.28 }}
                className="mt-10 space-y-6"
              >
                <a
                  href={chapter.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-between rounded-full bg-[var(--brand)] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_10px_30px_rgba(46,133,254,0.2)]"
                >
                  <span>Join µLearn</span>
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <div className="flex items-center justify-between text-[12px] tracking-[0.06em] text-[var(--ink-muted)]">
                  <span>{chapter.fullName}</span>
                  <span className="text-[var(--brand)]">{chapter.code}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
