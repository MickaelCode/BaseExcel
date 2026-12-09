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
import {
  buildAlternates,
  buildLessonJsonLd,
  buildLessonKeywords,
} from "@/lib/seo";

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

  const title = `${lesson.title} — VBA`;
  const path = `/vba/${lesson.slug}`;
  const keywords = buildLessonKeywords(lesson, vbaCategory);

  return {
    title,
    description: lesson.description,
    keywords,
    alternates: buildAlternates(path),
    openGraph: {
      title,
      description: lesson.description,
      type: "article",
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      section: vbaCategory.title,
      tags: keywords,
      publishedTime: siteConfig.lastUpdated,
      modifiedTime: siteConfig.lastUpdated,
      authors: [siteConfig.author],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: lesson.description,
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
