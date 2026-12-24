import Document from "@/views/Document";
export { siteMetadata as metadata, siteViewport as viewport } from "@/views/Document";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
