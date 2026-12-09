import type { MetadataRoute } from "next";

// Written once at build time (static export).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WOLO Tunisie",
    short_name: "WOLO",
    description: "Bureau d'études à Tunis : fibre optique, BIM, cartographie SIG et photogrammétrie.",
    start_url: "/fr",
    display: "standalone",
    background_color: "#150a24",
    theme_color: "#150a24",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
