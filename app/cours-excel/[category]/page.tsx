import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView from "@/components/course/CategoryView";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  excelCategories,
  getCategoryBySlug,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { buildAlternates, buildCategoryJsonLd } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return excelCategories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category || category.isStandaloneSection) {
    return {};
  }

  const title = `${category.title} — Cours Excel`;
  const path = `/cours-excel/${category.slug}`;

  return {
    title,
    description: category.description,
    keywords: [
      category.title,
      `${category.shortTitle} Excel`,
      `cours Excel ${category.level.toLowerCase()}`,
      "cours Excel gratuit",
      siteConfig.name,
    ],
    alternates: buildAlternates(path),
    openGraph: {
      title,
      description: category.description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: category.description,
    },
  };
}

export default async function ExcelCategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category || category.isStandaloneSection) {
    notFound();
  }

  const lessons = getLessonsByCategory(category.slug);

  if (lessons.length === 0) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildCategoryJsonLd(category, lessons)} />
      <CategoryView category={category} lessons={lessons} />
    </>
  );
}
