import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stadiumos.ai";

const routes = [
  "",
  "/about",
  "/dashboard",
  "/ai-assistant",
  "/crowd-intelligence",
  "/navigation",
  "/transportation",
  "/sustainability",
  "/accessibility",
  "/emergency",
  "/settings",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "daily",
    priority: route === "" ? 1 : 0.7,
  }));
}
