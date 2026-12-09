import Link from "next/link";
import type { CategorySlug } from "@/data/types";
import {
  excelCategories,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
} from "@/lib/curriculum";
import { cn } from "@/lib/utils";

interface CourseSidebarProps {
  mode: "excel" | "vba";
  activeCategory?: CategorySlug;
  activeLessonSlug?: string;
}

export default function CourseSidebar({
  mode,
  activeCategory,
  activeLessonSlug,
}: CourseSidebarProps) {
  const vbaLessons = getLessonsByCategory("vba");

  return (
    <aside
      aria-label={mode === "vba" ? "Sommaire des cours VBA" : "Sommaire des cours Excel"}
      className="space-y-5"
    >
      {mode === "excel" ? (
        <>
          <div className="border border-excel-border rounded-sm bg-excel-bg overflow-hidden">
            <div className="bg-excel-green text-white px-4 py-2.5 text-[14.5px] font-semibold">
              <Link href="/cours-excel" className="hover:underline">
                Cours Excel
              </Link>
            </div>
            <nav aria-label="Chapitres Excel" className="p-3">
              <ol className="space-y-1 text-[14px]">
                {excelCategories.map((category) => {
                  const isCurrentCategory = activeCategory === category.slug;
                  const categoryLessons = isCurrentCategory
                    ? getLessonsByCategory(category.slug)
                    : [];

                  return (
                    <li key={category.slug}>
                      <Link
                        href={getCategoryHref(category)}
                        className={cn(
                          "block px-2 py-1.5 rounded-sm leading-snug",
                          isCurrentCategory
                            ? "bg-excel-green-soft text-excel-green-dark font-semibold"
                            : "text-excel-text hover:bg-excel-bg-secondary hover:text-excel-green"
                        )}
                      >
                        {category.order}. {category.title}
                      </Link>

                      {isCurrentCategory && categoryLessons.length > 0 && (
                        <ul className="mt-1 mb-2 ml-3 pl-3 border-l border-excel-border space-y-1">
                          {categoryLessons.map((lesson) => {
                            const isCurrentLesson =
                              activeLessonSlug === lesson.slug;
                            return (
                              <li key={lesson.slug}>
                                <Link
                                  href={getLessonHref(lesson)}
                                  aria-current={
                                    isCurrentLesson ? "page" : undefined
                                  }
                                  className={cn(
                                    "block py-1 px-2 rounded-sm text-[13.5px] leading-snug",
                                    isCurrentLesson
                                      ? "font-semibold text-excel-green-dark bg-excel-bg-secondary"
                                      : "text-excel-text-secondary hover:text-excel-green"
                                  )}
                                >
                                  {lesson.title}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="border border-excel-border rounded-sm bg-excel-bg overflow-hidden">
            <div className="bg-excel-bg-secondary border-b border-excel-border px-4 py-2 text-[13.5px] font-semibold text-excel-green-dark uppercase tracking-wide">
              <Link href="/vba" className="hover:underline">
                Cours VBA
              </Link>
            </div>
            <ul className="p-3 space-y-1 text-[13.5px]">
              {vbaLessons.map((lesson, idx) => (
                <li key={lesson.slug}>
                  <Link
                    href={getLessonHref(lesson)}
                    className="block px-2 py-1 text-excel-text-secondary hover:text-excel-green hover:underline leading-snug"
                  >
                    {idx + 1}. {lesson.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <>
          <div className="border border-excel-border rounded-sm bg-excel-bg overflow-hidden">
            <div className="bg-excel-green text-white px-4 py-2.5 text-[14.5px] font-semibold">
              <Link href="/vba" className="hover:underline">
                Cours VBA
              </Link>
            </div>
            <nav aria-label="Leçons VBA" className="p-3">
              <ol className="space-y-1 text-[14px]">
                {vbaLessons.map((lesson, idx) => {
                  const isCurrentLesson = activeLessonSlug === lesson.slug;
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={getLessonHref(lesson)}
                        aria-current={isCurrentLesson ? "page" : undefined}
                        className={cn(
                          "block px-2 py-1.5 rounded-sm leading-snug",
                          isCurrentLesson
                            ? "bg-excel-green-soft text-excel-green-dark font-semibold"
                            : "text-excel-text hover:bg-excel-bg-secondary hover:text-excel-green"
                        )}
                      >
                        {idx + 1}. {lesson.title}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="border border-excel-border rounded-sm bg-excel-bg overflow-hidden">
            <div className="bg-excel-bg-secondary border-b border-excel-border px-4 py-2 text-[13.5px] font-semibold text-excel-green-dark uppercase tracking-wide">
              <Link href="/cours-excel" className="hover:underline">
                Cours Excel
              </Link>
            </div>
            <ul className="p-3 space-y-1 text-[13.5px]">
              {excelCategories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={getCategoryHref(cat)}
                    className="block px-2 py-1 text-excel-text-secondary hover:text-excel-green hover:underline"
                  >
                    {cat.order}. {cat.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/cours-excel"
                  className="block px-2 py-1 font-medium text-excel-green hover:underline"
                >
                  Voir tout le programme Excel →
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
    </aside>
  );
}
