import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { menCategories } from "@/features/collections/data/categories";

const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/men", priority: 0.9, changeFrequency: "weekly" },
  { path: "/new-arrivals", priority: 0.8, changeFrequency: "weekly" },
  { path: "/best-sellers", priority: 0.8, changeFrequency: "weekly" },
  { path: "/collections", priority: 0.8, changeFrequency: "monthly" },
  ...menCategories.map((category) => ({
    path: `/men/${category.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  })),
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
