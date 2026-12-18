"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Gamepad2, LayoutGrid, Menu, Sparkles, X } from "lucide-react";
import { chapter, navLinks } from "@/lib/data";
import { MulearnLogo } from "./Logo";
import { useMode, type SiteMode } from "./ModeProvider";

type NavProps = {
  active: string;
  handleNavClick: (href: string) => void;
  linkHref: (href: string) => string;
  mode: SiteMode;
  toggleMode: () => void;
  visible: boolean;
};

function ModeSwitchButton({
  mode,
  toggleMode,
  compact = false,
}: {
  mode: SiteMode;
  toggleMode: () => void;
  compact?: boolean;
}) {
  const isPlay = mode === "play";

  if (isPlay) {
    return (
      <button
        type="button"
        onClick={toggleMode}
        aria-label="Switch back to minimal professional view"
        title="Back to Minimal View"
        className={`group inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--bg-elev)] font-bold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
          compact ? "h-9 w-9" : "gap-1.5 px-3.5 py-2 text-[12px]"
        }`}
      >
        <LayoutGrid className="h-4 w-4 text-[var(--coral)] transition-transform duration-300 group-hover:rotate-12" />
        {!compact && <span className="whitespace-nowrap">Minimal</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label="Enter playful interactive mode"
      title="Play Mode (Interactive Pool Vibe)"
      className={`group relative inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elev)] font-semibold text-[var(--ink)] shadow-[0_2px_10px_rgba(46,133,254,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2e85fe]/50 hover:bg-gradient-to-r hover:from-[#1B5FD0]/10 hover:via-[#FFC83D]/25 hover:to-[#FF5E4D]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
        compact ? "h-9 w-9" : "gap-1.5 px-3.5 py-2 text-[12.5px]"
      }`}
    >
      <Gamepad2 className="h-4 w-4 text-[var(--brand)] transition-transform duration-300 group-hover:-rotate-12 group-hover:text-[#FF5E4D]" />
      {!compact && <span className="whitespace-nowrap">Play</span>}
    </button>
  );
}

function DesktopNavbar({
  active,
  handleNavClick,
  linkHref,
  mode,
  toggleMode,
  visible,
}: NavProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [scrolled, setScrolled] = useState(false);
  const isPlay = mode === "play";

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
    setIndicator({
      left: itemRect.left - containerRect.left,
      width: itemRect.width,
      opacity: 1,
    });
  };

  return (
    <header
      className={`desktop-navbar fixed inset-x-0 top-0 z-50 hidden px-6 pt-[env(safe-area-inset-top)] transition-all duration-300 xl:block ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "mt-3 w-fit max-w-[calc(100vw-2rem)]" : "mt-5 max-w-[1400px]"
        }`}
      >
        <div
          className={`relative flex items-center justify-between transition-[border-radius,box-shadow,padding,gap,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? isPlay
                ? "gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--nav-bg)] px-4 py-1.5 shadow-[4px_4px_0_var(--ink)] backdrop-blur-xl"
                : "gap-2.5 rounded-full border border-[var(--line)] bg-[var(--nav-bg)] px-4 py-1.5 shadow-[var(--shadow)] backdrop-blur-xl"
              : "gap-3 rounded-2xl bg-transparent px-2 py-2"
          }`}
        >
          <a
            href={linkHref("#home")}
            onClick={() => handleNavClick("#home")}
            aria-label="µLearn CHN home"
            className={`group relative z-10 flex shrink-0 items-center transition-all duration-500 ${
              scrolled ? "gap-0" : "gap-2.5"
            }`}
          >
            <span className="flex h-10 items-center justify-center">
              <MulearnLogo
                animated
                delay={0.95}
                className={`w-auto transition-all duration-500 group-hover:brightness-110 ${
                  scrolled ? "h-6" : "h-8"
                }`}
                variant="auto"
              />
            </span>
            <span
              className={`hidden items-center gap-3 overflow-hidden transition-all duration-500 sm:flex ${
                scrolled
                  ? "max-w-0 -translate-x-2 opacity-0"
                  : "max-w-[180px] opacity-100"
              }`}
            >
              <span
                className={`h-7 ${isPlay ? "w-[2px]" : "w-px"} bg-[var(--line)]`}
                aria-hidden="true"
              />
              <span className="flex flex-col whitespace-nowrap leading-none">
                <span
                  className={
                    isPlay
                      ? "font-word text-[13px] tracking-[0.14em] text-[var(--ink)]"
                      : "font-display text-[13px] font-semibold tracking-[0.26em] text-[var(--ink)]"
                  }
                >
                  {chapter.code}
                </span>
                <span
                  className={`mt-1 uppercase text-[var(--ink-muted)] ${
                    isPlay
                      ? "font-mono text-[10px] tracking-[0.18em]"
                      : "text-[10px] tracking-[0.2em]"
                  }`}
                >
                  Campus Chapter
                </span>
              </span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center justify-center">
            <div
              ref={navRef}
              onMouseLeave={() =>
                setIndicator((prev) => ({ ...prev, opacity: 0 }))
              }
              className={`relative flex items-center gap-1 rounded-full transition-[border-color,background-color,padding] duration-500 ${
                scrolled
                  ? "border border-transparent bg-transparent px-1 py-0.5"
                  : isPlay
                    ? "border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-2 py-1 shadow-[4px_4px_0_var(--ink)]"
                    : "border border-[var(--line)] bg-[var(--bg-elev)] px-2 py-1 shadow-[0_6px_20px_rgba(18,19,26,0.05)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-1 top-1 rounded-full transition-all duration-300 ${
                  isPlay ? "bg-[var(--sun)]" : "bg-[var(--brand-soft)]"
                }`}
                style={{
                  left: indicator.left,
                  width: indicator.width,
                  opacity: indicator.opacity,
                }}
              />
              {navLinks.map((link) => {
                const isActive = active === link.href;
                return (
                  <a
                    key={link.href}
                    href={linkHref(link.href)}
                    onClick={() => handleNavClick(link.href)}
                    onMouseEnter={(event) => moveIndicator(event.currentTarget)}
                    onFocus={(event) => moveIndicator(event.currentTarget)}
                    className={`relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] transition-all duration-200 xl:px-3.5 xl:text-[13px] ${
                      isPlay
                        ? `font-semibold ${
                            isActive
                              ? "bg-[var(--sun)] text-[#0B2463]"
                              : "text-[var(--ink)] hover:text-[#0B2463]"
                          }`
                        : `font-medium ${
                            isActive
                              ? "bg-[var(--brand-soft)] text-[var(--brand)]"
                              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          }`
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ModeSwitchButton
              mode={mode}
              toggleMode={toggleMode}
              compact={scrolled}
            />
            <a
              href={chapter.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join µLearn"
              title="Join µLearn"
              className={`group inline-flex shrink-0 items-center justify-center rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 ${
                isPlay
                  ? `border-2 border-[var(--ink)] bg-[var(--sun)] font-bold text-[#0B2463] shadow-[2px_2px_0_var(--ink)] hover:bg-[var(--coral)] hover:text-white ${
                      scrolled ? "h-9 w-9" : "gap-2 px-5 py-2 text-[13px]"
                    }`
                  : `bg-[var(--brand)] text-white shadow-[0_8px_20px_rgba(46,133,254,0.22)] hover:brightness-110 ${
                      scrolled ? "h-9 w-9" : "gap-2 px-5 py-2.5 text-[13px]"
                    }`
              }`}
            >
              <span className={scrolled ? "hidden" : "whitespace-nowrap"}>
                Join µLearn
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileNavbar({
  active,
  handleNavClick,
  linkHref,
  mode,
  toggleMode,
  visible,
}: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isPlay = mode === "play";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`mobile-navbar fixed inset-x-0 top-0 z-50 px-4 pt-[env(safe-area-inset-top)] transition-all duration-200 sm:px-6 xl:hidden ${
          isPlay
            ? scrolled
              ? "border-b-2 border-[var(--ink)] bg-[var(--bg)] shadow-[0_4px_0_var(--ink)]"
              : "border-b-2 border-[var(--line)] bg-[var(--bg)]"
            : scrolled
              ? "border-b border-[var(--line)] bg-[var(--nav-bg)] shadow-[0_6px_22px_rgba(18,19,26,0.06)] backdrop-blur-xl"
              : "border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md"
        } ${
          visible || open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between gap-3">
          <a
            href={linkHref("#home")}
            onClick={() => handleNavClick("#home")}
            aria-label="µLearn CHN home"
            className="flex h-10 shrink-0 items-center gap-2"
          >
            <MulearnLogo animated delay={0.95} className="h-7 w-auto" variant="auto" />
            <span className="hidden text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--ink-muted)] sm:inline">
              {chapter.code}
            </span>
          </a>

          <div className="flex items-center gap-2">
            <ModeSwitchButton mode={mode} toggleMode={toggleMode} />
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                isPlay
                  ? "border-2 border-[var(--ink)] bg-[var(--sun)] text-[#0B2463] hover:bg-[var(--coral)] hover:text-white"
                  : "border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
              }`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 xl:hidden"
          >
            <button
              aria-label="Close navigation menu"
              className={`absolute inset-0 h-full w-full bg-[var(--bg)] ${
                isPlay ? "lido-tile-bg" : ""
              }`}
              onClick={() => setOpen(false)}
            />
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] sm:px-8">
              <div>
                <p
                  className={`mb-6 flex items-center gap-3 uppercase text-[var(--ink-muted)] ${
                    isPlay
                      ? "font-mono text-[11px] font-medium tracking-[0.26em]"
                      : "text-[11px] font-semibold tracking-[0.24em]"
                  }`}
                >
                  <span
                    className={`w-8 ${
                      isPlay
                        ? "h-[3px] bg-[var(--coral)]"
                        : "h-px bg-[var(--brand)]"
                    }`}
                    aria-hidden="true"
                  />
                  Navigation
                </p>
                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={linkHref(link.href)}
                      onClick={() => {
                        handleNavClick(link.href);
                        setOpen(false);
                      }}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.03 + index * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`group flex items-center justify-between py-3.5 ${
                        isPlay
                          ? "border-b-2 border-[var(--line)]"
                          : "border-b border-[var(--line)]"
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`text-[11px] tracking-[0.18em] ${
                            isPlay
                              ? "font-mono text-[var(--coral)]"
                              : "font-display text-[var(--ink-muted)]"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display leading-none transition-colors duration-300 ${
                            isPlay
                              ? "text-[30px] font-black uppercase tracking-[-0.01em] sm:text-[38px]"
                              : "text-[24px] tracking-[-0.02em] sm:text-[32px]"
                          } ${
                            active === link.href
                              ? "text-[var(--brand)]"
                              : "text-[var(--ink)] group-hover:text-[var(--brand)]"
                          }`}
                        >
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-all duration-300 ${
                          active === link.href
                            ? "text-[var(--brand)]"
                            : "text-[var(--ink-muted)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]"
                        }`}
                      />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.25 }}
                className="mt-6 space-y-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    toggleMode();
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl px-5 py-3.5 text-left transition-all ${
                    isPlay
                      ? "border-2 border-[var(--ink)] bg-[var(--bg-elev)] text-[var(--ink)] shadow-[3px_3px_0_var(--ink)]"
                      : "border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--ink)] hover:border-[var(--brand)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {isPlay ? (
                      <LayoutGrid className="h-5 w-5 text-[var(--coral)]" />
                    ) : (
                      <Sparkles className="h-5 w-5 text-[var(--brand)]" />
                    )}
                    <span>
                      <span className="block text-[13.5px] font-semibold">
                        {isPlay ? "Back to Minimal View" : "Try Play Mode"}
                      </span>
                      <span className="block text-[11px] text-[var(--ink-muted)]">
                        {isPlay
                          ? "Clean editorial campus interface"
                          : "Interactive 3D pool & swim-club vibe"}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
                </button>

                <a
                  href={chapter.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex w-full items-center justify-between rounded-full px-6 py-4 text-[15px] font-bold ${
                    isPlay
                      ? "border-2 border-[var(--ink)] bg-[var(--sun)] text-[#0B2463] shadow-[4px_4px_0_var(--ink)]"
                      : "bg-[var(--brand)] text-white shadow-[0_10px_30px_rgba(46,133,254,0.2)]"
                  }`}
                >
                  <span>Join µLearn</span>
                  <ArrowUpRight className="h-5 w-5" />
                </a>

                <div className="flex items-center justify-between text-[12px] tracking-[0.06em] text-[var(--ink-muted)]">
                  <span>{chapter.fullName}</span>
                  <span className="font-bold text-[var(--brand)]">
                    {chapter.code}
                  </span>
                </div>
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
  const { mode, toggleMode } = useMode();
  const [active, setActive] = useState("#home");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const checkVisibility = () => {
      if (!isHome || mode !== "play") {
        setVisible(true);
        return;
      }
      const plouf = document.getElementById("ploufRoot");
      if (!plouf) {
        // Play mode HomePlay chunk is still mounting/at top of home page: keep navbar hidden.
        setVisible(window.scrollY > window.innerHeight * 0.8);
        return;
      }
      setVisible(plouf.getBoundingClientRect().bottom <= 80);
    };
    checkVisibility();

    const observer =
      isHome && mode === "play"
        ? new MutationObserver(() => checkVisibility())
        : null;
    observer?.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, [isHome, mode]);

  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const ids = navLinks.map((link) => link.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome, mode]);

  const handleNavClick = (href: string) => setActive(href);
  const sharedProps: NavProps = {
    active,
    handleNavClick,
    linkHref,
    mode,
    toggleMode,
    visible,
  };

  return (
    <>
      <DesktopNavbar {...sharedProps} />
      <MobileNavbar {...sharedProps} />
    </>
  );
}
