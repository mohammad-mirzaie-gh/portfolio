"use client";

import { useRef } from "react";
import { ordinal } from "@/i18n";
import { useLang, useT } from "@/i18n/client";
import { clamp, pinnedProgress, useScrollScene } from "./scrollScene";

const STAGES = [
  { word: "Listen", text: "I start with the problem: who uses it, what must never break, and what can wait." },
  { word: "Design", text: "Data model and API contracts come first, so the rest has something solid to stand on." },
  { word: "Build", text: "Small, readable modules in NestJS and Node.js, shipped in steps you can see and try." },
  { word: "Protect", text: "Access rules, validation and a hardened server, then I stay with it after launch." },
];

const ROAD = "M 30 190 C 130 190, 170 70, 310 80 S 470 230, 600 200 S 760 60, 970 110";
const STOPS = [0.04, 0.34, 0.66, 0.96];

export default function Journey() {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang(), t = useT();
  useScrollScene(ref, {
    measure: pinnedProgress,
    reduced: 1,
    apply: (el, v) => {
      // the light rests at each stop, then glides to the next one
      const s = clamp((v - 0.04) / 0.9) * (STOPS.length - 1);
      const k = Math.min(STOPS.length - 2, Math.floor(s));
      const f = clamp((s - k - 0.2) / 0.6);
      const at = STOPS[k] + (STOPS[k + 1] - STOPS[k]) * f * f * (3 - 2 * f);
      const road = el.querySelector<SVGPathElement>(".road")!;
      const point = road.getPointAtLength(road.getTotalLength() * at);
      el.querySelector(".orb")!.setAttribute("transform", `translate(${point.x} ${point.y})`);
      el.style.setProperty("--at", at.toFixed(4));
      // the stops are placed from the road itself
      el.querySelectorAll<SVGGElement>(".stop").forEach((stop, i) => {
        const p = road.getPointAtLength(road.getTotalLength() * STOPS[i]);
        stop.setAttribute("transform", `translate(${p.x} ${p.y})`);
        stop.toggleAttribute("data-lit", at >= STOPS[i] - 0.01);
      });
      const active = f > 0.5 ? k + 1 : k;
      el.querySelectorAll<HTMLElement>("li").forEach((li, i) => li.toggleAttribute("data-on", i === active));
    },
  });

  return (
    <section ref={ref} className="journey" id="flow">
      <div className="stage">
        <p className="eyebrow">{t("How I build")}</p>
        <ol>
          {STAGES.map((stage, i) => (
            <li key={stage.word} data-on={i === 0 ? "" : undefined}>
              <h2>{t(stage.word)}<em>.</em></h2>
              <p>{t(stage.text)}</p>
            </li>
          ))}
        </ol>
        <svg viewBox="0 0 1000 280" aria-hidden="true">
          <defs>
            <radialGradient id="orb"><stop offset="0" stopColor="#60e8a8" stopOpacity=".55" /><stop offset=".35" stopColor="#60e8a8" stopOpacity=".16" /><stop offset="1" stopColor="#60e8a8" stopOpacity="0" /></radialGradient>
          </defs>
          <path className="road" d={ROAD} pathLength={1} />
          <path className="walked" d={ROAD} pathLength={1} />
          {STAGES.map((stage, i) => (
            <g key={stage.word} className="stop"><circle r="5" /><text y="34">{ordinal(lang, i + 1)} {t(stage.word)}</text></g>
          ))}
          <g className="orb"><circle r="90" fill="url(#orb)" /><circle r="6" fill="#e2ffee" /></g>
        </svg>
      </div>
    </section>
  );
}
