import Cover from "./Cover";
import type { Post } from "@/lib/blog";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug} className="reveal">
          <a className="post" href={`/blog/${p.slug}`}>
            <Cover post={p} />
            <span className="body" dir={p.lang === "fa" ? "rtl" : "ltr"} lang={p.lang}>
              <span className="chips-row">{p.tags.map((tag) => <span key={tag}>{tag}</span>)}</span>
              <h3>{p.title}</h3>
              <span className="sum">{p.summary}</span>
            </span>
            <span className="meta">
              <small>{p.date} · {p.minutes} min read</small>
              <b>Read →</b>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
