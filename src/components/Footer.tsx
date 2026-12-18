"use client";

import { useMode } from "./ModeProvider";
import { Footer as FooterMinimal } from "./minimal/Footer";
import { Footer as FooterPlay } from "./play/Footer";

export function Footer() {
  const { mode } = useMode();
  return mode === "play" ? <FooterPlay /> : <FooterMinimal />;
}
