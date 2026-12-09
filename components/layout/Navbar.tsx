"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActiveLink = (href: string): boolean => {
    if (href === "/cours-excel") {
      return pathname === "/cours-excel";
    }
    if (href === "/cours-excel/fonctions-logiques") {
      return (
        pathname.startsWith("/cours-excel/fonctions-logiques") ||
        pathname.startsWith("/cours-excel/fonctions-recherche") ||
        pathname.startsWith("/cours-excel/texte-et-dates")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-excel-bg border-b border-excel-border">
      {/* Bandeau supérieur sobre avec logo */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="h-[60px] flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2.5 text-excel-green-dark hover:text-excel-green shrink-0"
          >
            <span
              className="w-8 h-8 rounded-sm bg-excel-green flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="square"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="3" y="4" width="18" height="16" rx="1" />
                <line x1="3" y1="9.5" x2="21" y2="9.5" />
                <line x1="3" y1="15" x2="21" y2="15" />
                <line x1="9.5" y1="4" x2="9.5" y2="20" />
              </svg>
            </span>
            <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5">
              <span className="text-[20px] font-bold tracking-tight uppercase text-excel-green-dark leading-none">
                {siteConfig.name}
              </span>
              <span className="hidden sm:inline text-[13px] text-excel-text-secondary font-normal">
                Cours Excel &amp; VBA illustrés
              </span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-5 text-[14px]">
            <Link
              href="/cours-excel/bases/decouvrir-excel"
              className="text-excel-text-secondary hover:text-excel-green hover:underline"
            >
              Débuter sur Excel
            </Link>
            <Link
              href="/#fonctions-excel"
              className="text-excel-text-secondary hover:text-excel-green hover:underline"
            >
              Index des fonctions
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="md:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-excel-border text-[14px] font-medium text-excel-text hover:bg-excel-bg-secondary"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Barre de navigation principale verte Excel (desktop) */}
      <nav
        aria-label="Navigation principale"
        className="hidden md:block bg-excel-green text-white"
      >
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
          <ul className="flex items-center gap-1">
            {siteConfig.navigation.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block px-3.5 py-2.5 text-[14.5px] font-medium transition-colors",
                      active
                        ? "bg-excel-green-dark text-white"
                        : "text-white/95 hover:bg-excel-green-dark/80 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Menu mobile dépliable */}
      {mobileOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="md:hidden bg-excel-green text-white border-t border-excel-green-dark"
        >
          <ul className="max-w-[1120px] mx-auto px-3 py-2 divide-y divide-white/15">
            <li>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block px-3 py-2.5 text-[15px] font-medium",
                  pathname === "/" ? "bg-excel-green-dark rounded-sm" : ""
                )}
              >
                Accueil
              </Link>
            </li>
            {siteConfig.navigation.map((item) => {
              const active = isActiveLink(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block px-3 py-2.5 text-[15px] font-medium",
                      active
                        ? "bg-excel-green-dark rounded-sm text-white"
                        : "text-white/95"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
