import { allLessons, getCategoryBySlug, getLesson } from "@/lib/curriculum";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Leçon illustrée Microsoft Excel — ExcelBase";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return allLessons
    .filter((lesson) => lesson.category !== "vba")
    .map((lesson) => ({
      category: lesson.category,
      slug: lesson.slug,
    }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const lesson = getLesson(categorySlug, slug);
  const category = getCategoryBySlug(categorySlug);

  if (!lesson || !category) {
    return renderOgImage({
      title: "Cours Excel gratuit",
      description: "Leçons illustrées et exercices concrets sur Microsoft Excel.",
    });
  }

  return renderOgImage({
    badge: `${category.shortTitle} · Niveau ${lesson.level}`,
    title: lesson.title,
    description: lesson.description,
    footerNote: `ExcelBase · ${category.title}`,
  });
}
