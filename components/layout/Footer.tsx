import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  excelCategories,
  getCategoryHref,
  getLessonHref,
  getLessonsByCategory,
} from "@/lib/curriculum";

export default function Footer() {
  const vbaLessons = getLessonsByCategory("vba");

  return (
    <footer className="bg-excel-bg-secondary border-t border-excel-border mt-14">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-7 border-b border-excel-border">
          <div>
            <Link
              href="/"
              className="text-[16px] font-bold uppercase tracking-tight text-excel-green-dark hover:text-excel-green"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-2 text-[14px] leading-relaxed text-excel-text-secondary max-w-xs">
              Cours écrits, progressifs et illustrés pour apprendre Microsoft
              Excel et VBA à votre rythme.
            </p>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-wide text-excel-green-dark mb-2.5">
              Cours Excel
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13.5px]">
              {excelCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={getCategoryHref(category)}
                    className="text-excel-text-secondary hover:text-excel-green hover:underline"
                  >
                    {category.order}. {category.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-wide text-excel-green-dark mb-2.5">
              Cours VBA
            </h2>
            <ul className="space-y-1.5 text-[13.5px]">
              <li>
                <Link
                  href="/vba"
                  className="text-excel-green hover:text-excel-green-dark hover:underline font-medium"
                >
                  Sommaire des cours VBA
                </Link>
              </li>
              {vbaLessons.map((lesson) => (
                <li key={lesson.slug}>
                  <Link
                    href={getLessonHref(lesson)}
                    className="text-excel-text-secondary hover:text-excel-green hover:underline"
                  >
                    {lesson.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13px] text-excel-text-secondary">
          <p>{siteConfig.name} — Site pédagogique indépendant.</p>
          <p>Microsoft Excel est une marque déposée de Microsoft Corporation.</p>
        </div>
      </div>
    </footer>
  );
}
