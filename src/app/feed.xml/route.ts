import { SITE_URL } from "@/data/profile";
import { getPosts } from "@/lib/blog";
import { NAME_FA } from "@/lib/seo";

export const dynamic = "force-static";

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = getPosts().filter((p) => !p.noindex).map((p) => {
    const url = `${SITE_URL}${p.lang === "fa" ? "/fa" : ""}/blog/${encodeURIComponent(p.slug)}`;
    const date = p.date ? `<pubDate>${new Date(p.date).toUTCString()}</pubDate>` : "";
    return `<item><title>${xml(p.title)}</title><link>${url}</link><guid>${url}</guid>${date}<description>${xml(p.summary)}</description></item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${NAME_FA} — Mohammad Mirzaie</title><link>${SITE_URL}/blog</link><description>Notes on backend and software engineering.</description>${items.join("")}</channel></rss>`,
    { headers: { "content-type": "application/rss+xml; charset=utf-8" } },
  );
}
