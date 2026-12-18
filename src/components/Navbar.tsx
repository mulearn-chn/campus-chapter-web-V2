"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { chapter, navLinks } from "@/lib/data";
import { MulearnLogo } from "./Logo";

type NavProps = {
  active: string;
  handleNavClick: (href: string) => void;
  linkHref: (href: string) => string;
  visible: boolean;
};

function DesktopNavbar({ active, handleNavClick, linkHref, visible }: NavProps) {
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
              ? "gap-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--nav-bg)] px-4 py-1.5 shadow-[4px_4px_0_var(--ink)] backdrop-blur-xl"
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
              <span className="h-7 w-[2px] bg-[var(--line)]" aria-hidden="true" />
              <span className="flex flex-col whitespace-nowrap leading-none">
                <span className="font-word text-[13px] tracking-[0.14em] text-[var(--ink)]">
                  {chapter.code}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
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
                  : "border-2 border-[var(--ink)] bg-[var(--bg-elev)] px-2 py-1 shadow-[4px_4px_0_var(--ink)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-[var(--sun)] transition-all duration-300"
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
                    className={`relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-200 xl:px-3.5 xl:text-[13px] ${
                      isActive
                        ? "bg-[var(--sun)] text-[#0B2463]"
                        : "text-[var(--ink)] hover:text-[#0B2463]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </nav>

          <a
            href={chapter.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join µLearn"
            title="Join µLearn"
            className={`group inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] font-bold text-[#0B2463] shadow-[2px_2px_0_var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 ${
              scrolled ? "h-9 w-9" : "gap-2 px-5 py-2 text-[13px]"
            }`}
          >
            <span className={scrolled ? "hidden" : "whitespace-nowrap"}>
              Join µLearn
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

function MobileNavbar({ active, handleNavClick, linkHref, visible }: NavProps) {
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
          scrolled
            ? "border-b-2 border-[var(--ink)] bg-[var(--bg)] shadow-[0_4px_0_var(--ink)]"
            : "border-b-2 border-[var(--line)] bg-[var(--bg)]"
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
            <span className="hidden font-word text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] sm:inline">
              {chapter.code}
            </span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] text-[#0B2463] transition-colors hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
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
              className="lido-tile-bg absolute inset-0 h-full w-full bg-[var(--bg)]"
              onClick={() => setOpen(false)}
            />
            <div className="relative flex h-full flex-col justify-between gap-8 overflow-y-auto overscroll-contain px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] sm:px-8">
              <div>
                <p className="mb-6 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--ink-muted)]">
                  <span className="h-[3px] w-8 bg-[var(--coral)]" aria-hidden="true" />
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
                      className="group flex items-center justify-between border-b-2 border-[var(--line)] py-3.5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--coral)]">
                          0{index + 1}
                        </span>
                        <span
                          className={`font-display text-[30px] font-black uppercase leading-none tracking-[-0.01em] transition-colors duration-300 sm:text-[38px] ${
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
                <a
                  href={chapter.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-between rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-6 py-4 text-[15px] font-bold text-[#0B2463] shadow-[4px_4px_0_var(--ink)]"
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
  const [active, setActive] = useState("#home");
  const [visible, setVisible] = useState(!isHome);

  useEffect(() => {
    const checkVisibility = () => {
      if (!isHome) {
        setVisible(true);
        return;
      }
      const plouf = document.getElementById("ploufRoot");
      if (!plouf) {
        setVisible(window.scrollY > window.innerHeight * 0.8);
        return;
      }
      setVisible(plouf.getBoundingClientRect().bottom <= 80);
    };
    checkVisibility();

    const observer = isHome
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
  }, [isHome]);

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
  }, [isHome]);

  const handleNavClick = (href: string) => setActive(href);
  const sharedProps: NavProps = {
    active,
    handleNavClick,
    linkHref,
    visible,
  };

  return (
    <>
      <DesktopNavbar {...sharedProps} />
      <MobileNavbar {...sharedProps} />
    </>
  );
}
