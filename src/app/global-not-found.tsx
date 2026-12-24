import type { Metadata } from "next";
import Document from "@/views/Document";
import Missing from "@/views/Missing";

export const metadata: Metadata = { title: "404 — Page not found", robots: { index: false } };

export default function GlobalNotFound() {
  return <Document lang="en"><Missing lang="en" /></Document>;
}
