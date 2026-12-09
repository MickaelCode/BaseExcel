import { allLessons, excelCategories } from "@/lib/curriculum";
import { OG_CONTENT_TYPE, OG_IMAGE_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Catalogue complet des cours Excel gratuits et illustrés — ExcelBase";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    badge: `${excelCategories.length} chapitres · ${allLessons.length} leçons`,
    title: "Catalogue complet des cours Excel gratuits",
    description:
      "Du premier tableau jusqu'aux fonctions avancées, graphiques, tableaux croisés dynamiques et macros VBA.",
    footerNote: "ExcelBase · Programme complet Microsoft Excel",
  });
}
