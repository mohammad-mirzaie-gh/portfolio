import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Writer from "@/shared/Writer";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = { title: "نوشتن پست", robots: { index: false, follow: false } };

// a tool for the author's own machine: it does not exist on the published site
export default function Write() {
  if (process.env.NODE_ENV !== "development") notFound();
  // inlined, not imported: the bundler's CSS parser rejects the ::highlight() rules in this file
  const css = readFileSync(path.join(process.cwd(), "node_modules/@regal-text-editor/ui/dist/styles.css"), "utf8");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Writer posts={getAllPosts().map((p) => ({ slug: p.slug, title: p.title, draft: p.draft }))} />
    </>
  );
}
