"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaFileAlt,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import clipboard from "clipboard-copy";
import toast from "react-hot-toast";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/utils/constants";
import { useLanguage } from "@/app/language-provider";

const ContactFooter = () => {
  const [isCopied, setIsCopied] = useState(false);
  const copyResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { t } = useLanguage();

  useEffect(
    () => () => {
      if (copyResetTimerRef.current) clearTimeout(copyResetTimerRef.current);
    },
    []
  );

  const handleCopy = async () => {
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
    <footer
      id="contact"
      aria-label={t.contactFooter.sectionLabel}
      className="mx-auto w-full max-w-6xl min-w-0 px-6 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16"
    >
      <div className="liquid-glass-card rounded-[32px] px-6 py-10 text-center sm:px-12 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          {t.contactFooter.eyebrow}
        </p>

        <h2 className="mx-auto mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-slate-950 dark:text-[#F5F5F7] sm:text-4xl">
          {t.contactFooter.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {t.contactFooter.subheading}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.65)] transition-all hover:-translate-y-0.5 hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
          >
            <FaEnvelope aria-hidden="true" className="h-4 w-4" />
            {t.contactFooter.emailCta}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="liquid-glass-pill inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:text-slate-100"
          >
            {isCopied ? (
              <FaCheck
                aria-hidden="true"
                className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
              />
            ) : (
              <FaCopy aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            {isCopied ? t.hero.copied : t.hero.email}
          </button>

          <Link
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-pill inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:text-slate-100"
          >
            <FaFileAlt aria-hidden="true" className="h-3.5 w-3.5" />
            {t.hero.resume}
          </Link>
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          <Link
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.linkedinAria}
            className="liquid-glass-pill inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300"
          >
            <FaLinkedinIn aria-hidden="true" className="h-3.5 w-3.5" />
            LinkedIn
          </Link>
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.githubAria}
            className="liquid-glass-pill inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300"
          >
            <FaGithub aria-hidden="true" className="h-3.5 w-3.5" />
            GitHub
          </Link>
        </div>
      </div>

      <p className="mt-8 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {t.contactFooter.copyright}
      </p>
    </footer>
  );
};

export default ContactFooter;
