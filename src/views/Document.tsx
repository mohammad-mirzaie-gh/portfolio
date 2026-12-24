import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/data/profile";
import { DESCRIPTION, KEYWORDS, NAME_FA, SITE_GRAPH, TITLE, jsonLd } from "@/lib/seo";
import { LangProvider } from "@/i18n/client";
import type { Lang } from "@/i18n";
import "../app/style.css";

const sans = localFont({ src: "../app/fonts/Archivo-Variable.woff2", variable: "--sans", weight: "100 900", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
const persian = localFont({ src: "../app/fonts/Vazirmatn.woff2", variable: "--fa", weight: "100 900", preload: false });
const mono = localFont({ src: [{ path: "../app/fonts/IBMPlexMono-Regular.woff2", weight: "400" }, { path: "../app/fonts/IBMPlexMono-Medium.woff2", weight: "500" }], variable: "--mono" });

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: NAME_FA,
  authors: [{ name: NAME_FA, url: SITE_URL }],
  creator: NAME_FA,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const siteViewport: Viewport = { themeColor: "#050b14", colorScheme: "dark" };

export default function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} className={`${sans.variable} ${mono.variable} ${persian.variable}`} style={{ "--latin": sans.style.fontFamily } as React.CSSProperties}>
      <body>
        <noscript><style>{".intro-veil{display:none}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(SITE_GRAPH)} />
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
