import { getLesson, getLessonsByCategory, vbaCategory } from "@/lib/curriculum";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Leçon VBA Excel et Macros — ExcelBase";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getLessonsByCategory("vba").map((lesson) => ({
    slug: lesson.slug,
  }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson("vba", slug);

  if (!lesson) {
    return renderOgImage({
      title: "Cours VBA Excel",
      description: vbaCategory.description,
    });
  }

  return renderOgImage({
    badge: `VBA Excel · Niveau ${lesson.level}`,
    title: lesson.title,
    description: lesson.description,
    footerNote: `ExcelBase · ${vbaCategory.title}`,
  });
}
