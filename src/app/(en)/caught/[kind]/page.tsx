import Caught, { caughtParams } from "@/views/Caught";

export const metadata = { title: "I see you…", robots: { index: false, follow: false } };
export const generateStaticParams = caughtParams;
export const dynamicParams = false;

export default function Page({ params }: { params: Promise<{ kind: string }> }) {
  return <Caught lang="en" params={params} />;
}
