const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://excelbase.fr";

const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "ExcelBase",
  tagline: "Cours gratuits et illustrés sur Microsoft Excel et VBA",
  description:
    "Apprenez Microsoft Excel et VBA gratuitement avec des cours pratiques, des formules expliquées, des feuilles de calcul d'exemple, des graphiques, des tableaux croisés dynamiques et des macros.",
  url: normalizedSiteUrl,
  host: new URL(normalizedSiteUrl).host,
  locale: "fr_FR",
  language: "fr",
  languageTag: "fr-FR",
  author: "ExcelBase",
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
