import BlogIndex from "@/views/BlogIndex";
import { blogMeta } from "@/lib/seo";
import { getPosts } from "@/lib/blog";

// a list with only sample posts is not worth a search result
export const metadata = blogMeta("en", !getPosts().some((p) => !p.noindex));

export default function Page() {
  return <BlogIndex lang="en" />;
}
