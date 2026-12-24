import Image from "next/image";
import Clock from "./Clock";
import Copy from "./Copy";
import Glow from "./Glow";
import { getPosts } from "@/lib/blog";
import Title from "@/i18n/Title";
import { local, translator, type Lang } from "@/i18n";
import { CHANNELS, PROFILE } from "@/data/profile";

const NAV = [["About", "about"], ["Work", "work"], ["Experience", "experience"], ["Certificates", "certificates"], ["Blog", "blog"], ["Contact", "contact"]];
// the blog is linked only once something is published
const links = () => NAV.filter(([, id]) => id !== "blog" || getPosts().length > 0);
const href = (lang: Lang, id: string) => (id === "blog" ? local(lang, "/blog") : `${local(lang, "/")}#${id}`);

// `path` is the current page without the language, for the switcher
export function Nav({ lang = "en", path = "/" }: { lang?: Lang; path?: string }) {
  const t = translator(lang);
  const other: Lang = lang === "fa" ? "en" : "fa";
  const swap = <a className="lang" href={local(other, path)} lang={other} hrefLang={other}>{other === "fa" ? "فا" : "EN"}</a>;
  return (
    <header className="nav">
      <a className="brand" href={`${local(lang, "/")}#top`}><Image src="/logo.webp" alt="" width={26} height={24} /> {t(PROFILE.name)}</a>
      <nav>{links().map(([label, id]) => <a key={id} href={href(lang, id)}>{t(label)}</a>)}</nav>
      <div className="nav-end">
        {swap}
        <a className="cta" href={`${local(lang, "/")}#contact`}>{t("Hire me")}</a>
        <details className="menu"><summary aria-label={t("Menu")}>☰</summary><div>{links().map(([label, id]) => <a key={id} href={href(lang, id)}>{t(label)}</a>)}</div></details>
      </div>
    </header>
  );
}

export function Footer({ lang = "en" }: { lang?: Lang }) {
  const t = translator(lang);
  return (
    <Glow>
      <div className="wrap">
        <div className="f-call">
          <p className="f-now"><i />{t("Tehran")} · <Clock /> · <bdi dir="ltr">UTC+3:30</bdi></p>
          <h2><Title lang={lang} plain="Have a hard backend" accent="problem?" /></h2>
          <div className="f-do">
            <a className="btn solid" href={`mailto:${PROFILE.email}`}>{t("Email me ↗")}</a>
            <Copy value={PROFILE.email} label="Copy address" />
          </div>
          <p className="f-mail">{PROFILE.email}</p>
        </div>
        <ul className="f-social">
          {Object.values(CHANNELS).map((c) => (
            <li key={c.label}><a href={c.href} target="_blank" rel="noopener noreferrer"><b>{c.label}</b><small dir="ltr">{c.handle}</small><i aria-hidden="true">↗</i></a></li>
          ))}
        </ul>
        <nav className="f-pages" aria-label={t("Footer")}>{links().map(([label, id]) => <a key={id} href={href(lang, id)}>{t(label)}</a>)}</nav>
        <p className="giant" aria-hidden="true">MIRZAIE</p>
        <div className="foot-bottom"><span>© {lang === "fa" ? "۱۴۰۵" : "2026"} {t(PROFILE.name)}</span><a href="#top">{t("Back to top ↑")}</a></div>
      </div>
    </Glow>
  );
}
