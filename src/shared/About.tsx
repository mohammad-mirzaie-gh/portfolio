import type { CSSProperties } from "react";
import { digits, translator, type Lang } from "@/i18n";
import { CHANNELS, EXPERIENCE, FACTS, PROFILE, PROJECTS, REGAL } from "@/data/profile";
import Scene from "./Scene";

const STATEMENT = "I like the unglamorous parts of software: schemas that age well, auth that can't be talked around and APIs other developers enjoy building on.";
const STORY = [
  "My path started with freelance DevOps work — Linux servers, Docker, Nginx — and grew into building whole products: a multi-vendor marketplace, a geospatial mapping system and the backend of a US vehicle-services platform. I also spent six months teaching React.",
  "I'm studying Biomedical Engineering, which trained me to think in systems and failure modes. That instinct now points at security.",
];
// the coloured phrases of the statement; each has to appear in it word for word
const ACCENTS: Record<Lang, string[]> = {
  en: ["schemas that age well,", "auth that can't be talked around", "APIs other developers enjoy building on."],
  fa: ["قابل توسعه، امن و قابل اتکاست.", "مسیر رشد و توسعه آینده محصول"],
};
const STATS = [
  [PROFILE.yearsOfExperience, "years building"],
  [PROJECTS.length, "live products"],
  [REGAL.packages.length, "editor packages on npm"],
  [EXPERIENCE.length, "roles, from freelance to teams"],
] as const;

const vars = (values: Record<string, number>) => values as CSSProperties;

// the statement as paragraphs of single words, each knowing whether it is coloured
function words(text: string, accents: string[]) {
  return text.split("\n\n").map((part) => {
    const marked = accents.reduce((s, phrase) => s.replace(phrase, `\u0001${phrase}\u0001`), part);
    return marked.split("\u0001").flatMap((piece, i) => piece.split(" ").filter(Boolean).map((word) => ({ word, accent: i % 2 === 1 })));
  });
}

// two full screens: a line runs under the statement and wakes its words one by one in the middle of the screen, then a board of cards with the story, numbers and facts
export default function About({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const parts = words(t(STATEMENT), ACCENTS[lang]);
  const total = parts.flat().length;
  const starts = parts.map((_, k) => parts.slice(0, k).flat().length);
  return (
    <>
      <Scene kind="pinned" className="about" id="about">
        <div className="stage">
          <div className="about-sky" aria-hidden="true" />
          <div className="about-say">
            <p className="eyebrow">{t("About")}</p>
            <div className="statement" style={vars({ "--total": total })}>
              {parts.map((part, k) => (
                <p key={k}>
                  {part.map(({ word, accent }, i) => (
                    <span key={i} className={accent ? "w hot" : "w"} style={vars({ "--i": starts[k] + i })}>{word} </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Scene>

      <section className="wrap me">
        <Scene kind="view" as="div" className="card story">
          {STORY.flatMap((text) => t(text).split("\n\n")).map((part) => <p key={part}>{part}</p>)}
          <div className="actions">
            <a className="btn solid" href={CHANNELS.linkedin.href} target="_blank" rel="noopener noreferrer">{t("Connect on LinkedIn ↗")}</a>
            <a className="btn" href={CHANNELS.github.href} target="_blank" rel="noopener noreferrer">{t("GitHub ↗")}</a>
          </div>
        </Scene>
        <div className="stats">
          {STATS.map(([count, label], i) => (
            <Scene kind="view" as="div" className="card" key={label} style={vars({ "--n": i % 2 })}><b>{digits(lang, count)}</b><span>{t(label)}</span></Scene>
          ))}
        </div>
        <dl className="facts">
          {FACTS.map((f, i) => (
            <Scene kind="view" as="div" className="card" key={f.label} style={vars({ "--n": i })}><dt>{t(f.label)}</dt><dd>{t(f.value)}</dd></Scene>
          ))}
        </dl>
      </section>
    </>
  );
}
