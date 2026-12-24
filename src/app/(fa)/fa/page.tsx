import Home from "@/views/Home";
import { homeMeta } from "@/lib/seo";

export const metadata = homeMeta("fa");

export default function Page() {
  return <Home lang="fa" />;
}
