import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Category, Lesson } from "@/data/types";
import {
  allCategories,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { getLessonIllustrations } from "@/lib/illustrations";

export function getAbsoluteUrl(path: string): string {
  if (!path || path === "/") {
    return siteConfig.url;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}

export function buildAlternates(path: string): Metadata["alternates"] {
  const normalized = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  return {
    canonical: normalized,
    languages: {
      "fr-FR": normalized,
      "x-default": normalized,
    },
  };
}

function estimateLessonWordCount(lesson: Lesson): number {
  const parts: string[] = [lesson.title, lesson.description, lesson.intro];
  for (const section of lesson.sections) {
    parts.push(section.title);
    for (const block of section.blocks) {
      switch (block.type) {
        case "paragraph":
        case "subheading":
          parts.push(block.text);
          break;
        case "list":
        case "steps":
          if (block.type === "steps" && block.title) parts.push(block.title);
          parts.push(...block.items);
          break;
        case "table":
          if (block.caption) parts.push(block.caption);
          parts.push(...block.headers);
          for (const row of block.rows) parts.push(...row);
          break;
        case "illustration":
          parts.push(block.alt, block.caption);
          break;
        case "formula":
          parts.push(
            block.formula,
            block.label ?? "",
            block.syntax ?? "",
            block.explanation ?? "",
            block.commonMistake ?? ""
          );
          break;
        case "code":
          parts.push(block.code, block.label ?? "", block.result ?? "");
          break;
        case "callout":
          parts.push(block.title, block.text);
          break;
      }
    }
  }
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function buildGlobalJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": orgId,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        logo: {
          "@type": "ImageObject",
          url: getAbsoluteUrl("/icon.svg"),
        },
        knowsLanguage: siteConfig.languageTag,
        areaServed: ["FR", "BE", "CH", "CA", "LU"],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        name: siteConfig.name,
        alternateName: `${siteConfig.name} — Cours Excel et VBA gratuits`,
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
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: `${siteConfig.name} — Cours Excel et VBA gratuits`,
        description: siteConfig.description,
        inLanguage: siteConfig.languageTag,
        isPartOf: { "@id": siteId },
        about: { "@id": `${siteConfig.url}/#course` },
      },
      {
        "@type": "Course",
        "@id": `${siteConfig.url}/#course`,
        name: "Formation complète Microsoft Excel et VBA gratuite",
        description: siteConfig.description,
        url: getAbsoluteUrl("/cours-excel"),
        inLanguage: siteConfig.languageTag,
        isAccessibleForFree: true,
        educationalLevel: ["Débutant", "Intermédiaire", "Avancé"],
        teaches: allCategories.map((c) => c.title),
        provider: { "@id": orgId },
        hasPart: allCategories.map((category) => ({
          "@type": "Course",
          name: category.title,
          description: category.description,
          url: getAbsoluteUrl(getCategoryHref(category)),
          educationalLevel: category.level,
          isAccessibleForFree: true,
          inLanguage: siteConfig.languageTag,
        })),
      },
    ],
  };
}

export function buildCatalogJsonLd() {
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;
  const url = getAbsoluteUrl("/cours-excel");

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Accueil", path: "/" },
        { name: "Cours Excel", path: "/cours-excel" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Cours Excel gratuit — Catalogue complet",
        description:
          "Programme complet des cours Excel gratuits et illustrés : bases, bordures, formats, recopie incrémentée, formules, fonctions, tableaux, graphiques, TCD et VBA.",
        inLanguage: siteConfig.languageTag,
        isPartOf: { "@id": siteId },
        mainEntity: {
          "@type": "ItemList",
          name: "Chapitres du cours Excel et VBA",
          numberOfItems: allCategories.length,
          itemListElement: allCategories.map((category, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: category.title,
            description: category.description,
            url: getAbsoluteUrl(getCategoryHref(category)),
          })),
        },
      },
      {
        "@type": "Course",
        name: "Cours Excel gratuit et illustré",
        description: siteConfig.description,
        url,
        inLanguage: siteConfig.languageTag,
        isAccessibleForFree: true,
        educationalLevel: ["Débutant", "Intermédiaire", "Avancé"],
        provider: { "@id": orgId },
        syllabusSections: allCategories.map((category) => ({
          "@type": "Syllabus",
          name: category.title,
          description: category.description,
        })),
      },
    ],
  };
}

