import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content/blog");

export type Post = { slug: string; title: string; date: string; summary: string; tags: string[]; lang: string; cover: string; updated: string; format: string; noindex: boolean; minutes: number; body: string };

export const words = (body: string) => body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

function read(file: string): Post & { draft: boolean } {
  const raw = readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta: Record<string, string> = {};
  match?.[1].split("\n").forEach((line) => {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  });
  const body = raw.slice(match?.[0].length ?? 0);
  const slug = file.replace(/\.md$/, "");
  return {
    slug, body,
    title: meta.title ?? slug, date: meta.date ?? "", summary: meta.summary ?? "",
    tags: meta.tags ? meta.tags.split(",").map((t) => t.trim()) : [],
    lang: meta.lang ?? "en", cover: meta.cover ?? "", format: meta.format ?? "md", updated: meta.updated ?? meta.date ?? "", noindex: meta.noindex === "true", draft: meta.draft === "true",
    minutes: Math.max(1, Math.round(words(body) / 200)),
  };
}

export const getAllPosts = () =>
  readdirSync(DIR).filter((f) => f.endsWith(".md")).map(read).sort((a, b) => b.date.localeCompare(a.date));

export const getPosts = (): Post[] => getAllPosts().filter((p) => !p.draft);

// posts written in the editor are already HTML; the older ones are Markdown
export const postHtml = (p: Post) => (p.format === "html" ? p.body : markdown(p.body));

/* a small Markdown: headings, lists, quotes, code, images, links, bold, italic */
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeUrl = (u: string) => (/^(https?:\/\/|mailto:|\/|#)/.test(u) ? u : "#");

function inline(text: string): string {
  return escape(text)
    .split(/(`[^`]+`)/)
    .map((part) => part.startsWith("`") && part.endsWith("`") && part.length > 1
      ? `<code dir="ltr">${part.slice(1, -1)}</code>`
      : part
          .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, url) => `<img src="${safeUrl(url)}" alt="${alt}" loading="lazy">`)
          .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${safeUrl(url)}">${label}</a>`)
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/\*([^*]+)\*/g, "<em>$1</em>"))
    .join("");
}

export function markdown(source: string): string {
  const lines = source.split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (line.startsWith("```")) {
      const code: string[] = [];
      while (++i < lines.length && !lines[i].startsWith("```")) code.push(lines[i]);
      out.push(`<pre dir="ltr"><code>${escape(code.join("\n"))}</code></pre>`);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.*)/);
    if (heading) {
      const level = Math.max(2, heading[1].length);
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    const list = /^\s*([-*]|\d+\.)\s+/;
    if (list.test(line)) {
      const tag = /^\s*\d/.test(line) ? "ol" : "ul";
      const items = [];
      for (; i < lines.length && list.test(lines[i]); i++) items.push(`<li>${inline(lines[i].replace(list, ""))}</li>`);
      i--;
      out.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }
    if (line.startsWith(">")) { out.push(`<blockquote>${inline(line.replace(/^>\s?/, ""))}</blockquote>`); continue; }
    const paragraph = [line];
    while (i + 1 < lines.length && lines[i + 1].trim() && !/^(#|```|>|\s*([-*]|\d+\.)\s)/.test(lines[i + 1])) paragraph.push(lines[++i]);
    out.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }
  return out.join("\n");
}
