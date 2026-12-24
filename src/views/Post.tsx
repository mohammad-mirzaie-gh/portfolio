import type { Metadata } from "next";
import Cover from "@/shared/Cover";
import { PROFILE, SITE_URL } from "@/data/profile";
import { NAME_FA, PERSON_ID, jsonLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Footer, Nav } from "@/shared/Site";
import { getPosts, postHtml, words } from "@/lib/blog";
import { digits, local, translator, type Lang } from "@/i18n";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const slug = decodeURIComponent((await params).slug);
  return getPosts().find((p) => p.slug === slug);
};

export const postParams = () => getPosts().map((p) => ({ slug: p.slug }));

// a post has one language, so it has one canonical address whichever site it is read on
const address = (post: { lang: string; slug: string }) => local(post.lang === "fa" ? "fa" : "en", `/blog/${post.slug}`);

export async function postMetadata(props: Props): Promise<Metadata> {
  const post = await find(props);
  return post ? pageMeta({
    to: address(post), lang: post.lang === "fa" ? "fa" : "en", title: `${post.title} | ${post.lang === "fa" ? NAME_FA : PROFILE.name}`, description: post.summary,
    image: post.cover, noindex: post.noindex, article: { published: post.date, tags: post.tags },
  }) : {};
}

export default async function Post({ lang, ...props }: Props & { lang: Lang }) {
  const t = translator(lang);
  const post = await find(props);
  if (!post) notFound();
  const url = `${SITE_URL}${address(post)}`;
  // other posts that share a tag come first
  const shared = (tags: string[]) => tags.filter((t) => post.tags.includes(t)).length;
  const related = getPosts().filter((p) => p.slug !== post.slug && !p.noindex).sort((a, b) => shared(b.tags) - shared(a.tags)).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", headline: post.title, description: post.summary, datePublished: post.date, dateModified: post.updated,
        inLanguage: post.lang === "fa" ? "fa-IR" : "en", keywords: post.tags.join(", "), url, mainEntityOfPage: url,
        image: `${SITE_URL}${post.cover || "/og.png"}`, wordCount: words(post.body),
        author: { "@type": "Person", "@id": PERSON_ID, name: NAME_FA }, publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [[t("Home"), `${SITE_URL}${local(lang, "/")}`], [t("Blog"), `${SITE_URL}${local(lang, "/blog")}`], [post.title, url]]
          .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Nav lang={lang} path={`/blog/${post.slug}`} />
      <main className="page article" id="top">
        <a className="back" href={local(lang, "/blog")}>{t("← All posts")}</a>
        <Cover post={post} />
        <article dir={post.lang === "fa" ? "rtl" : "ltr"} lang={post.lang}>
          <small>{post.date} · {digits(lang, post.minutes)} {t("min read")}</small>
          <h1>{post.title}</h1>
          <div className="prose" dangerouslySetInnerHTML={{ __html: postHtml(post) }} />
        </article>
        {related.length > 0 && (
          <nav className="related" aria-label={t("More posts")}>
            <h2>{t("Keep reading")}</h2>
            <ul>{related.map((p) => <li key={p.slug} dir="auto"><a href={local(lang, `/blog/${p.slug}`)}>{p.title}</a></li>)}</ul>
          </nav>
        )}
      </main>
      <Footer lang={lang} />
    </>
  );
}
