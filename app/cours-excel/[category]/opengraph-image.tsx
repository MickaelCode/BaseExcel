import {
  excelCategories,
  getCategoryBySlug,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Rubrique de cours Excel — ExcelBase";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return excelCategories.map((category) => ({
    category: category.slug,
  }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return renderOgImage({
      title: "Cours Excel gratuits",
      description: "Apprenez Microsoft Excel pas à pas sur ExcelBase.",
    });
  }

  const lessonCount = getLessonsByCategory(category.slug).length;

  return renderOgImage({
    badge: `Chapitre ${category.order} · Niveau ${category.level}`,
    title: category.title,
    description: category.description,
    footerNote: `${lessonCount} leçons illustrées · Cours Excel gratuit`,
  });
}
