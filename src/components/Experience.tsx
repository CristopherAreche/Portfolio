"use client";

import { experiences, education } from "@/utils/data";
import { useLanguage } from "@/app/language-provider";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const Experience = () => {
  const { language, t } = useLanguage();
  const isEs = language === "es";

  return (
    <section
      id="experience"
      aria-label={t.experience.sectionLabel}
      className="mx-auto w-full max-w-6xl min-w-0 px-6 py-12 sm:px-8 sm:py-16"
    >
      <header className="mb-10 max-w-2xl sm:mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F5F5F7] sm:text-4xl">
          {t.experience.heading}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {t.experience.subheading}
        </p>
      </header>

      {/* Professional Experience Timeline */}
      <div className="mb-14 space-y-8">
        <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
          <FaBriefcase
            className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
            aria-hidden="true"
          />
          {t.experience.workHeading}
        </h3>

        <div className="relative space-y-6 border-l border-slate-300/80 pl-6 dark:border-white/12 sm:space-y-8 sm:pl-8">
          {experiences.map((exp) => {
            const role = isEs ? exp.roleEs : exp.role;
            const location = isEs ? exp.locationEs : exp.location;
            const period = isEs ? exp.periodEs : exp.period;
            const badge = isEs ? exp.badgeEs : exp.badge;
            const highlights = isEs ? exp.highlightsEs : exp.highlights;

            return (
              <article key={exp.id} className="relative">
                {/* Glowing Timeline Node */}
                <div
                  className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#F5F5F7] bg-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.7)] dark:border-[#050507] dark:bg-emerald-400 sm:-left-[39px]"
                  aria-hidden="true"
                />

                <div className="liquid-glass-card rounded-[26px] p-6 transition-all duration-300 hover:border-emerald-500/35 sm:p-7">
                  <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-lg font-bold text-slate-950 dark:text-[#F5F5F7] sm:text-xl">
                          {role}
                        </h4>
                        {badge && (
                          <span className="rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                            {badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400 sm:text-base">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-right">
                      <p className="font-semibold text-slate-700 dark:text-slate-200">
                        {period}
                      </p>
                      <p>{location}</p>
                    </div>
                  </header>

                  <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-slate-600 marker:text-emerald-600 dark:text-slate-300 dark:marker:text-emerald-400">
                    {highlights.map((item, idx) => (
                      <li key={idx} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label="Skills used"
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {exp.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-slate-900/10 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Education & Security Credentials */}
      <div className="space-y-5">
        <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
          <FaGraduationCap
            className="h-5 w-5 text-emerald-700 dark:text-emerald-400"
            aria-hidden="true"
          />
          {t.experience.educationHeading}
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="liquid-glass-card rounded-[24px] p-6"
            >
              <h4 className="text-base font-bold text-slate-950 dark:text-[#F5F5F7]">
                {isEs ? edu.degreeEs : edu.degree}
              </h4>
              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                {edu.institution}
              </p>
              <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {isEs ? edu.periodEs : edu.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
