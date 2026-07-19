import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "StadiumOS AI — Smart Stadium Operations Platform",
    short_name: "StadiumOS AI",
    description:
      "GenAI-powered operations intelligence platform for FIFA World Cup 2026 stadiums.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#020617",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
