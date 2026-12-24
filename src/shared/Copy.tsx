"use client";

import { useState } from "react";
import { useT } from "@/i18n/client";

export default function Copy({ value, label = "Copy ID" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const t = useT();
  return (
    <button type="button" className="copy" onClick={async () => { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
      {t(copied ? "Copied ✓" : label)}
    </button>
  );
}
