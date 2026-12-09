import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/course/LessonView";
import {
  getAdjacentLessons,
  getLesson,
  getLessonsByCategory,
  vbaCategory,
} from "@/lib/curriculum";

interface VbaLessonPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getLessonsByCategory("vba").map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: VbaLessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson("vba", slug);

  if (!lesson) {
    return {};
  }

  return {
    title: `${lesson.title} — VBA`,
    description: lesson.description,
    alternates: {
      canonical: `/vba/${lesson.slug}`,
    },
    openGraph: {
      title: `${lesson.title} — VBA`,
      description: lesson.description,
      type: "article",
      url: `/vba/${lesson.slug}`,
    },
  };
}

export default async function VbaLessonPage({ params }: VbaLessonPageProps) {
  const { slug } = await params;
  const lesson = getLesson("vba", slug);

  if (!lesson) {
    notFound();
  }

  const { previous, next } = getAdjacentLessons(lesson);

  return (
    <LessonView
      lesson={lesson}
      category={vbaCategory}
      previous={previous}
      next={next}
    />
  );
}
