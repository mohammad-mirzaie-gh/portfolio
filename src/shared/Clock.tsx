"use client";

import { useSyncExternalStore } from "react";
import { digits } from "@/i18n";
import { useLang } from "@/i18n/client";

const now = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit" }).format(new Date());
const tick = (cb: () => void) => { const id = setInterval(cb, 15000); return () => clearInterval(id); };

export default function Clock() {
  const lang = useLang();
  return <span>{digits(lang, useSyncExternalStore(tick, now, () => "--:--"))}</span>;
}
