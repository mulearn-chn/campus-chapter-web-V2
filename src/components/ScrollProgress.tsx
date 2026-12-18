"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[115] h-[4px] bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{
          scaleX,
          background:
            "linear-gradient(90deg, var(--coral) 0%, var(--sun) 50%, var(--mint) 100%)",
        }}
        className="h-full w-full origin-left"
      />
    </div>
  );
}
