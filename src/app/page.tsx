import { HOME_GRAPH, jsonLd } from "@/lib/seo";
import type { CSSProperties } from "react";
import Copy from "@/shared/Copy";
import Desk from "@/shared/Desk";
import Hero from "@/shared/Hero";
import Intro from "@/shared/Intro";
import PostList from "@/shared/PostList";
import { Footer, Nav } from "@/shared/Site";
import { getPosts } from "@/lib/blog";
import PersianProfile from "@/shared/PersianProfile";
import { DESCRIPTION, TITLE, pageMeta } from "@/lib/seo";
import Scene from "@/shared/Scene";
import Terminal from "@/shared/Terminal";
import Tower, { LAYERS } from "@/shared/Tower";
import Showcase from "@/shared/Showcase";
import Journey from "@/shared/Journey";
import { CERTIFICATES, CHANNELS, EXPERIENCE, FACTS, PROFILE, PROJECTS, REGAL, SECURITY, SMSIR, TOOLKIT } from "@/data/profile";

const v = (o: Record<string, number>) => Object.fromEntries(Object.entries(o).map(([k, n]) => [`--${k}`, n])) as CSSProperties;

export const metadata = pageMeta({ to: "/", title: TITLE, description: DESCRIPTION });

export default function Page() {
  const tools = TOOLKIT.flatMap((r) => r.items);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(HOME_GRAPH)} />
      <Intro />
      <Nav />

      <main>
        <Hero>
          <div className="stage">
            <div className="floor" />
            <div className="intro">
              <p className="status"><i /> Available for backend &amp; full-stack roles</p>
              <h1><small>{PROFILE.name} · Software Engineer</small> <span>I engineer</span> <span>what happens</span> <span><em>after the click.</em></span></h1>
              <p className="lead">{PROFILE.name}, {PROFILE.role.toLowerCase()} in {PROFILE.location.split(",")[0]}. {PROFILE.yearsOfExperience} years building the layers underneath products.</p>
              <div className="actions"><a className="btn solid" href="#work">See my work</a><a className="btn" href={`mailto:${PROFILE.email}`}>Email me</a></div>
            </div>
            <div className="towerbox"><Tower /></div>
            <ol className="layers">
              {LAYERS.map((l, k) => (
                <li key={l.name} className={`ly${k}`}><span>0{k + 1}</span><h3>{l.name}</h3><p>{l.text}</p><small>{l.tech}</small></li>
              ))}
            </ol>
            <p className="hint">Scroll to take it apart ↓</p>
          </div>
        </Hero>

        <div className="marquee" aria-hidden="true">
          <div>{[0, 1].map((n) => <ul key={n}>{tools.map((t) => <li key={t}>{t}</li>)}</ul>)}</div>
        </div>

        <section className="wrap about" id="about">
          <p className="eyebrow">About</p>
          <p className="statement reveal">I like the unglamorous parts of software: <em>schemas that age well</em>, <em>auth that can&apos;t be talked around</em> and <em>APIs other developers enjoy building on.</em></p>
          <div className="about-grid">
            <div className="story reveal">
              <p>My path started with freelance DevOps work — Linux servers, Docker, Nginx — and grew into building whole products: a multi-vendor marketplace, a geospatial mapping system and the backend of a US vehicle-services platform. I also spent six months teaching React.</p>
              <p>I&apos;m studying Biomedical Engineering, which trained me to think in systems and failure modes. That instinct now points at security.</p>
              <div className="actions">
                <a className="btn solid" href={CHANNELS.linkedin.href} target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a>
                <a className="btn" href={CHANNELS.github.href} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </div>
            <dl className="facts reveal">{FACTS.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
          </div>
          <ul className="stats">
            {[[PROFILE.yearsOfExperience, "years building"], [PROJECTS.length, "live products"], [REGAL.packages.length, "editor packages on npm"], [EXPERIENCE.length, "roles, from freelance to teams"]].map(([n, label]) => (
              <li key={label} className="reveal"><b>{n}</b><span>{label}</span></li>
            ))}
          </ul>
        </section>

        <Journey />

        <Showcase />

        <section className="wrap services">
          <header className="head"><p className="eyebrow">What I can help with</p><h2>Bring me <em>the hard part.</em></h2></header>
          <ul>
            {[
              ["API development", "A new backend, or new features on an existing one: REST, GraphQL or real-time, documented and predictable."],
              ["Data modelling", "Schemas, migrations and caching that stay healthy as the product and its data grow."],
              ["Deployment", "Docker, Nginx and Linux set up so that shipping is routine and recoveries are calm."],
              ["Security review", "Authentication, access rules, input handling and dependencies checked against the OWASP Top 10."],
            ].map(([title, text], i) => (
              <li key={title} className="reveal"><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </section>

        <section className="wrap toolkit" id="toolkit">
          <header className="head"><p className="eyebrow">Toolkit</p><h2>What I <em>work with.</em></h2></header>
          <dl>
            {TOOLKIT.map((row) => (
              <div key={row.label} className="reveal"><dt>{row.label}</dt><dd>{row.items.map((item) => <span key={item}>{item}</span>)}</dd></div>
            ))}
          </dl>
        </section>

        <section className="wrap log" id="experience">
          <header className="head"><p className="eyebrow">Experience</p><h2>Where I&apos;ve <em>worked.</em></h2></header>
          {EXPERIENCE.map((r) => (
            <Scene kind="view" as="div" className="rev" key={r.company}>
              <p className="when">{r.start} — {r.end}</p>
              <div><h3>{r.title} · <em>{r.company}</em></h3><p>{r.summary}</p><small>{r.stack.join(" · ")}</small>
                {r.links && <p className="links">{r.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}</p>}
              </div>
            </Scene>
          ))}
        </section>

        <section className="wrap open" id="open">
          <header className="head"><p className="eyebrow">Open source &amp; security</p><h2>Built in public, <em>built to hold.</em></h2></header>
          <div className="pkgs">
            {[{ ...REGAL, href: REGAL.npmUrl }, { ...SMSIR, href: SMSIR.npmUrl }].map((p) => (
              <a key={p.name} className="tile reveal" href={p.href} target="_blank" rel="noopener noreferrer">
                <small>npm · v{p.version}</small><h3>{p.name}</h3><p>{p.description}</p><code>$ {p.install}</code>
              </a>
            ))}
          </div>
          <div className="sec">
            {SECURITY.map((s) => (
              <div key={s.code} className="tile reveal"><small>{s.code} · {s.status}</small><h3>{s.title}</h3><p>{s.summary}</p></div>
            ))}
          </div>
        </section>

        <section className="wrap certs" id="certificates">
          <header className="head"><p className="eyebrow">Certificates &amp; education</p><h2>On <em>paper.</em></h2></header>
          {CERTIFICATES.map((c) => (
            <article key={c.id} className="cert reveal">
              <div>
                <small>{c.issuer} · Issued {c.issued}</small>
                <h3>{c.title}</h3>
                <p>{c.course}</p>
                <dl><div><dt>Course</dt><dd>{c.period}</dd></div><div><dt>Duration</dt><dd>{c.hours}</dd></div><div><dt>Score</dt><dd>{c.score}</dd></div></dl>
              </div>
              <div className="verify">
                <small>Certificate No.</small>
                <b>{c.id}</b>
                <Copy value={c.id} />
                <a className="btn" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">Verify at {c.verifyLabel} ↗</a>
              </div>
            </article>
          ))}
          <article className="cert slim reveal">
            <div><small>Islamic Azad University, Central Tehran Branch · 2023 — present</small><h3>B.Sc. Biomedical Engineering</h3></div>
          </article>
        </section>

        <section className="wrap latest" id="blog">
          <header className="head row"><div><p className="eyebrow">Blog</p><h2>Latest <em>writing.</em></h2></div><a className="btn" href="/blog">All posts →</a></header>
          <PostList posts={getPosts().slice(0, 3)} />
        </section>

        <section className="wrap contact" id="contact">
          <header className="head center"><p className="eyebrow">Contact</p><h2>Don&apos;t just read about me. <em>Query me.</em></h2></header>
          <Desk><Terminal /></Desk>
        </section>

        <PersianProfile />
      </main>

      <Footer />
    </>
  );
}
