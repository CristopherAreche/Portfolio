"use client";

import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects } from "@/utils/data";
import { useLanguage } from "@/app/language-provider";
import TiltGlassCard from "./TiltGlassCard";

const FeaturedProjects = () => {
  const { language, t } = useLanguage();
  const project = projects[0];

  if (!project) return null;

  const isEs = language === "es";
  const details = isEs ? project.contributionsEs : project.contributions;
  const technologies = Array.from(
    new Set(
      [...project.frontend_tech, ...(project.backend_tech ?? [])].map(
        (tech) => tech.name
      )
    )
  ).filter((name) => !["HTML", "CSS"].includes(name));

  return (
    <section
      id="project"
      aria-label={t.projects.sectionLabel}
      className="mx-auto w-full max-w-6xl min-w-0 px-6 py-12 sm:px-8 sm:py-16"
    >
      <header className="mb-10 max-w-2xl sm:mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
          {t.projects.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F5F5F7] sm:text-4xl">
          {t.projects.heading}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {t.projects.introduction}
        </p>
      </header>

      <TiltGlassCard maxTilt={4}>
        <article
          aria-labelledby={`project-${project.id}`}
          className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:p-10"
        >
          {/* Tilted Device Preview */}
          <div className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-950/5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.015] dark:border-white/15 dark:bg-black/40">
              <Image
                src={project.image}
                alt={t.projects.previewAria(project.name)}
                fill
                priority
                sizes="(min-width: 1152px) 520px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Project Narrative & Actions */}
          <div className="min-w-0">
            <span className="inline-flex rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              {t.projects.independent}
            </span>

            <h3
              id={`project-${project.id}`}
              className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-[#F5F5F7] sm:text-3xl"
            >
              {project.name}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {isEs ? project.descriptionEs : project.description}
            </p>

            <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t.projects.contribution}
            </h4>
            <ul className="mt-2.5 list-disc space-y-2 pl-4 text-sm leading-relaxed text-slate-600 marker:text-emerald-600 dark:text-slate-300 dark:marker:text-emerald-400">
              {details.map((detail) => (
                <li key={detail} className="pl-1">
                  {detail}
                </li>
              ))}
            </ul>

            <ul
              aria-label={t.projects.stack}
              className="mt-5 flex flex-wrap gap-1.5"
            >
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-slate-900/10 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.deployment.status === "live" && (
                <Link
                  href={project.deployment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.projects.visitWebsiteAria(project.name)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(16,185,129,0.6)] transition-all hover:-translate-y-0.5 hover:bg-emerald-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                >
                  {t.projects.visitWebsite}
                  <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
                </Link>
              )}
              <Link
                href={project.sourceCode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.projects.sourceCodeAria(project.name)}
                className="liquid-glass-pill inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 dark:text-slate-100"
              >
                <FaGithub aria-hidden="true" className="h-4 w-4" />
                {t.projects.sourceCode}
              </Link>
            </div>
          </div>
        </article>
      </TiltGlassCard>
    </section>
  );
};

export default FeaturedProjects;
