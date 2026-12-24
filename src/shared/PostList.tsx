import Cover from "./Cover";
import type { Post } from "@/lib/blog";
import { digits, local, translator, type Lang } from "@/i18n";

export default function PostList({ posts, lang = "en" }: { posts: Post[]; lang?: Lang }) {
  const t = translator(lang);
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug} className="reveal">
          <a className="post" href={local(lang, `/blog/${p.slug}`)}>
            <Cover post={p} />
            <span className="body" dir={p.lang === "fa" ? "rtl" : "ltr"} lang={p.lang}>
              <span className="chips-row">{p.tags.map((tag) => <span key={tag}>{tag}</span>)}</span>
              <h3>{p.title}</h3>
              <span className="sum">{p.summary}</span>
            </span>
            <span className="meta">
              <small>{p.date} · {digits(lang, p.minutes)} {t("min read")}</small>
              <b>{t("Read →")}</b>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
