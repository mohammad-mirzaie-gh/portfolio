import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((p) => !p.noindex);
  return [
    ...["", "/fa"].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 1, images: [`${SITE_URL}/og.png`] })),
    ...(posts.length ? ["", "/fa"].map((p) => ({ url: `${SITE_URL}${p}/blog`, priority: 0.7 })) : []),
    ...posts.map((p) => ({ url: `${SITE_URL}${p.lang === "fa" ? "/fa" : ""}/blog/${p.slug}`, lastModified: p.updated || undefined, priority: 0.6 })),
  ];
}
