"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeSwitcher from "./ThemeSwitcher";
import { useLanguage } from "@/app/language-provider";
import { getLocalizedPathname, LANGUAGE_COOKIE_NAME } from "@/utils/locale";

const NAV_ITEMS = [
  { id: "about", key: "about" as const },
  { id: "experience", key: "experience" as const },
  { id: "project", key: "project" as const },
  { id: "contact", key: "contact" as const },
];

const Navbar = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, t } = useLanguage();
  const isEnglish = language === "en";

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLanguageToggle = () => {
    const nextLanguage = isEnglish ? "es" : "en";
    document.cookie = `${LANGUAGE_COOKIE_NAME}=${nextLanguage}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => {
      router.push(getLocalizedPathname(nextLanguage, "/"));
    });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="liquid-glass-nav pointer-events-auto mx-auto flex w-full max-w-4xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4"
      >
        {/* Brand Monogram */}
        <a
          href="#about"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold tracking-tight text-white transition-transform hover:scale-105 dark:bg-white dark:text-slate-950"
          aria-label="Cristopher Areche"
        >
          CA
        </a>

        {/* Desktop Anchor Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map(({ id, key }) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-emerald-600/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {t.navbar[key]}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleLanguageToggle}
            disabled={isPending}
            aria-label={t.navbar.languageToggleLabel}
            className="flex h-9 items-center gap-1 rounded-full border border-slate-900/10 bg-white/70 px-3 text-xs font-semibold tracking-wide transition-colors hover:border-emerald-600/40 dark:border-white/15 dark:bg-white/10 dark:hover:border-emerald-400/40"
          >
            <span
              className={
                isEnglish
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-slate-500 dark:text-slate-400"
              }
            >
              {t.navbar.english}
            </span>
            <span className="text-slate-400 dark:text-slate-500">/</span>
            <span
              className={
                !isEnglish
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-slate-500 dark:text-slate-400"
              }
            >
              {t.navbar.spanish}
            </span>
          </button>

          <ThemeSwitcher />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={t.navbar.menuLabel}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 bg-white/70 text-slate-800 md:hidden dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
          >
            {mobileMenuOpen ? (
              <HiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <HiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill */}
      {mobileMenuOpen && (
        <div className="liquid-glass-nav pointer-events-auto mx-auto mt-2 max-w-4xl rounded-3xl p-2 md:hidden">
          <ul className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map(({ id, key }) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-center rounded-2xl text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-emerald-600/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
                        : "text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10"
                    }`}
                  >
                    {t.navbar[key]}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
