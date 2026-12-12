"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FaArrowDown,
  FaCheck,
  FaCopy,
  FaFileAlt,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import clipboard from "clipboard-copy";
import toast from "react-hot-toast";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/utils/constants";
import { useLanguage } from "@/app/language-provider";
import InteractiveGlobe3D from "./InteractiveGlobe3D";

const Hero = () => {
  const [isCopied, setIsCopied] = useState(false);
  const copyResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { t } = useLanguage();

  useEffect(
    () => () => {
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current);
    },
    []
  );

  const handleCopyClick = async () => {
    try {
      await clipboard(CONTACT_EMAIL);
      setIsCopied(true);
      toast.success(t.hero.copySuccessToast);
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current);
      copyResetTimerRef.current = setTimeout(() => {
        setIsCopied(false);
        copyResetTimerRef.current = null;
      }, 2000);
    } catch {
      toast.error(t.hero.copyErrorToast);
    }
  };

  return (
    <section
      id="about"
      aria-label={t.hero.sectionLabel}
      className="mx-auto grid w-full max-w-6xl min-w-0 items-center gap-10 px-6 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:gap-14 lg:pb-20 lg:pt-14"
    >
      <div className="min-w-0">
        {/* Liquid Glass Status Pill */}
        <div className="liquid-glass-pill mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"
          />
          <span>{t.hero.statusBadge}</span>
        </div>

        <p className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400 sm:text-base">
          {t.hero.greeting}
        </p>

        <h1 className="mt-1.5 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-[#F5F5F7] sm:text-5xl lg:text-6xl">
          Cristopher Areche
        </h1>

        <p className="mt-3 text-xl font-semibold text-slate-800 dark:text-slate-200 sm:text-2xl">
          {t.hero.role}
        </p>

        <p className="mt-2.5 text-sm font-semibold tracking-wide text-emerald-700 dark:text-emerald-400 sm:text-base">
          {t.hero.specialty}
        </p>

        <div className="mt-5 max-w-xl space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <p>{t.hero.descriptionFirst}</p>
          <p>{t.hero.descriptionSecond}</p>
        </div>

        {/* Primary & Liquid Glass CTAs */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#project"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.65)] transition-all hover:-translate-y-0.5 hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
          >
            {t.hero.viewWork}
            <FaArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
          </a>

          <Link
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-pill inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:text-slate-100"
          >
            <FaFileAlt aria-hidden="true" className="h-3.5 w-3.5" />
            {t.hero.resume}
          </Link>

          <a
            href="#contact"
            className="liquid-glass-pill inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:text-slate-100"
          >
            {t.hero.contact}
          </a>
        </div>

        {/* Compact Contact & Social Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyClick}
            aria-label={
              isCopied ? t.hero.emailCopiedAria : t.hero.copyEmailAria
            }
            className="liquid-glass-pill inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-300 sm:text-sm"
          >
            {isCopied ? (
              <FaCheck
                aria-hidden="true"
                className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
              />
            ) : (
              <FaCopy aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            <span className="truncate">{CONTACT_EMAIL}</span>
          </button>

          <Link
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.linkedinAria}
            className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300"
          >
            <FaLinkedinIn aria-hidden="true" className="h-4 w-4" />
          </Link>

          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.githubAria}
            className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300"
          >
            <FaGithub aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Interactive 3D Liquid Glass Globe */}
      <div className="flex w-full items-center justify-center">
        <InteractiveGlobe3D />
      </div>
    </section>
  );
};

export default Hero;
