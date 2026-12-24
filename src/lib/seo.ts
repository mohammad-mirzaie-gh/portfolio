import type { Metadata } from "next";
import { CHANNELS, PROFILE, PROJECTS, SITE_URL } from "@/data/profile";

export const NAME_FA = "محمد میرزایی";
export const FULL_NAME_FA = "محمد میرزایی غینری";
// the same name as people also type it, with a hamza
export const NAME_SPELLINGS = [NAME_FA, "محمد میرزائی", FULL_NAME_FA, "محمد میرزائی غینری"];

export const TITLE = "محمد میرزایی | برنامه‌نویس و مهندس نرم‌افزار — Mohammad Mirzaie";
export const DESCRIPTION =
  "محمد میرزایی غینری، برنامه‌نویس و مهندس نرم‌افزار در تهران؛ توسعهٔ بک‌اند و فول‌استک با NestJS، Node.js، PostgreSQL و Docker. Backend & full-stack engineer.";
export const KEYWORDS = [
  ...NAME_SPELLINGS, "Mohammad Mirzaie", "برنامه نویس", "برنامه‌نویس", "مهندس نرم افزار", "مهندس نرم‌افزار",
  "برنامه نویس بک اند", "توسعه دهنده فول استک", "برنامه نویس Node.js", "برنامه نویس NestJS", "برنامه نویس React",
  "توسعه وب", "طراحی سایت", "طراحی API", "پایگاه داده", "دواپس", "امنیت وب", "برنامه نویس تهران", "رزومه برنامه نویس",
  "Software Engineer", "Backend Developer", "Full-Stack Developer",
];

// canonical address and the card shown when a link is shared
export function pageMeta({ to, title, description, image, noindex, article }: {
  to: string; title: string; description: string; image?: string; noindex?: boolean; article?: { published: string; tags: string[] };
}): Metadata {
  const images = [{ url: image || "/og.png", width: 1200, height: 630, alt: title }];
  return {
    title, description,
    alternates: { canonical: to, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: {
      title, description, url: to, images, siteName: NAME_FA, locale: "fa_IR",
      ...(article ? { type: "article", publishedTime: article.published, tags: article.tags } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

export const PERSON_ID = `${SITE_URL}/#person`;

export const SITE_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person", "@id": PERSON_ID, name: PROFILE.name, alternateName: NAME_SPELLINGS,
      url: SITE_URL, image: `${SITE_URL}/og.png`, email: `mailto:${PROFILE.email}`,
      jobTitle: ["Senior Software Engineer", "Software Engineer", PROFILE.role, "برنامه‌نویس", "مهندس نرم‌افزار"],
      address: { "@type": "PostalAddress", addressLocality: "Tehran", addressCountry: "IR" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Islamic Azad University, Central Tehran Branch" },
      knowsAbout: ["برنامه‌نویسی", "مهندسی نرم‌افزار", "توسعه بک‌اند", "NestJS", "Node.js", "TypeScript", "React", "Next.js", "PostgreSQL", "Redis", "Docker", "Linux", "امنیت وب"],
      knowsLanguage: ["fa", "en"],
      worksFor: { "@type": "Organization", name: "Yara Intelligent Cybersecurity Solutions", alternateName: "امن افزار هوشمند یارا", url: "https://yarasec.com", sameAs: ["https://yarasec.ir"] },
      sameAs: Object.values(CHANNELS).map((c) => c.href),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: NAME_FA, alternateName: PROFILE.name, publisher: { "@id": PERSON_ID } },
  ],
};

/* "<" is escaped so that text from a post can never close the script tag */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

// only the home page is the profile page, and only it lists the work
export const HOME_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL, name: TITLE, mainEntity: { "@id": PERSON_ID } },
    {
      "@type": "ItemList", name: "Selected work",
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "CreativeWork", name: p.title, description: p.description, url: p.href, keywords: p.tags.join(", "), creator: { "@id": PERSON_ID } },
      })),
    },
  ],
};
