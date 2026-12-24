import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Grump from "@/shared/Grump";
import { THREATS, type Threat } from "@/lib/threats";

export const metadata: Metadata = { title: "I see you…", robots: { index: false, follow: false } };
export const generateStaticParams = () => Object.keys(THREATS).map((kind) => ({ kind }));
export const dynamicParams = false;

export default async function Caught({ params }: { params: Promise<{ kind: string }> }) {
  if (!THREATS[(await params).kind as Threat]) notFound();
  return (
    <main className="caught">
      <Grump />
      <a href="/">Take me back</a>
    </main>
  );
}
