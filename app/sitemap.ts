import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  allCategories,
  allLessons,
  getCategoryHref,
  getLessonHref,
} from "@/lib/curriculum";
import { getLessonIllustrations } from "@/lib/illustrations";
import { getAbsoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url },
    { url: getAbsoluteUrl("/cours-excel") },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = allCategories.map(
    (category) => ({
      url: getAbsoluteUrl(getCategoryHref(category)),
    })
  );

  const lessonRoutes: MetadataRoute.Sitemap = allLessons.map((lesson) => {
    const url = getAbsoluteUrl(getLessonHref(lesson));
    const lessonImages = getLessonIllustrations(lesson).map((img) =>
      getAbsoluteUrl(img.src)
    );

    return lessonImages.length > 0 ? { url, images: lessonImages } : { url };
  });

  return [...staticRoutes, ...categoryRoutes, ...lessonRoutes];
}
