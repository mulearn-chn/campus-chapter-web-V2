"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useMode } from "./ModeProvider";

export function ScrollProgress() {
  const { mode } = useMode();
  const isPlay = mode === "play";
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 top-0 bg-transparent ${
        isPlay ? "z-[115] h-[4px]" : "z-[60] h-[3px]"
      }`}
      aria-hidden="true"
    >
      <motion.div
        style={
          isPlay
            ? {
                scaleX,
                background:
                  "linear-gradient(90deg, var(--coral) 0%, var(--sun) 50%, var(--mint) 100%)",
              }
            : { scaleX }
        }
        className={
          isPlay
            ? "h-full w-full origin-left"
            : "h-full w-full origin-left bg-[var(--brand)] shadow-[0_0_12px_rgba(46,133,254,0.55)]"
        }
      />
    </div>
  );
}
