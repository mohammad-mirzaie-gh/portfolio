"use client";

import { useRef, type ReactNode } from "react";
import { clamp, pinnedProgress, useScrollScene } from "./scrollScene";

// first the tower opens (--open), then the layers light up one after another (data-active)
export default function Hero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, {
    measure: pinnedProgress,
    reduced: 0,
    apply: (el, v) => {
      el.style.setProperty("--p", v.toFixed(4));
      el.style.setProperty("--open", clamp(v / 0.28).toFixed(4));
      const active = v < 0.22 ? -1 : Math.min(4, Math.floor((v - 0.22) / 0.15));
      el.dataset.active = String(active);
    },
  });
  return <section ref={ref} className="hero" data-active="-1" id="top">{children}</section>;
}
