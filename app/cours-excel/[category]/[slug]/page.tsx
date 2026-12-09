import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/course/LessonView";
import {
  allLessons,
  getAdjacentLessons,
  getCategoryBySlug,
  getLesson,
} from "@/lib/curriculum";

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

  if (!lesson || lesson.category === "vba") {
    return {};
  }

  return {
    title: lesson.title,
    description: lesson.description,
    alternates: {
      canonical: `/cours-excel/${lesson.category}/${lesson.slug}`,
    },
    openGraph: {
      title: lesson.title,
      description: lesson.description,
      type: "article",
      url: `/cours-excel/${lesson.category}/${lesson.slug}`,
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
    <LessonView
      lesson={lesson}
      category={category}
      previous={previous}
      next={next}
    />
  );
}
