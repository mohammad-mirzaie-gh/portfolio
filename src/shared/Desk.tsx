"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene, viewProgress } from "./scrollScene";

// yara's "proof" scene: the screen leans back and straightens up as it comes into view
export default function Desk({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollScene(ref, {
    measure: viewProgress,
    reduced: 1,
    apply: (el, v) => {
      const t = Math.min(1, v * 1.15);
      const stage = el.firstElementChild as HTMLElement;
      stage.style.transform = `perspective(1600px) rotateX(${((1 - t) * 26).toFixed(2)}deg) scale(${(0.86 + t * 0.14).toFixed(4)})`;
    },
  });
  return <div ref={ref} className="desk"><div className="lean">{children}</div></div>;
}
