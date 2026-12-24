"use client";

import type { ReactNode } from "react";

// hands the pointer position to CSS, so the footer can light up around it
export default function Glow({ children }: { children: ReactNode }) {
  return (
    <footer className="foot" onPointerMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    }}>{children}</footer>
  );
}
