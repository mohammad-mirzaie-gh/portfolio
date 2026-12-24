import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "محمد میرزایی — Mohammad Mirzaie", short_name: "Mirzaie",
    start_url: "/", display: "standalone", background_color: "#050b14", theme_color: "#050b14",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
