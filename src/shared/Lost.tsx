"use client";

import { useRef, type ReactNode } from "react";

// the green light of the first visit, now held by the visitor
export default function Lost({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <main ref={ref} className="lost" onPointerMove={(e) => {
      ref.current!.style.setProperty("--x", `${e.clientX}px`);
      ref.current!.style.setProperty("--y", `${e.clientY}px`);
    }}>
      {children}
    </main>
  );
}
