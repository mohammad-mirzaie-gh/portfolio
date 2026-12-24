import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((p) => !p.noindex);
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1, images: [`${SITE_URL}/og.png`] },
    ...(posts.length ? [{ url: `${SITE_URL}/blog`, priority: 0.7 }] : []),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated || undefined, priority: 0.6 })),
  ];
}
