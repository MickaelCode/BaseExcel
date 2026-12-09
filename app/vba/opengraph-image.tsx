import { getLessonsByCategory, vbaCategory } from "@/lib/curriculum";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Cours VBA Excel et Macros gratuits — ExcelBase";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  const lessonCount = getLessonsByCategory("vba").length;

  return renderOgImage({
    badge: `Automatisation · Niveau ${vbaCategory.level}`,
    title: "Cours VBA Excel et Macros",
    description: vbaCategory.description,
    footerNote: `${lessonCount} leçons illustrées · Macros, Boucles, Conditions & Fonctions`,
  });
}
