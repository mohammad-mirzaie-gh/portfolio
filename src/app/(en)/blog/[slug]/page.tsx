import Post, { postMetadata, postParams } from "@/views/Post";

export const generateStaticParams = postParams;
export const generateMetadata = postMetadata;

export default function Page(props: { params: Promise<{ slug: string }> }) {
  return <Post lang="en" {...props} />;
}
