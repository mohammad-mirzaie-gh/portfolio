"use client";

import { useEffect, useRef, useState } from "react";
import { translator } from "@/i18n";
import { useLang, useT } from "@/i18n/client";

const LINES = [
  "I see you.",
  "Don't.",
  "Don't try that again.",
  "I know what you typed.",
  "There is nothing for you here.",
  "Still here?",
  "Stop. I'm watching.",
];

// outer corner high, inner corner low: a glare. The right eye is the same shape mirrored.
const SHAPE = "M8 18C50 14 100 30 132 58C96 78 34 72 8 18Z";

function Eye({ side }: { side: "l" | "r" }) {
  const flip = side === "r" ? "matrix(-1 0 0 1 140 0)" : undefined;
  const x = side === "r" ? 68 : 72;
  return (
    <svg viewBox="0 0 140 84">
      <clipPath id={`lid-${side}`}><path d={SHAPE} transform={flip} /></clipPath>
      <path className="ball" d={SHAPE} transform={flip} />
      {/* everything inside the eye is clipped to the lids, so the pupil can never leave it */}
      <g clipPath={`url(#lid-${side})`}>
        <g className="look">
          <circle className="iris" cx={x} cy="45" r="19" />
          <ellipse className="pupil" cx={x} cy="45" rx="4.5" ry="15" />
          <circle className="glint" cx={x - 7} cy="39" r="2.6" />
        </g>
      </g>
    </svg>
  );
}

// two eyes in the dark that follow the pointer and talk, one line at a time
export default function Grump() {
  const eyes = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const lang = useLang(), t = useT();

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let line = 0, n = 0, erasing = false, timer = 0;
    const type = () => {
      const full = translator(lang)(LINES[line]);
      let wait = erasing ? 30 : 75;
      n = still ? (erasing ? 0 : full.length) : n + (erasing ? -1 : 1);
      setText(full.slice(0, n));
      if (!erasing && n >= full.length) { erasing = true; wait = 1800; }
      else if (erasing && n <= 0) { erasing = false; line = (line + 1) % LINES.length; wait = 450; }
      timer = window.setTimeout(type, wait);
    };
    timer = window.setTimeout(type, 900);

    const el = eyes.current!;
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1, reach = Math.min(1, d / 260);
      el.style.setProperty("--ex", `${(dx / d) * reach * 14}px`);
      el.style.setProperty("--ey", `${(dy / d) * reach * 4}px`);
    };
    if (!still) {
      window.addEventListener("pointermove", look);
      window.addEventListener("pointerdown", look);
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, [lang]);

  return (
    <>
      <div ref={eyes} className="eyes" aria-hidden="true"><Eye side="l" /><Eye side="r" /></div>
      <h1 aria-label={t("I see you.")}><span aria-hidden="true">{text}</span></h1>
    </>
  );
}
