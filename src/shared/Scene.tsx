"use client";

import { createElement, useRef, type HTMLAttributes, type ReactNode } from "react";
import { clamp, pinnedProgress, useScrollScene, viewProgress, type SceneOptions } from "./scrollScene";

const kinds = {
  view: { measure: viewProgress, reduced: 1 },
  pinned: { measure: pinnedProgress, reduced: 1 },
  hero: {
    measure: pinnedProgress,
    reduced: 0,
    apply: (el, v) => {
      el.style.setProperty("--p", v.toFixed(4));
      const phase = v < 0.06 ? "open" : v > 0.5 ? "after" : "flight";
      if (el.dataset.phase !== phase) el.dataset.phase = phase;
    },
  },
  stack: {
    reduced: 0,
    measure: (el) => {
      const cards = Array.from(el.children) as HTMLElement[];
      return cards.reduce((sum, card, i) => {
        const next = cards[i + 1];
        if (!next) return sum;
        return sum + clamp((card.getBoundingClientRect().bottom - next.getBoundingClientRect().top) / (card.offsetHeight || 1));
      }, 0);
    },
    apply: (el, active) => {
      (Array.from(el.children) as HTMLElement[]).forEach((card, i) =>
        card.style.setProperty("--cover", clamp(active - i).toFixed(4)));
    },
  },
} satisfies Record<string, SceneOptions>;

type Props = HTMLAttributes<HTMLElement> & { kind: keyof typeof kinds; as?: "section" | "div" | "ol"; children: ReactNode };

export default function Scene({ kind, as = "section", children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useScrollScene(ref, kinds[kind]);
  return createElement(as, { ...rest, ref }, children);
}
