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
  const lastModified = new Date(siteConfig.lastUpdated);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [getAbsoluteUrl("/opengraph-image")],
      alternates: {
        languages: {
          "fr-FR": siteConfig.url,
        },
      },
    },
    {
      url: getAbsoluteUrl("/cours-excel"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [getAbsoluteUrl("/cours-excel/opengraph-image")],
      alternates: {
        languages: {
          "fr-FR": getAbsoluteUrl("/cours-excel"),
        },
      },
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = allCategories.map(
    (category) => {
      const path = getCategoryHref(category);
      const url = getAbsoluteUrl(path);
      return {
        url,
        lastModified,
        changeFrequency: "monthly",
        priority: category.slug === "vba" ? 0.9 : 0.85,
        images: [getAbsoluteUrl(`${path}/opengraph-image`)],
        alternates: {
          languages: {
            "fr-FR": url,
          },
        },
      };
    }
  );

  const lessonRoutes: MetadataRoute.Sitemap = allLessons.map((lesson) => {
    const path = getLessonHref(lesson);
    const url = getAbsoluteUrl(path);
    const lessonImages = getLessonIllustrations(lesson).map((img) =>
      getAbsoluteUrl(img.src)
    );
    const images = [
      ...lessonImages,
      getAbsoluteUrl(`${path}/opengraph-image`),
    ];

    return {
      url,
      lastModified,
      changeFrequency: "monthly",
      priority: lesson.featured ? 0.8 : 0.75,
      images,
      alternates: {
        languages: {
          "fr-FR": url,
        },
      },
    };
  });

  return [...staticRoutes, ...categoryRoutes, ...lessonRoutes];
}
