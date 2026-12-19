"use client";

import { useEffect, useRef } from "react";
import { MulearnLogo } from "./Logo";

export function ChapterSplash({ reveal = false }: { reveal?: boolean }) {
  const splash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = splash.current;
    if (!overlay || !reveal) return;

    // The load event includes the visible pool backgrounds. Keep the original
    // minimum loader time and let CSS handle a slow or failed page load.
    const ready = () => {
      const timeline = overlay.getAnimations?.()[0];
      if (!timeline || timeline.playState === "finished") return;
      const elapsed = Math.ceil(Number(timeline.currentTime));
      if (!Number.isFinite(elapsed)) return;
      overlay.style.setProperty("--page-ready", elapsed + "ms");
    };

    const onAnimationStart = (event: AnimationEvent) => {
      if (event.animationName !== "curtain-out") return;
      if (document.documentElement.dataset.curtainPeeled === "1") return;
      document.documentElement.dataset.curtainPeeled = "1";
      window.dispatchEvent(new Event("chapter-curtain-peel"));
    };

    overlay.addEventListener("animationstart", onAnimationStart);
    if (document.readyState === "complete") {
      ready();
      return () => {
        overlay.removeEventListener("animationstart", onAnimationStart);
        delete document.documentElement.dataset.curtainPeeled;
      };
    }
    window.addEventListener("load", ready, { once: true });
    return () => {
      window.removeEventListener("load", ready);
      overlay.removeEventListener("animationstart", onAnimationStart);
      delete document.documentElement.dataset.curtainPeeled;
    };
  }, [reveal]);

  return (
    <div
      ref={splash}
      className={`chapter-splash pointer-events-none fixed inset-0 z-[95] overflow-hidden ${reveal ? "chapter-reveal" : ""}`}
      aria-hidden={reveal}
      role={reveal ? undefined : "status"}
    >
      <div className="chapter-loader absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[var(--bg)]">
        <MulearnLogo className="h-10 w-auto animate-pulse sm:h-12" variant="auto" />
        <div className="h-[3px] w-36 overflow-hidden rounded-full bg-[var(--line)]">
          <div className="chapter-progress h-full w-1/2 animate-pulse rounded-full bg-[var(--brand)]" />
        </div>
        {!reveal && <span className="sr-only">Loading page</span>}
      </div>
      {reveal && (
        <div className="chapter-curtain absolute inset-0 flex" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  );
}
