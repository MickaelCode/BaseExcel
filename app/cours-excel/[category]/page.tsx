import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView from "@/components/course/CategoryView";
import {
  excelCategories,
  getCategoryBySlug,
  getLessonsByCategory,
} from "@/lib/curriculum";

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

  return {
    title: `${category.title} — Cours Excel`,
    description: category.description,
    alternates: {
      canonical: `/cours-excel/${category.slug}`,
    },
    openGraph: {
      title: `${category.title} — Cours Excel`,
      description: category.description,
      url: `/cours-excel/${category.slug}`,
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

  return <CategoryView category={category} lessons={lessons} />;
}
