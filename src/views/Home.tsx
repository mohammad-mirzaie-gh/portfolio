import { homeGraph, jsonLd } from "@/lib/seo";
import Title from "@/i18n/Title";
import { digits, local, ordinal, translator, type Lang } from "@/i18n";
import { Fragment, type CSSProperties } from "react";
import About from "@/shared/About";
import Copy from "@/shared/Copy";
import Desk from "@/shared/Desk";
import Hero from "@/shared/Hero";
import Intro from "@/shared/Intro";
import PostList from "@/shared/PostList";
import { Footer, Nav } from "@/shared/Site";
import { getPosts } from "@/lib/blog";
import PersianProfile from "@/shared/PersianProfile";
import Scene from "@/shared/Scene";
import Terminal from "@/shared/Terminal";
import Toolkit from "@/shared/Toolkit";
import Tower, { LAYERS } from "@/shared/Tower";
import SkillIcon from "@/shared/SkillIcon";
import Showcase from "@/shared/Showcase";
import Journey from "@/shared/Journey";
import { CERTIFICATES, EXPERIENCE, PROFILE, REGAL, SECURITY, SMSIR, TOOLKIT } from "@/data/profile";

export default function Home({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const n = (value: string | number) => digits(lang, value);
  // the slogan, one entry per line; the last line is coloured
  const slogan = lang === "fa" ? ["فراتر از کد،", "با نگاهی مهندسی"] : ["Beyond coding.", "Driven by", "engineering."];
  const lead = t("Mohammad Mirzaie, backend & full-stack engineer in Tehran. {years}+ years building the layers underneath products.").replace("{years}", n(parseInt(PROFILE.yearsOfExperience)));
  const tools = TOOLKIT.flatMap((r) => r.items);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(homeGraph(lang))} />
      <Intro />
      <Nav lang={lang} path="/" />

      <main>
        <Hero>
          <div className="stage">
            <div className="floor" />
            <div className="intro">
              <p className="status"><i /> {t("Available for backend & full-stack roles")}</p>
              <h1><small>{t("Mohammad Mirzaie · Software Engineer")}</small> {slogan.map((line, i) => <Fragment key={line}>{i > 0 && " "}<span>{i === slogan.length - 1 ? <em>{line}</em> : line}</span></Fragment>)}</h1>
              <p className="lead">{lead}</p>
              <div className="actions"><a className="btn solid" href="#work">{t("See my work")}</a><a className="btn" href={`mailto:${PROFILE.email}`}>{t("Email me")}</a></div>
            </div>
            <div className="towerbox"><Tower label={t("A system drawn as five stacked layers")} /></div>
            <ol className="layers">
              {LAYERS.map((l, k) => (
                <li key={l.name} className={`ly${k}`}><span>{ordinal(lang, k + 1)}</span><h3>{t(l.name)}</h3><p>{t(l.text)}</p><small dir="ltr">{l.tech}</small></li>
              ))}
            </ol>
            <p className="hint">{t("Scroll to take it apart ↓")}</p>
          </div>
        </Hero>

        <div className="marquee" aria-hidden="true">
          <div>{[0, 1].map((n) => <ul key={n}>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>)}</div>
        </div>

        <About lang={lang} />

        <Journey />

        <Showcase />

        <section className="wrap services">
          <header className="head"><p className="eyebrow">{t("What I can help with")}</p><h2><Title lang={lang} plain="Bring me" accent="the hard part." /></h2></header>
          <ul>
            {[
              ["API development", "A new backend, or new features on an existing one: REST, GraphQL or real-time, documented and predictable."],
              ["Data modelling", "Schemas, migrations and caching that stay healthy as the product and its data grow."],
              ["Deployment", "Docker, Nginx and Linux set up so that shipping is routine and recoveries are calm."],
              ["Security review", "Authentication, access rules, input handling and dependencies checked against the OWASP Top 10."],
            ].map(([title, text], i) => (
              <li key={title} className="reveal"><span>{ordinal(lang, i + 1)}</span><h3>{t(title)}</h3><p>{t(text)}</p></li>
            ))}
          </ul>
        </section>

        <section className="wrap toolkit" id="toolkit">
          <header className="head"><p className="eyebrow">{t("Toolkit")}</p><h2><Title lang={lang} plain="What I" accent="work with." /></h2></header>
          <Toolkit label={t("Toolkit")} start={TOOLKIT.findIndex((row) => row.label === "Backend")} groups={TOOLKIT.map((row) => ({
            id: row.label,
            label: t(row.label),
            icon: <SkillIcon name={row.label} size={18} />,
            panel: <ul>{row.items.map((item, k) => <li key={item} style={{ "--k": k } as CSSProperties}><SkillIcon name={item} size={26} /><bdi dir={/[\u0600-\u06ff]/.test(t(item)) ? "rtl" : "ltr"}>{t(item)}</bdi></li>)}</ul>,
          }))} />
        </section>

        <section className="wrap log" id="experience">
          <header className="head"><p className="eyebrow">{t("Experience")}</p><h2><Title lang={lang} plain="Where I've" accent="worked." /></h2></header>
          {EXPERIENCE.map((r) => (
            <Scene kind="view" as="div" className="rev" key={r.company}>
              <p className="when">{n(t(r.start))} — {n(t(r.end))}</p>
              <div><h3>{t(r.title)} · <em>{t(r.company)}</em></h3><p>{t(r.summary)}</p><small>{r.stack.map((item, i) => <Fragment key={item}>{i > 0 && " · "}<bdi>{t(item)}</bdi></Fragment>)}</small>
                {r.links && <p className="links">{r.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}</p>}
              </div>
            </Scene>
          ))}
        </section>

        <section className="wrap open" id="open">
          <header className="head"><p className="eyebrow">{t("Open source & security")}</p><h2><Title lang={lang} plain="Built in public," accent="built to hold." /></h2></header>
          <div className="pkgs">
            {[{ ...REGAL, href: REGAL.npmUrl }, { ...SMSIR, href: SMSIR.npmUrl }].map((p) => (
              <a key={p.name} className="tile reveal" href={p.href} target="_blank" rel="noopener noreferrer">
                <small dir="ltr">npm · v{p.version}</small><h3 dir="auto">{t(p.name)}</h3><p>{t(p.description)}</p><code dir="ltr">$ {p.install}</code>
              </a>
            ))}
          </div>
          <div className="sec">
            {SECURITY.map((s) => (
              <div key={s.code} className="tile reveal"><small>{s.code} · {t(s.status)}</small><h3>{t(s.title)}</h3><p>{t(s.summary)}</p></div>
            ))}
          </div>
        </section>

        <section className="wrap certs" id="certificates">
          <header className="head"><p className="eyebrow">{t("Certificates & education")}</p><h2><Title lang={lang} plain="On" accent="paper." /></h2></header>
          {CERTIFICATES.map((c) => (
            <article key={c.id} className="cert reveal">
              <div>
                <small>{t(c.issuer)} · {t("Issued")} {t(c.issued)}</small>
                <h3>{t(c.title)}</h3>
                <p>{t(c.course)}</p>
                <dl><div><dt>{t("Course")}</dt><dd>{t(c.period)}</dd></div><div><dt>{t("Duration")}</dt><dd>{t(c.hours)}</dd></div><div><dt>{t("Score")}</dt><dd>{n(c.score)}</dd></div></dl>
              </div>
              <div className="verify">
                <small>{t("Certificate No.")}</small>
                <b>{c.id}</b>
                <Copy value={c.id} />
                <a className="btn" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">{t(`Verify at ${c.verifyLabel} ↗`)}</a>
              </div>
            </article>
          ))}
          <article className="cert slim reveal">
            <div><small>{t("Islamic Azad University, Central Tehran Branch · 2023 — present")}</small><h3>{t("B.Sc. Biomedical Engineering")}</h3></div>
          </article>
        </section>

        {getPosts().length > 0 && <section className="wrap latest" id="blog">
          <header className="head row"><div><p className="eyebrow">{t("Blog")}</p><h2><Title lang={lang} plain="Latest" accent="writing." /></h2></div><a className="btn" href={local(lang, "/blog")}>{t("All posts →")}</a></header>
          <PostList posts={getPosts().slice(0, 3)} lang={lang} />
        </section>}

        <section className="wrap contact" id="contact">
          <header className="head center"><p className="eyebrow">{t("Contact")}</p><h2><Title lang={lang} plain="Don't just read about me." accent="Query me." /></h2></header>
          <Desk><Terminal /></Desk>
        </section>

        {lang === "fa" && <PersianProfile />}
      </main>

      <Footer lang={lang} />
    </>
  );
}
