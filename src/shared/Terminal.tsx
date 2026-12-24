"use client";

import { useEffect, useRef, useState } from "react";
import { detect } from "@/lib/threats";
import { local } from "@/i18n";
import { useLang } from "@/i18n/client";
import { CHANNELS, EXPERIENCE, PROFILE, PROJECTS, SECURITY, TOOLKIT } from "@/data/profile";

type Line = { text: string; href?: string };

const COMMANDS: Record<string, () => Line[]> = {
  whoami: () => [{ text: `${PROFILE.name} — ${PROFILE.role}` }, { text: `${PROFILE.location} · ${PROFILE.yearsOfExperience} years · ${PROFILE.availability}` }],
  experience: () => EXPERIENCE.map((r) => ({ text: `${r.start.padEnd(9)} ${r.title} @ ${r.company}` })),
  projects: () => PROJECTS.map((p) => ({ text: `${p.title.padEnd(20)} ${p.category}`, href: p.href })),
  stack: () => TOOLKIT.map((r) => ({ text: `${r.label.padEnd(14)} ${r.items.join(", ")}` })),
  security: () => SECURITY.map((s) => ({ text: `${s.state === "done" ? "[ok]" : "[..]"} ${s.title} — ${s.status}` })),
  contact: () => [{ text: PROFILE.email, href: `mailto:${PROFILE.email}` }, ...Object.values(CHANNELS).map((c) => ({ text: `${c.label.padEnd(9)} ${c.handle}`, href: c.href }))],
};

type Entry = { cmd: string; out: Line[] };
const run = (cmd: string): Entry => ({
  cmd,
  out: COMMANDS[cmd]?.() ?? [{ text: `command not found: ${cmd}. Try: ${Object.keys(COMMANDS).join(", ")}` }],
});

export default function Terminal() {
  const lang = useLang();
  const [log, setLog] = useState<Entry[]>(() => [run("whoami")]);
  const [value, setValue] = useState("");
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight }); }, [log]);

  const submit = (cmd: string) => {
    const c = cmd.trim().toLowerCase();
    if (!c) return;
    const threat = detect(c);
    if (threat) { window.location.assign(local(lang, `/caught/${threat}`)); return; }
    setLog((old) => (c === "clear" ? [] : [...old, run(c)]));
    setValue("");
  };

  return (
    <div className="term" dir="ltr" lang="en">
      <div className="chrome"><i /><i /><i /><span>mohammad@portfolio: ~</span></div>
      <div className="out" ref={body} aria-live="polite">
        {log.map((entry, i) => (
          <div key={i}>
            <p className="cmd">$ {entry.cmd}</p>
            {entry.out.map((l) => l.href
              ? <a key={l.text} href={l.href} target="_blank" rel="noopener noreferrer">{l.text} ↗</a>
              : <p key={l.text}>{l.text}</p>)}
          </div>
        ))}
        <form onSubmit={(e) => { e.preventDefault(); submit(value); }}>
          <span>$</span><input value={value} onChange={(e) => setValue(e.target.value)} aria-label="Type a command" placeholder="type a command…" spellCheck={false} autoComplete="off" />
        </form>
      </div>
      <div className="chips">{Object.keys(COMMANDS).map((c) => <button key={c} onClick={() => submit(c)}>{c}</button>)}</div>
    </div>
  );
}
