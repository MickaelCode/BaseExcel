import type { CategorySlug } from "@/data/types";
import type { ExcelDemoId } from "@/data/demo-types";
import { getExcelDemo } from "@/data/excel-demos";
import type { ExcelSheetData } from "@/data/demo-types";

export const categoryPreviewDemoMap: Record<CategorySlug, ExcelDemoId> = {
  bases: "bases-plage-a1-c5",
  formules: "formules-bon-commande-panier",
  "fonctions-logiques": "logique-si-et-ou",
  "fonctions-recherche": "recherche-recherchex-complet",
  "texte-et-dates": "texte-gauche-stxt-droite",
  tableaux: "tableaux-structure-tabventes",
  graphiques: "graphiques-histogramme-magasins",
  "analyse-de-donnees": "tcd-source-vers-synthese",
  vba: "vba-fonction-prixttc",
};

/**
 * Extrait une feuille compacte représentative pour une carte ou un aperçu de catégorie.
 */
export function getCompactSheetForDemo(id: ExcelDemoId): {
  sheet: ExcelSheetData;
  caption: string;
} {
  const demo = getExcelDemo(id);
  if (demo.kind === "sheet") {
    return { sheet: demo.sheet, caption: demo.caption };
  }
  if (demo.kind === "compare") {
    return { sheet: demo.rightSheet, caption: demo.caption };
  }
  return { sheet: demo.sourceSheet, caption: demo.caption };
}
