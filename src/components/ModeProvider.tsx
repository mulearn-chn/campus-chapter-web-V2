"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MulearnLogo } from "./Logo";

export type SiteMode = "minimal" | "play";

const STORAGE_KEY = "mulearn-site-mode";

type ModeContextValue = {
  mode: SiteMode;
  setMode: (next: SiteMode) => void;
  toggleMode: () => void;
  switching: boolean;
};

const ModeContext = createContext<ModeContextValue>({
  mode: "minimal",
  setMode: () => {},
  toggleMode: () => {},
  switching: false,
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<SiteMode>("minimal");
  const [switching, setSwitching] = useState(false);
  const [targetOverlay, setTargetOverlay] = useState<SiteMode>("play");
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const attr = document.documentElement.getAttribute("data-mode");
      const initial: SiteMode =
        saved === "play" || attr === "play" ? "play" : "minimal";
      setModeState(initial);
      document.documentElement.setAttribute("data-mode", initial);
      document.documentElement.removeAttribute("data-theme");
    } catch {
      document.documentElement.setAttribute("data-mode", "minimal");
    }

    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const applyMode = useCallback((next: SiteMode) => {
    setModeState(next);
    document.documentElement.setAttribute("data-mode", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, []);

  const setMode = useCallback(
    (next: SiteMode) => {
      if (next === mode) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        applyMode(next);
        window.scrollTo({ top: 0 });
        return;
      }

      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);

      setTargetOverlay(next);
      setSwitching(true);

      swapTimerRef.current = window.setTimeout(() => {
        applyMode(next);
        window.scrollTo({ top: 0 });
      }, 210);

      endTimerRef.current = window.setTimeout(() => {
        setSwitching(false);
      }, 520);
    },
    [applyMode, mode]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === "minimal" ? "play" : "minimal");
  }, [mode, setMode]);

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode, switching }}>
      {children}

      <AnimatePresence>
        {switching && (
          <motion.div
            key={`mode-switch-${targetOverlay}`}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none fixed inset-0 z-[400] flex flex-col items-center justify-center gap-4 ${
              targetOverlay === "play"
                ? "bg-[#1B5FD0] text-[#F7F1E3]"
                : "bg-[#f7f8fb] text-[#12131a]"
            }`}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.04, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3"
            >
              <MulearnLogo
                className="h-9 w-auto sm:h-11"
                variant={targetOverlay === "play" ? "white" : "color"}
              />
              <span
                className={`rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] ${
                  targetOverlay === "play"
                    ? "border-2 border-[#0B2463] bg-[#FFC83D] text-[#0B2463]"
                    : "border border-[#12131a]/15 bg-white text-[#2e85fe]"
                }`}
              >
                {targetOverlay === "play"
                  ? "Entering Play Mode"
                  : "Back to Minimal View"}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModeContext.Provider>
  );
}

export function useMode() {
  return useContext(ModeContext);
}
