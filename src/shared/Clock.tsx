"use client";

import { useSyncExternalStore } from "react";

const now = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit" }).format(new Date());
const tick = (cb: () => void) => { const id = setInterval(cb, 15000); return () => clearInterval(id); };

export default function Clock() {
  return <span>{useSyncExternalStore(tick, now, () => "--:--")}</span>;
}
