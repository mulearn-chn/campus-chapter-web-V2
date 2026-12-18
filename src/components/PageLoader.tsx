"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MulearnLogo } from "./Logo";
import { useMode } from "./ModeProvider";

export function PageLoader() {
  const pathname = usePathname();
  const { mode } = useMode();
  const isPlay = mode === "play";
  const prevPathRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const visibleRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);
  const [durationMs, setDurationMs] = useState(900);

  const showLoader = (holdMs: number, restartAnimation: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      visibleRef.current = false;
      setVisible(false);
      return;
    }

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    if (restartAnimation || !visibleRef.current) {
      setDurationMs(holdMs);
      setTransitionKey((k) => k + 1);
    }

    visibleRef.current = true;
    setVisible(true);
    timerRef.current = window.setTimeout(() => {
      visibleRef.current = false;
      setVisible(false);
    }, holdMs);
  };

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      if (pathname === "/") {
        visibleRef.current = false;
        setVisible(false);
      } else {
        showLoader(window.matchMedia("(max-width: 767px)").matches ? 420 : 620, false);
      }
    } else if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      showLoader(visibleRef.current ? 420 : 560, !visibleRef.current);
    }

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [pathname, isPlay]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname) return;

        showLoader(1800, true);
      } catch {
        // Ignore malformed hrefs
      }
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader-overlay"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 ${
            isPlay ? "bg-[#1B5FD0]" : "bg-[var(--bg)]"
          }`}
        >
          <motion.div
            key={`logo-${transitionKey}`}
            initial={{ opacity: 0.9, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 1.03,
              transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <MulearnLogo
              animated
              className="h-10 w-auto sm:h-12"
              variant={isPlay ? "white" : "color"}
            />
          </motion.div>

          <div
            className={`w-36 overflow-hidden rounded-full ${
              isPlay ? "h-[4px] bg-white/20" : "h-[2px] bg-[var(--line)]"
            }`}
          >
            <motion.div
              key={`bar-${transitionKey}`}
              className={`h-full w-full origin-left rounded-full ${
                isPlay ? "bg-[#FFC83D]" : "bg-[var(--brand)]"
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: Math.min(durationMs / 1000, 0.85),
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