export function buildCategoryJsonLd(category: Category, lessons: Lesson[]) {
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;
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
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: category.title,
        description: category.description,
        inLanguage: siteConfig.languageTag,
        isPartOf: { "@id": siteId },
        mainEntity: {
          "@type": "ItemList",
          name: `Leçons : ${category.title}`,
          numberOfItems: lessons.length,
          itemListElement: lessons.map((lesson, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: lesson.title,
            description: lesson.description,
            url: getAbsoluteUrl(getLessonHref(lesson)),
          })),
        },
      },
      {
        "@type": "Course",
        name: category.title,
        description: category.intro,
        url,
        inLanguage: siteConfig.languageTag,
        isAccessibleForFree: true,
        educationalLevel: category.level,
        provider: { "@id": orgId },
        teaches: lessons.map((lesson) => lesson.title),
      },
    ],
  };
}

export function buildLessonJsonLd(lesson: Lesson, category: Category) {
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;
  const categoryPath = getCategoryHref(category);
  const lessonPath = getLessonHref(lesson);
  const url = getAbsoluteUrl(lessonPath);
  const wordCount = estimateLessonWordCount(lesson);
  const readMinutes = Math.max(3, Math.round(wordCount / 180));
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

  const imageObjects =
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
            description: lesson.title,
          },
        ];

  const stepItems = lesson.sections.flatMap((section) =>
    section.blocks
      .filter((b): b is Extract<typeof b, { type: "steps" }> => b.type === "steps")
      .flatMap((stepsBlock) =>
        stepsBlock.items.map((text) => ({
          sectionTitle: stepsBlock.title ?? section.title,
          text: text.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1"),
        }))
      )
  );

  const graph: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd(breadcrumbs),
    {
      "@type": ["TechArticle", "LearningResource"],
      "@id": `${url}#article`,
      headline: lesson.title,
      name: lesson.title,
      description: lesson.description,
      abstract: lesson.intro.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1"),
      url,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      isPartOf: { "@id": siteId },
      inLanguage: siteConfig.languageTag,
      isAccessibleForFree: true,
      learningResourceType: "Cours illustré",
      educationalLevel: lesson.level,
      educationalUse: "Auto-formation",
      proficiencyLevel: lesson.level,
      articleSection: category.title,
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Microsoft Excel",
          applicationCategory: "SpreadsheetApplication",
        },
        ...(category.slug === "vba"
          ? [{ "@type": "ComputerLanguage", name: "Visual Basic for Applications (VBA)" }]
          : []),
      ],
      teaches: lesson.sections.map((section) => section.title),
      wordCount,
      timeRequired: `PT${readMinutes}M`,
      datePublished: siteConfig.lastUpdated,
      dateModified: siteConfig.lastUpdated,
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      image: imageObjects,
    },
  ];

  if (stepItems.length > 0) {
    graph.push({
      "@type": "HowTo",
      name: lesson.title,
      description: lesson.description,
      inLanguage: siteConfig.languageTag,
      totalTime: `PT${readMinutes}M`,
      tool: [
        {
          "@type": "HowToTool",
          name: "Microsoft Excel",
        },
      ],
      step: stepItems.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.sectionTitle,
        text: step.text,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildLessonKeywords(lesson: Lesson, category: Category): string[] {
  const base = [
    lesson.title,
    category.title,
    category.slug === "vba" ? "VBA Excel" : "cours Excel",
    `Excel ${lesson.level.toLowerCase()}`,
    "tutoriel Excel gratuit",
    siteConfig.name,
  ];
  return Array.from(new Set(base));
}

export function getAllCategoryLessonCounts() {
  return allCategories.map((category) => ({
    category,
    lessons: getLessonsByCategory(category.slug),
  }));
}
