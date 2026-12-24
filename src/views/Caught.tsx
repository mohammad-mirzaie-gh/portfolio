import { notFound } from "next/navigation";
import Grump from "@/shared/Grump";
import { THREATS, type Threat } from "@/lib/threats";
import { local, translator, type Lang } from "@/i18n";

export const caughtParams = () => Object.keys(THREATS).map((kind) => ({ kind }));

export default async function Caught({ lang, params }: { lang: Lang; params: Promise<{ kind: string }> }) {
  if (!THREATS[(await params).kind as Threat]) notFound();
  return (
    <main className="caught">
      <Grump />
      <a href={local(lang, "/")}>{translator(lang)("Take me back")}</a>
    </main>
  );
}
