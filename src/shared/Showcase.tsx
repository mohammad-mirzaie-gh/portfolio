"use client";

import Image from "next/image";
import { useRef } from "react";
import { PROJECTS } from "@/data/profile";
import { ordinal } from "@/i18n";
import { useLang, useT } from "@/i18n/client";
import { SHOTS, TALL } from "./shots";
import { clamp, pinnedProgress, useScrollScene } from "./scrollScene";

const N = PROJECTS.length;

// one screen per project; the next one slices in on the 30° line of the logo
export default function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const lang = useLang(), t = useT();
  useScrollScene(ref, {
    measure: pinnedProgress,
    reduced: 0,
    apply: (el, v) => {
      const t = v * (N - 1);
      let active = 0;
      el.querySelectorAll<HTMLElement>(".item").forEach((item, i) => {
        // each project rests for a while before the next one starts to cut in
        const r = i === 0 ? 1 : clamp((t - (i - 1) - 0.25) / 0.6);
        if (r > 0.5) active = i;
        item.style.setProperty("--r", r.toFixed(4));
      });
      el.querySelectorAll<HTMLElement>("[data-i]").forEach((n) => n.toggleAttribute("data-on", Number(n.dataset.i) === active));
    },
  });

  const go = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * i) / (N - 1), behavior: "smooth" });
  };

  return (
    <section ref={ref} className="show" id="work" aria-label={t("Selected work")}>
      <div className="stage">
        <p className="eyebrow show-label">{t("Selected work")}</p>
        <ul>
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className="item" data-i={i} data-on={i === 0 ? "" : undefined}>
              <a className="window" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`}>
                <span className="bar"><i /><i /><i /><b>{new URL(p.href).host}</b></span>
                <span className={TALL[p.slug] ? "pic has-tall" : "pic"}>
                  <Image className="wide-shot" src={SHOTS[p.slug]} alt={`${p.title} screenshot`} fill sizes="(min-width:900px) 62vw, 100vw" />
                  {TALL[p.slug] && <Image className="tall-shot" src={TALL[p.slug]!} alt={`${p.title} on a phone`} fill sizes="(min-width:900px) 1px, 100vw" />}
                </span>
              </a>
              <div className="info">
                <p className="cat">{t(p.category)}</p>
                <h3>{t(p.title)}</h3>
                <p className="desc">{t(p.description)}</p>
                <p className="tags" dir="ltr">{p.tags.join("  /  ")}</p>
                <p className="visit">
                  <a className="btn" href={p.href} target="_blank" rel="noopener noreferrer">{p.mirror ? `${new URL(p.href).host} ↗` : t("Open live site ↗")}</a>
                  {p.mirror && <a className="btn" href={p.mirror} target="_blank" rel="noopener noreferrer">{new URL(p.mirror).host} ↗</a>}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="index">
          {PROJECTS.map((p, i) => (
            <button key={p.slug} data-i={i} data-on={i === 0 ? "" : undefined} onClick={() => go(i)}>
              <span>{ordinal(lang, i + 1)}</span>{t(p.title)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
