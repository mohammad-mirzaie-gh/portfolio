"use client";

import { useT } from "@/i18n/client";
import { useEffect, useRef, useState } from "react";

// seconds: the light wanders in, settles in the middle, then its own glow dissolves the dark
const FLY = 4.6, REST = 0.8, OPEN = 2.4;

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const soft = (t: number) => t * t * (3 - 2 * t);

// an irregular path, as a living thing would fly it: x, y (parts of the screen) and depth
const PATH = [
  [-0.08, 0.72, 0.5], [0.16, 0.56, 0.7], [0.27, 0.27, 0.55], [0.47, 0.2, 0.8], [0.7, 0.33, 1.15],
  [0.77, 0.6, 1.35], [0.62, 0.74, 1.2], [0.42, 0.66, 0.95], [0.4, 0.46, 0.85], [0.52, 0.43, 0.95], [0.5, 0.5, 1],
];

// smooth curve through the points (Catmull-Rom)
function along(u: number) {
  const n = PATH.length - 1;
  const i = Math.min(n - 1, Math.floor(u * n));
  const t = u * n - i;
  const [p0, p1, p2, p3] = [i - 1, i, i + 1, i + 2].map((k) => PATH[Math.min(n, Math.max(0, k))]);
  return p1.map((_, d) => 0.5 * (2 * p1[d] + (p2[d] - p0[d]) * t +
    (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t * t + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t * t * t));
}

export default function Intro() {
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const skip = useRef(() => {});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => setDone(true);
    // someone who came for a section, or asked for less motion, goes straight to the page
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || location.hash || window.scrollY > 10 || (sessionStorage.getItem("intro") && !location.search.includes("intro"))) { finish(); return; }

    const el = box.current!, c = canvas.current!, g = c.getContext("2d")!;
    let w = 0, h = 0, frame = 0, start = 0, opened = false;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // where the light is after t seconds: it sets off gently, slows as it arrives, and never flies a clean line
    const at = (t: number) => {
      const u = clamp(t / FLY);
      const [x, y, z] = along(u * 0.35 + soft(u) * 0.3 + (1 - (1 - u) ** 2) * 0.35);
      const loose = (1 - u) ** 0.6;
      return {
        x: x * w + (Math.sin(t * 5.3) * 9 + Math.sin(t * 2.1 + 1) * 16) * loose * z,
        y: y * h + (Math.cos(t * 4.4) * 8 + Math.sin(t * 3.2 + 2) * 13) * loose * z,
        z,
      };
    };
    const glow = (x: number, y: number, radius: number, alpha: number, rgb = "96,232,168") => {
      const grad = g.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, `rgba(${rgb},${alpha})`);
      grad.addColorStop(0.35, `rgba(${rgb},${alpha * 0.35})`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };
    // dust hanging in the air: invisible until the light passes near it
    const dust = Array.from({ length: 220 }, () => ({ x: Math.random(), y: Math.random(), s: 0.4 + Math.random() ** 3 * 1.8, p: Math.random() * 7 }));

    const draw = (now: number) => {
      start ||= now;
      const t = (now - start) / 1000;
      const born = soft(clamp(t / 1.4));
      const open = clamp((t - FLY - REST) / OPEN);
      const fade = 1 - soft(clamp(open * 1.6));
      g.globalCompositeOperation = "source-over";
      g.fillStyle = "#000";
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = "lighter";

      const head = at(t);
      // a slow, uneven flicker
      const life = born * (0.9 + 0.07 * Math.sin(t * 7.1) + 0.05 * Math.sin(t * 13.7));
      const reach = Math.max(w, h) * (0.3 + 0.5 * soft(open));
      glow(head.x, head.y, reach * head.z, 0.13 * life * fade);

      for (const d of dust) {
        const x = d.x * w + Math.sin(t * 0.4 + d.p) * 14;
        const y = d.y * h + Math.cos(t * 0.3 + d.p * 2) * 12 - t * 4;
        const lit = clamp(1 - Math.hypot(x - head.x, y - head.y) / (210 * head.z)) ** 2;
        if (lit < 0.01) continue;
        g.fillStyle = `rgba(190,250,216,${lit * 0.7 * born * fade})`;
        g.beginPath();
        g.arc(x, y, d.s, 0, Math.PI * 2);
        g.fill();
      }

      // the after-image the eye keeps: one tapering thread, long when it flies fast and gone when it rests
      g.lineCap = "round";
      let prev = head;
      for (let i = 1; i <= 70; i++) {
        const past = t - i * 0.009;
        if (past < 0) break;
        const p = at(past), k = (1 - i / 70) ** 2;
        g.strokeStyle = `rgba(120,240,184,${0.42 * k * born * fade})`;
        g.lineWidth = Math.max(0.5, 4.5 * k * p.z);
        g.beginPath();
        g.moveTo(prev.x, prev.y);
        g.lineTo(p.x, p.y);
        g.stroke();
        prev = p;
      }

      const bloom = 1 + soft(clamp((t - FLY) / (REST + OPEN * 0.6))) * 3;
      glow(head.x, head.y, 46 * head.z * bloom, 0.5 * life * fade);
      glow(head.x, head.y, 11 * head.z * Math.sqrt(bloom), 0.95 * life * fade, "226,255,238");

      if (open > 0) {
        if (!opened) { opened = true; sessionStorage.setItem("intro", "seen"); el.dataset.open = ""; }
        // no edge to see: the dark thins out from the middle with a very wide feather
        const far = Math.hypot(w, h) / 2;
        const e = soft(open);
        el.style.setProperty("--hole", `${(e * far).toFixed(1)}px`);
        el.style.setProperty("--feather", `${(far * (0.25 + e * 0.5)).toFixed(1)}px`);
        el.style.opacity = String(1 - soft(clamp((open - 0.45) / 0.55)));
      }
      if (open >= 1) finish();
      else frame = requestAnimationFrame(draw);
    };

    skip.current = () => { start = performance.now() - (FLY + REST) * 1000; };
    const hurry = () => { if (!opened) skip.current(); };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", hurry);
    window.addEventListener("wheel", hurry, { passive: true });
    window.addEventListener("touchmove", hurry, { passive: true });
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", hurry);
      window.removeEventListener("wheel", hurry);
      window.removeEventListener("touchmove", hurry);
    };
  }, []);

  if (done) return null;
  return (
    <div ref={box} className="intro-veil">
      <canvas ref={canvas} aria-hidden="true" />
      <button onClick={() => skip.current()}>{t("Skip intro")}</button>
    </div>
  );
}
