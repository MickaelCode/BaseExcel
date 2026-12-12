import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Category, Lesson } from "@/data/types";
import {
  allCategories,
  getCategoryHref,
  getLessonHref,
} from "@/lib/curriculum";
import { getLessonIllustrations } from "@/lib/illustrations";

export function getAbsoluteUrl(path: string): string {
  if (!path || path === "/") {
    return siteConfig.url;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized.replace(/\/+$/, "")}`;
}

export function buildCanonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.replace(/\/+$/, "");
}

interface PageMetadataOptions {
  title: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  ogImagePath?: string;
  ogImageAlt: string;
  section?: string;
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = "website",
  ogImagePath,
  ogImageAlt,
  section,
}: PageMetadataOptions): Metadata {
  const canonicalPath = buildCanonicalPath(path);
  const absoluteUrl = getAbsoluteUrl(canonicalPath);
  const resolvedOgImagePath =
    ogImagePath ??
    (canonicalPath === "/"
      ? "/opengraph-image"
      : `${canonicalPath}/opengraph-image`);
  const absoluteOgImageUrl = getAbsoluteUrl(resolvedOgImagePath);
  const socialTitle = absoluteTitle ?? `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: absoluteUrl,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: absoluteUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(type === "article" && section ? { section } : {}),
      images: [
        {
          url: absoluteOgImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: absoluteOgImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export function buildGlobalJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        logo: {
          "@type": "ImageObject",
          url: getAbsoluteUrl("/icon.svg"),
        },
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: siteConfig.languageTag,
        publisher: {
          "@id": orgId,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path?: string }>
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: getAbsoluteUrl(item.path) } : {}),
    })),
  };
}

export function buildHomeJsonLd() {
  const siteId = `${siteConfig.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: `Excel : cours, formules et tutoriels pratiques | ${siteConfig.name}`,
        description: siteConfig.description,
        inLanguage: siteConfig.languageTag,
        isPartOf: { "@id": siteId },
      },
      {
        "@type": "ItemList",
        name: "Rubriques des cours Excel et VBA",
        numberOfItems: allCategories.length,
        itemListElement: allCategories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.title,
          description: category.description,
          url: getAbsoluteUrl(getCategoryHref(category)),
        })),
      },
    ],
  };
}

export function buildCatalogJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const url = getAbsoluteUrl("/cours-excel");

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Accueil", path: "/" },
        { name: "Cours Excel", path: "/cours-excel" },
      ]),
      {
        "@type": "Course",
        name: "Cours Excel gratuit — Programme complet",
        description:
          "Programme complet des cours Excel gratuits et illustrés : bases, bordures, formats, recopie incrémentée, formules, fonctions, tableaux, graphiques, TCD et VBA.",
        url,
        inLanguage: siteConfig.languageTag,
        isAccessibleForFree: true,
        provider: { "@id": orgId },
      },
    ],
  };
}

export function buildCategoryJsonLd(category: Category, lessons: Lesson[]) {
  const orgId = `${siteConfig.url}/#organization`;
  const path = getCategoryHref(category);
  const url = getAbsoluteUrl(path);

  const breadcrumbs = category.isStandaloneSection
    ? [
        { name: "Accueil", path: "/" },
        { name: category.title, path },
      ]
    : [
        { name: "Accueil", path: "/" },
        { name: "Cours Excel", path: "/cours-excel" },
        { name: category.title, path },
      ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd(breadcrumbs),
      {
        "@type": "Course",
        name: category.title,
        description: category.description,
        url,
        inLanguage: siteConfig.languageTag,
        isAccessibleForFree: true,
        educationalLevel: category.level,
        provider: { "@id": orgId },
      },
      {
        "@type": "ItemList",
        name: `Leçons : ${category.title}`,
        numberOfItems: lessons.length,
        itemListElement: lessons.map((lesson, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: lesson.title,
          url: getAbsoluteUrl(getLessonHref(lesson)),
        })),
      },
    ],
  };
}

export function buildLessonJsonLd(lesson: Lesson, category: Category) {
  const orgId = `${siteConfig.url}/#organization`;
  const categoryPath = getCategoryHref(category);
  const lessonPath = getLessonHref(lesson);
  const url = getAbsoluteUrl(lessonPath);
  const illustrations = getLessonIllustrations(lesson);

  const breadcrumbs = category.isStandaloneSection
    ? [
        { name: "Accueil", path: "/" },
        { name: category.title, path: categoryPath },
        { name: lesson.title, path: lessonPath },
      ]
    : [
        { name: "Accueil", path: "/" },
        { name: "Cours Excel", path: "/cours-excel" },
        { name: category.title, path: categoryPath },
        { name: lesson.title, path: lessonPath },
      ];

  const primaryImage =
    illustrations.length > 0
      ? illustrations.map((img) => ({
          "@type": "ImageObject",
          url: getAbsoluteUrl(img.src),
          width: img.width,
          height: img.height,
          caption: img.caption,
          description: img.alt,
        }))
      : [
          {
            "@type": "ImageObject",
            url: getAbsoluteUrl(`${lessonPath}/opengraph-image`),
            width: 1200,
            height: 630,
            description: `${lesson.title} — ${siteConfig.name}`,
          },
        ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd(breadcrumbs),
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: lesson.title,
        description: lesson.description,
        url,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        inLanguage: siteConfig.languageTag,
        articleSection: category.title,
        proficiencyLevel: lesson.level,
        author: { "@id": orgId },
        publisher: { "@id": orgId },
        image: primaryImage,
      },
    ],
  };
}
