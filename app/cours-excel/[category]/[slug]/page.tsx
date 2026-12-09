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
import {
  buildAlternates,
  buildLessonJsonLd,
  buildLessonKeywords,
} from "@/lib/seo";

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

  const path = `/cours-excel/${lesson.category}/${lesson.slug}`;
  const keywords = buildLessonKeywords(lesson, category);

  return {
    title: lesson.title,
    description: lesson.description,
    keywords,
    alternates: buildAlternates(path),
    openGraph: {
      title: lesson.title,
      description: lesson.description,
      type: "article",
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      section: category.title,
      tags: keywords,
      publishedTime: siteConfig.lastUpdated,
      modifiedTime: siteConfig.lastUpdated,
      authors: [siteConfig.author],
    },
    twitter: {
      card: "summary_large_image",
      title: lesson.title,
      description: lesson.description,
    },
  };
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
