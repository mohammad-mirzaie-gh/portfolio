import PostList from "@/shared/PostList";
import { Footer, Nav } from "@/shared/Site";
import { getPosts } from "@/lib/blog";
import Title from "@/i18n/Title";
import { translator, type Lang } from "@/i18n";

export default function BlogIndex({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const posts = getPosts();
  return (
    <>
      <Nav lang={lang} path="/blog" />
      <main className="wrap page" id="top">
        <header className="head"><p className="eyebrow">{t("Blog")}</p><h1><Title lang={lang} plain="Notes from" accent="the back end." /></h1></header>
        {posts.length ? <PostList posts={posts} lang={lang} /> : <p>{t("No posts yet.")}</p>}
      </main>
      <Footer lang={lang} />
    </>
  );
}
