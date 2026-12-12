"use client";

import { FaCubes, FaLayerGroup, FaServer } from "react-icons/fa";
import { useLanguage } from "@/app/language-provider";
import TiltGlassCard from "./TiltGlassCard";

const FRONTEND_SKILLS = [
  "React",
  "React Native",
  "TypeScript",
  "Next.js",
  "Storybook",
  "Tailwind CSS",
];

const BACKEND_SKILLS = [
  "Node.js",
  "Express",
  "C# / .NET",
  "ASP.NET Web API",
  "PostgreSQL",
  "SQL Server",
  "Supabase",
];

const DELIVERY_SKILLS = [
  "Design Systems",
  "Figma",
  "Amazon RDS",
  "GitLab CI/CD",
  "React Testing Library",
  "Cursor",
  "Vercel",
];

const CapabilitiesBento = () => {
  const { t } = useLanguage();

  const cards = [
    {
      id: "frontend",
      title: t.capabilities.frontendTitle,
      desc: t.capabilities.frontendDesc,
      skills: FRONTEND_SKILLS,
      Icon: FaLayerGroup,
    },
    {
      id: "backend",
      title: t.capabilities.backendTitle,
      desc: t.capabilities.backendDesc,
      skills: BACKEND_SKILLS,
      Icon: FaServer,
    },
    {
      id: "delivery",
      title: t.capabilities.deliveryTitle,
      desc: t.capabilities.deliveryDesc,
      skills: DELIVERY_SKILLS,
      Icon: FaCubes,
    },
  ];

  return (
    <section
      aria-label={t.capabilities.sectionLabel}
      className="mx-auto w-full max-w-6xl min-w-0 px-6 py-10 sm:px-8 sm:py-14"
    >
      <header className="mb-8 max-w-2xl sm:mb-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F5F5F7] sm:text-3xl">
          {t.capabilities.heading}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          {t.capabilities.subheading}
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {cards.map(({ id, title, desc, skills, Icon }) => (
          <TiltGlassCard key={id} maxTilt={5}>
            <div className="flex h-full flex-col p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-bold text-slate-950 dark:text-[#F5F5F7]">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {desc}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5 pt-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-slate-900/10 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </TiltGlassCard>
        ))}
      </div>
    </section>
  );
};

export default CapabilitiesBento;
