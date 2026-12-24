import Image from "next/image";
import Clock from "./Clock";
import Copy from "./Copy";
import Glow from "./Glow";
import { CHANNELS, PROFILE } from "@/data/profile";

const NAV = [["About", "about"], ["Work", "work"], ["Experience", "experience"], ["Certificates", "certificates"], ["Blog", "blog"], ["Contact", "contact"]];
const href = (id: string) => (id === "blog" ? "/blog" : `/#${id}`);

export function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="/#top"><Image src="/logo.webp" alt="" width={26} height={24} /> {PROFILE.name}</a>
      <nav>{NAV.map(([label, id]) => <a key={id} href={href(id)}>{label}</a>)}</nav>
      <div className="nav-end">
        <a className="cta" href="/#contact">Hire me</a>
        <details className="menu"><summary aria-label="Menu">☰</summary><div>{NAV.map(([label, id]) => <a key={id} href={href(id)}>{label}</a>)}</div></details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <Glow>
      <div className="wrap">
        <div className="f-call">
          <p className="f-now"><i />Tehran · <Clock /> · UTC+3:30</p>
          <h2>Have a hard backend <em>problem?</em></h2>
          <div className="f-do">
            <a className="btn solid" href={`mailto:${PROFILE.email}`}>Email me ↗</a>
            <Copy value={PROFILE.email} label="Copy address" />
          </div>
          <p className="f-mail">{PROFILE.email}</p>
        </div>
        <ul className="f-social">
          {Object.values(CHANNELS).map((c) => (
            <li key={c.label}><a href={c.href} target="_blank" rel="noopener noreferrer"><b>{c.label}</b><small>{c.handle}</small><i aria-hidden="true">↗</i></a></li>
          ))}
        </ul>
        <nav className="f-pages" aria-label="Footer">{NAV.map(([label, id]) => <a key={id} href={href(id)}>{label}</a>)}</nav>
        <p className="giant" aria-hidden="true">MIRZAIE</p>
        <div className="foot-bottom"><span>© 2026 {PROFILE.name}</span><a href="#top">Back to top ↑</a></div>
      </div>
    </Glow>
  );
}
