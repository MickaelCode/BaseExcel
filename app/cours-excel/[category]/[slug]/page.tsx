import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/course/LessonView";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  allLessons,
  getAdjacentLessons,
  getCategoryBySlug,
  getLesson,
} from "@/lib/curriculum";
import { buildLessonJsonLd, buildPageMetadata } from "@/lib/seo";

interface LessonPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return allLessons
    .filter((lesson) => lesson.category !== "vba")
    .map((lesson) => ({
      category: lesson.category,
      slug: lesson.slug,
    }));
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const lesson = getLesson(categorySlug, slug);
  const category = getCategoryBySlug(categorySlug);

  if (!lesson || !category || lesson.category === "vba") {
    return {};
  }

  return buildPageMetadata({
    title: lesson.title,
    description: lesson.description,
    path: `/cours-excel/${lesson.category}/${lesson.slug}`,
    type: "article",
    section: category.title,
    ogImageAlt: `${lesson.title} (${category.title}) — ${siteConfig.name}`,
  });
}

export default async function ExcelLessonPage({ params }: LessonPageProps) {
  const { category: categorySlug, slug } = await params;
  const lesson = getLesson(categorySlug, slug);
  const category = getCategoryBySlug(categorySlug);

  if (!lesson || !category || category.isStandaloneSection) {
    notFound();
  }

  const { previous, next } = getAdjacentLessons(lesson);

  return (
    <>
      <JsonLd data={buildLessonJsonLd(lesson, category)} />
      <LessonView
        lesson={lesson}
        category={category}
        previous={previous}
        next={next}
      />
    </>
  );
}
