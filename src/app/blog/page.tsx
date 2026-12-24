import { pageMeta } from "@/lib/seo";
import PostList from "@/shared/PostList";
import { Footer, Nav } from "@/shared/Site";
import { getPosts } from "@/lib/blog";

export const metadata = pageMeta({
  to: "/blog",
  title: "بلاگ برنامه‌نویسی و مهندسی نرم‌افزار | محمد میرزایی",
  description: "یادداشت‌های محمد میرزایی دربارهٔ برنامه‌نویسی، مهندسی نرم‌افزار، NestJS، Node.js، پایگاه داده و امنیت وب.",
  // a list with only sample posts is not worth a search result
  noindex: !getPosts().some((p) => !p.noindex),
});

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <Nav />
      <main className="wrap page" id="top">
        <header className="head"><p className="eyebrow">Blog</p><h1>Notes from <em>the back end.</em></h1></header>
        {posts.length ? <PostList posts={posts} /> : <p>No posts yet.</p>}
      </main>
      <Footer />
    </>
  );
}
