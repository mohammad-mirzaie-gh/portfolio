import type { Metadata } from "next";
import Lost from "@/shared/Lost";

export const metadata: Metadata = { title: "404 — Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Lost>
      <p className="code">404</p>
      <h1>This page is lost in the dark.</h1>
      <p>It may have moved, or it never existed. Follow the light back.</p>
      <div className="actions">
        <a className="btn solid" href="/">Go home</a>
        <a className="btn" href="/blog">Read the blog</a>
      </div>
    </Lost>
  );
}
