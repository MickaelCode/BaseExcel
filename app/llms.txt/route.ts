import { siteConfig } from "@/config/site";
import {
  allCategories,
  allLessons,
  excelFunctionShortcuts,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { getAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET(): Response {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- Site officiel : ${siteConfig.url}`,
    `- Langue : Français (fr-FR)`,
    `- Accès : 100 % gratuit, sans inscription`,
    `- Contenu : ${allCategories.length} chapitres et ${allLessons.length} leçons illustrées (Microsoft Excel & VBA)`,
    `- Version complète pour les IA : ${getAbsoluteUrl("/llms-full.txt")}`,
    `- Plan du site XML : ${getAbsoluteUrl("/sitemap.xml")}`,
    "",
    "## Pages principales",
    "",
    `- [Accueil — Cours Excel et VBA gratuits](${siteConfig.url}): Sommaire général, parcours débutant, cours VBA et index rapide des fonctions Excel.`,
    `- [Catalogue complet des cours Excel](${getAbsoluteUrl("/cours-excel")}): Vue d'ensemble de tous les chapitres classés par progression pédagogique.`,
    `- [Cours VBA Excel et Macros](${getAbsoluteUrl("/vba")}): Introduction à l'éditeur VBA, variables, conditions, boucles et fonctions personnalisées.`,
    "",
    "## Programme complet par chapitre",
    "",
  ];

  for (const category of allCategories) {
    const lessons = getLessonsByCategory(category.slug);
    lines.push(
      `### ${category.order}. ${category.title} (Niveau ${category.level})`,
      "",
      `- Rubrique : [${category.title}](${getAbsoluteUrl(getCategoryHref(category))}) — ${category.description}`
    );

    for (const lesson of lessons) {
      lines.push(
        `  - [${lesson.title}](${getAbsoluteUrl(getLessonHref(lesson))}): ${lesson.description}`
      );
    }
    lines.push("");
  }

  lines.push("## Fonctions Excel documentées", "");
  for (const fn of excelFunctionShortcuts) {
    lines.push(`- \`${fn.name}\` : ${getAbsoluteUrl(fn.href)}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
