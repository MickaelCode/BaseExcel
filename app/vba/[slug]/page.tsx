import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LessonView from "@/components/course/LessonView";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  getAdjacentLessons,
  getLesson,
  getLessonsByCategory,
  vbaCategory,
} from "@/lib/curriculum";
import { buildLessonJsonLd, buildPageMetadata } from "@/lib/seo";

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

  return buildPageMetadata({
    title: `${lesson.title} — VBA`,
    description: lesson.description,
    path: `/vba/${lesson.slug}`,
    type: "article",
    section: vbaCategory.title,
    ogImageAlt: `${lesson.title} — Cours VBA Excel sur ${siteConfig.name}`,
  });
}

export default async function VbaLessonPage({ params }: VbaLessonPageProps) {
  const { slug } = await params;
  const lesson = getLesson("vba", slug);

  if (!lesson) {
    notFound();
  }

  const { previous, next } = getAdjacentLessons(lesson);

  return (
    <>
      <JsonLd data={buildLessonJsonLd(lesson, vbaCategory)} />
      <LessonView
        lesson={lesson}
        category={vbaCategory}
        previous={previous}
        next={next}
      />
    </>
  );
}
