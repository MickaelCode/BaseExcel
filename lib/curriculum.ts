import { categories } from "@/data/categories";
import { beginnerLessons } from "@/data/lessons/beginner";
import { intermediateLessons } from "@/data/lessons/intermediate";
import { advancedLessons } from "@/data/lessons/advanced";
import type {
  Category,
  CategorySlug,
  ExcelFunctionShortcut,
  Lesson,
  LessonLink,
  Level,
} from "@/data/types";

export const allCategories: Category[] = [...categories].sort(
  (a, b) => a.order - b.order
);

export const allLessons: Lesson[] = [
  ...beginnerLessons,
  ...intermediateLessons,
  ...advancedLessons,
].sort((a, b) => a.order - b.order);

export const excelCategories: Category[] = allCategories.filter(
  (category) => !category.isStandaloneSection
);

export const vbaCategory: Category = allCategories.find(
  (category) => category.slug === "vba"
)!;

export const excelFunctionShortcuts: ExcelFunctionShortcut[] = [
  { name: "SOMME", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "MOYENNE", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "MIN", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "MAX", href: "/cours-excel/formules/fonctions-courantes#exemple-ventes", category: "formules" },
  { name: "NB", href: "/cours-excel/formules/fonctions-courantes#nb-vs-nbval", category: "formules" },
  { name: "NBVAL", href: "/cours-excel/formules/fonctions-courantes#nb-vs-nbval", category: "formules" },
  { name: "SI", href: "/cours-excel/fonctions-logiques/fonction-si#syntaxe-si", category: "fonctions-logiques" },
  { name: "ET / OU", href: "/cours-excel/fonctions-logiques/fonction-si#combiner-et-ou", category: "fonctions-logiques" },
  { name: "SI.CONDITIONS", href: "/cours-excel/fonctions-logiques/fonction-si#plusieurs-paliers", category: "fonctions-logiques" },
  { name: "NB.SI", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#critere-unique", category: "fonctions-logiques" },
  { name: "NB.SI.ENS", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#criteres-multiples", category: "fonctions-logiques" },
  { name: "SOMME.SI", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#critere-unique", category: "fonctions-logiques" },
  { name: "SOMME.SI.ENS", href: "/cours-excel/fonctions-logiques/somme-si-nb-si#criteres-multiples", category: "fonctions-logiques" },
  { name: "SIERREUR", href: "/cours-excel/fonctions-logiques/gerer-erreurs-sierreur#utiliser-sierreur", category: "fonctions-logiques" },
  { name: "RECHERCHEV", href: "/cours-excel/fonctions-recherche/recherchev#syntaxe-recherchev", category: "fonctions-recherche" },
  { name: "INDEX", href: "/cours-excel/fonctions-recherche/index-equiv#role-deux-fonctions", category: "fonctions-recherche" },
  { name: "EQUIV", href: "/cours-excel/fonctions-recherche/index-equiv#role-deux-fonctions", category: "fonctions-recherche" },
  { name: "RECHERCHEX", href: "/cours-excel/fonctions-recherche/recherchex#syntaxe-recherchex", category: "fonctions-recherche" },
  { name: "SUPPRESPACE", href: "/cours-excel/texte-et-dates/fonctions-texte#nettoyer-casse-espaces", category: "texte-et-dates" },
  { name: "GAUCHE", href: "/cours-excel/texte-et-dates/fonctions-texte#extraire-caracteres", category: "texte-et-dates" },
  { name: "STXT", href: "/cours-excel/texte-et-dates/fonctions-texte#extraire-caracteres", category: "texte-et-dates" },
  { name: "DROITE", href: "/cours-excel/texte-et-dates/fonctions-texte#extraire-caracteres", category: "texte-et-dates" },
  { name: "AUJOURDHUI", href: "/cours-excel/texte-et-dates/dates-et-heures#calculs-dates", category: "texte-et-dates" },
  { name: "NB.JOURS.OUVRES", href: "/cours-excel/texte-et-dates/dates-et-heures#calculs-dates", category: "texte-et-dates" },
  { name: "SOUS.TOTAL", href: "/cours-excel/tableaux/tri-filtres-validation#filtres-efficaces", category: "tableaux" },
  { name: "UNIQUE", href: "/cours-excel/analyse-de-donnees/tableaux-dynamiques-filtre-unique#unique-et-trier", category: "analyse-de-donnees" },
  { name: "TRIER", href: "/cours-excel/analyse-de-donnees/tableaux-dynamiques-filtre-unique#unique-et-trier", category: "analyse-de-donnees" },
  { name: "FILTRE", href: "/cours-excel/analyse-de-donnees/tableaux-dynamiques-filtre-unique#fonction-filtre", category: "analyse-de-donnees" },
];

export function getCategoryHref(categoryOrSlug: Category | CategorySlug): string {
  const slug =
    typeof categoryOrSlug === "string" ? categoryOrSlug : categoryOrSlug.slug;
  if (slug === "vba") {
    return "/vba";
  }
  return `/cours-excel/${slug}`;
}

export function getLessonHref(lesson: Pick<Lesson, "category" | "slug">): string {
  if (lesson.category === "vba") {
    return `/vba/${lesson.slug}`;
  }
  return `/cours-excel/${lesson.category}/${lesson.slug}`;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return allCategories.find((category) => category.slug === slug);
}

export function getLessonsByCategory(categorySlug: CategorySlug): Lesson[] {
  return allLessons.filter((lesson) => lesson.category === categorySlug);
}

export function getLesson(categorySlug: string, lessonSlug: string): Lesson | undefined {
  return allLessons.find(
    (lesson) => lesson.category === categorySlug && lesson.slug === lessonSlug
  );
}

export function getFeaturedLessons(): Lesson[] {
  return allLessons.filter((lesson) => lesson.featured);
}

export function getAdjacentLessons(lesson: Lesson): {
  previous: LessonLink | null;
  next: LessonLink | null;
} {
  const index = allLessons.findIndex(
    (item) => item.category === lesson.category && item.slug === lesson.slug
  );

  if (index === -1) {
    return { previous: null, next: null };
  }

  const prevLesson = index > 0 ? allLessons[index - 1] : null;
  const nextLesson = index < allLessons.length - 1 ? allLessons[index + 1] : null;

  return {
    previous: prevLesson
      ? {
          title: prevLesson.title,
          href: getLessonHref(prevLesson),
          categoryTitle: getCategoryBySlug(prevLesson.category)?.shortTitle ?? "",
        }
      : null,
    next: nextLesson
      ? {
          title: nextLesson.title,
          href: getLessonHref(nextLesson),
          categoryTitle: getCategoryBySlug(nextLesson.category)?.shortTitle ?? "",
        }
      : null,
  };
}

export function getCategoriesByLevel(level: Level): Category[] {
  return allCategories.filter((category) => category.level === level);
}
