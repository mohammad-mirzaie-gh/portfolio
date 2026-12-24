import type { Metadata } from "next";
import Cover from "@/shared/Cover";
import { PROFILE, SITE_URL } from "@/data/profile";
import { NAME_FA, PERSON_ID, jsonLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { Footer, Nav } from "@/shared/Site";
import { getPosts, postHtml, words } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const slug = decodeURIComponent((await params).slug);
  return getPosts().find((p) => p.slug === slug);
};

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await find(props);
  return post ? pageMeta({
    to: `/blog/${post.slug}`, title: `${post.title} | ${post.lang === "fa" ? NAME_FA : PROFILE.name}`, description: post.summary,
    image: post.cover, noindex: post.noindex, article: { published: post.date, tags: post.tags },
  }) : {};
}

export default async function PostPage(props: Props) {
  const post = await find(props);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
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
        itemListElement: [["Home", SITE_URL], ["Blog", `${SITE_URL}/blog`], [post.title, url]]
          .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Nav />
      <main className="page article" id="top">
        <a className="back" href="/blog">← All posts</a>
        <Cover post={post} />
        <article dir={post.lang === "fa" ? "rtl" : "ltr"} lang={post.lang}>
          <small dir="ltr">{post.date} · {post.minutes} min read</small>
          <h1>{post.title}</h1>
          <div className="prose" dangerouslySetInnerHTML={{ __html: postHtml(post) }} />
        </article>
        {related.length > 0 && (
          <nav className="related" aria-label="More posts">
            <h2>Keep reading</h2>
            <ul>{related.map((p) => <li key={p.slug} dir="auto"><a href={`/blog/${p.slug}`}>{p.title}</a></li>)}</ul>
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
