const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://excelbase.fr";

const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "ExcelBase",
  tagline: "Cours gratuits et illustrés sur Microsoft Excel et VBA",
  description:
    "Cours écrits, illustrés et progressifs pour apprendre Microsoft Excel et VBA : bases, bordures, formats, recopie incrémentée, formules, fonctions, graphiques, tableaux croisés dynamiques et macros.",
  url: normalizedSiteUrl,
  locale: "fr_FR",
  language: "fr",
  navigation: [
    { href: "/cours-excel", label: "Cours Excel" },
    { href: "/cours-excel/bases", label: "Bases" },
    { href: "/cours-excel/formules", label: "Formules" },
    { href: "/cours-excel/fonctions-logiques", label: "Fonctions" },
    { href: "/cours-excel/tableaux", label: "Tableaux" },
    { href: "/cours-excel/analyse-de-donnees", label: "TCD & Analyse" },
    { href: "/vba", label: "Cours VBA" },
  ],
} as const;
