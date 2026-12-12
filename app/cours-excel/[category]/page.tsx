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
import { buildCategoryJsonLd, buildPageMetadata } from "@/lib/seo";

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

  return buildPageMetadata({
    title: `${category.title} — Cours Excel`,
    description: category.description,
    path: `/cours-excel/${category.slug}`,
    ogImageAlt: `${category.title} — Cours Excel gratuit sur ${siteConfig.name}`,
  });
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
