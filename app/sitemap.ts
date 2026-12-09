import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  allCategories,
  allLessons,
  getCategoryHref,
  getLessonHref,
} from "@/lib/curriculum";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/cours-excel`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = allCategories.map(
    (category) => ({
      url: `${baseUrl}${getCategoryHref(category)}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const lessonRoutes: MetadataRoute.Sitemap = allLessons.map((lesson) => ({
    url: `${baseUrl}${getLessonHref(lesson)}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...lessonRoutes];
}
