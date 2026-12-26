"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Group = { id: string; label: string; icon: ReactNode; panel: ReactNode };

// a menu of groups and one panel. The panels lie on top of each other, so the section is always as tall as the
// largest one and nothing below it moves when the group changes
export default function Toolkit({ groups, label, start = 0 }: { groups: Group[]; label: string; start?: number }) {
  const [active, setActive] = useState(start);
  const tabs = useRef<HTMLDivElement>(null);

  const select = (i: number) => {
    setActive(i);
    const strip = tabs.current, tab = strip?.children[i] as HTMLElement | undefined;
    // on phones the menu is a strip that scrolls sideways: bring the chosen group to its middle
    if (strip && tab) strip.scrollBy({ left: tab.getBoundingClientRect().left + tab.offsetWidth / 2 - strip.getBoundingClientRect().left - strip.offsetWidth / 2, behavior: "smooth" });
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    const next = e.key === "Home" ? 0 : e.key === "End" ? groups.length - 1 : step ? (active + step + groups.length) % groups.length : -1;
    if (next < 0) return;
    e.preventDefault();
    select(next);
    (tabs.current?.children[next] as HTMLElement).focus({ preventScroll: true });
  };

  return (
    <div className="kit reveal">
      <div className="kit-tabs" role="tablist" aria-label={label} ref={tabs} onKeyDown={onKeyDown}>
        {groups.map((g, i) => (
          <button key={g.id} type="button" role="tab" id={`kit-tab-${i}`} aria-controls={`kit-panel-${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => select(i)}>
            {g.icon}{g.label}
          </button>
        ))}
      </div>
      <div className="kit-panels">
        {groups.map((g, i) => (
          <div key={g.id} role="tabpanel" id={`kit-panel-${i}`} aria-labelledby={`kit-tab-${i}`} data-on={i === active || undefined}>{g.panel}</div>
        ))}
      </div>
    </div>
  );
}
