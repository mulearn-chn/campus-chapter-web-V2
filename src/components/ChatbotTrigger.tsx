"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Sparkles, X } from "lucide-react";
import { useMode } from "./ModeProvider";

export function ChatbotTrigger() {
  const { mode } = useMode();
  const isPlay = mode === "play";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="µLearn CHN Assistant"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={
              isPlay
                ? "mb-3 w-72 max-w-[calc(100vw-2.5rem)] rounded-3xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-4 shadow-[5px_5px_0_var(--ink)]"
                : "mb-3 w-72 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-elev)] p-4 shadow-[0_18px_44px_rgba(18,19,26,0.18)]"
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={
                    isPlay
                      ? "inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[var(--ink)] bg-[var(--mint)] text-[#0B2463]"
                      : "inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]"
                  }
                >
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-bold leading-tight text-[var(--ink)]">
                    {isPlay ? "µLearn CHN Kiosk" : "µLearn CHN Assistant"}
                  </p>
                  <span
                    className={
                      isPlay
                        ? "mt-0.5 inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--coral)]"
                        : "mt-0.5 inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]"
                    }
                  >
                    Coming soon
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant notice"
                className={
                  isPlay
                    ? "inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink-muted)] transition-colors hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                    : "inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
                }
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-3 text-[12.5px] leading-[1.65] text-[var(--ink-muted)]">
              Chapter AI guide for events, learning circles, and karma queries will be connected here soon.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chatbot" : "Open µLearn chatbot"}
        aria-expanded={open}
        title="µLearn Assistant (coming soon)"
        className={
          isPlay
            ? "group relative inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] text-[#0B2463] shadow-[4px_4px_0_var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
            : "group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)] text-white shadow-[0_12px_28px_rgba(46,133,254,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_16px_34px_rgba(46,133,254,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2"
        }
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <Bot className="h-5 w-5 transition-transform duration-300 group-hover:scale-105" />
        )}
      </button>
    </div>
  );
}
