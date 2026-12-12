"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiArrowUpRight,
  FiCopy,
  FiMapPin,
  FiPlus,
  FiRotateCcw,
  FiDroplet,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import toast from "react-hot-toast";
import { useLanguage } from "@/app/language-provider";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  SITE_NAME,
} from "@/utils/constants";
import { LANGUAGE_COOKIE_NAME } from "@/utils/locale";
import { education, experiences, projects } from "@/utils/data";
import ThemeSwitcher from "./ThemeSwitcher";
import "./portfolio.css";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/Santo_Domingo",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <time>{time}</time>;
}

function Portrait() {
  const { language } = useLanguage();
  const [color, setColor] = useState(false);
  const label = language === "es" ? "Retrato en color" : "Color portrait";
  return (
    <button
      className="portrait"
      aria-label={label}
      aria-pressed={color}
      title={label}
      onClick={() => setColor(!color)}
      onPointerMove={(e) => {
        const el = e.currentTarget,
          box = el.getBoundingClientRect();
        el.style.setProperty(
          "--dx",
          ((e.clientX - box.left) / box.width - 0.5) * 32 + "px"
        );
        el.style.setProperty(
          "--dy",
          ((e.clientY - box.top) / box.height - 0.5) * 32 + "px"
        );
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--dx");
        e.currentTarget.style.removeProperty("--dy");
      }}
    >
      <svg className="orbit" viewBox="0 0 500 500" aria-hidden="true">
        <g stroke="currentColor" opacity=".32" fill="none" strokeWidth=".85">
          <circle cx="250" cy="250" r="247" strokeDasharray="4 6" />
          <circle cx="250" cy="250" r="205" />
          <circle cx="250" cy="250" r="171" strokeDasharray="2 4" />
        </g>
        <g fill="currentColor" opacity=".55">
          <circle cx="48" cy="108" r="3" />
          <circle cx="416" cy="370" r="3" />
          <path d="M107 82Q108 93 118 94Q108 95 107 106Q106 95 96 94Q106 93 107 82M497 237Q498 249 509 250Q498 251 497 263Q496 251 485 250Q496 249 497 237M405 107Q406 115 414 116Q406 117 405 125Q404 117 396 116Q404 115 405 107" />
        </g>
      </svg>
      <span className="crop">
        <Image
          priority
          unoptimized
          width={1124}
          height={1399}
          src="/assets/profile/cris-balanced.webp"
          alt={SITE_NAME}
        />
      </span>
      <svg className="orbit-front" viewBox="0 0 500 500" aria-hidden="true">
        <path
          d="M68 287C3 353 24 399 128 384C228 370 393 284 450 214C482 174 461 150 410 155"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          fill="currentColor"
          d="M168 354Q169 375 189 376Q169 377 168 398Q167 377 147 376Q167 375 168 354"
        />
      </svg>
      <span className="color-toggle">
        <FiDroplet />
      </span>
    </button>
  );
}

const sessions = [
  {
    day: ["Monday", "Lunes"],
    title: ["Full-body strength", "Fuerza de cuerpo completo"],
    minutes: 45,
    moves: [
      ["Goblet squat", "Sentadilla con mancuerna", "3 × 10"],
      ["Dumbbell row", "Remo con mancuerna", "3 × 10"],
      ["Push-up", "Flexiones", "3 × 8"],
    ],
  },
  {
    day: ["Wednesday", "Miércoles"],
    title: ["Strength & control", "Fuerza y control"],
    minutes: 40,
    moves: [
      ["Reverse lunge", "Zancada inversa", "3 × 8"],
      ["Dumbbell shoulder press", "Press de hombros con mancuernas", "3 × 10"],
      ["Dead bug", "Dead bug", "3 × 8"],
    ],
  },
  {
    day: ["Friday", "Viernes"],
    title: ["Full-body conditioning", "Acondicionamiento general"],
    minutes: 45,
    moves: [
      ["Bodyweight squat", "Sentadilla sin peso", "3 × 12"],
      ["Incline push-up", "Flexiones inclinadas", "3 × 10"],
      ["Glute bridge", "Puente de glúteos", "3 × 12"],
    ],
  },
];

const totalMoves = sessions.reduce((sum, day) => sum + day.moves.length, 0);

function WorkoutSample() {
  const es = useLanguage().language === "es";
  const lang = es ? 1 : 0;
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const session = sessions[active];
  const percent = Math.round((done.length / totalMoves) * 100);
  return (
    <div className="sample">
      <div>
        <b>
          WON
          <svg className="signal" viewBox="0 0 54 24" aria-hidden="true">
            <path d="M1 13H15L20 6L25 21L32 2L37 13H53" />
          </svg>
        </b>
        <span>{es ? "Semana de ejemplo" : "Sample week"}</span>
      </div>
      <div className="sessions" role="group" aria-label={es ? "Día" : "Day"}>
        {sessions.map(({ day }, index) => (
          <button
            key={day[0]}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {day[lang]}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <h4>{session.title[lang]}</h4>
        <span>{session.minutes} min</span>
      </div>
      <ul>
        {session.moves.map((move) => {
          const id = move[0];
          return (
            <li key={id}>
              <label>
                <input
                  type="checkbox"
                  checked={done.includes(id)}
                  onChange={() =>
                    setDone((prev) =>
                      prev.includes(id)
                        ? prev.filter((key) => key !== id)
                        : [...prev, id]
                    )
                  }
                />
                <strong>{move[lang]}</strong>
                <span>{move[2]}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="week-status">
        <span role="status">
          {es ? "Semana" : "Week"} · {done.length}/{totalMoves} · {percent}%
        </span>
        <button
          onClick={() => {
            setActive(0);
            setDone([]);
          }}
        >
          <FiRotateCcw aria-hidden="true" /> {es ? "Reiniciar" : "Reset"}
        </button>
      </div>
      <progress
        aria-label={es ? "Progreso semanal" : "Weekly progress"}
        value={done.length}
        max={totalMoves}
      />
    </div>
  );
}

export default function Portfolio() {
  const { language, t } = useLanguage();
  const es = language === "es",
    other = es ? "en" : "es";
  const [menu, setMenu] = useState(false);
  const project = projects[0];
  const work = es ? "Proyecto" : "Work";
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      toast.success(t.hero.copySuccessToast);
    } catch {
      toast.error(t.hero.copyErrorToast);
    }
  }
  return (
    <div className="portfolio" id="about">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <a
          href="#about"
          className="monogram"
          aria-label={SITE_NAME}
          onClick={() => setMenu(false)}
        >
          CA
          <i />
        </a>
        <nav
          id="sections"
          className={menu ? "expanded" : ""}
          onClick={() => setMenu(false)}
        >
          <a href="#project">{work}</a>
          <a href="#experience">{t.navbar.experience}</a>
          <a href="#contact">{t.navbar.contact}</a>
        </nav>
        <div className="tools">
          <a
            href={"/" + other}
            hrefLang={other}
            aria-label={es ? "English" : "Español"}
            onClick={(e) => {
              document.cookie =
                LANGUAGE_COOKIE_NAME +
                "=" +
                other +
                "; path=/; max-age=31536000; SameSite=Lax";
              e.currentTarget.hash = location.hash;
            }}
          >
            <span className={es ? "muted" : ""}>EN</span> /{" "}
            <span className={!es ? "muted" : ""}>ES</span>
          </a>
          <ThemeSwitcher />
          <a
            className="pill"
            href={RESUME_URL}
            type="application/pdf"
            hrefLang="en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              es
                ? "CV en inglés (PDF, abre en otra pestaña)"
                : "Résumé (PDF, opens in a new tab)"
            }
          >
            {es ? "CV" : "Résumé"} <FiArrowUpRight aria-hidden="true" />
          </a>
          <button
            aria-label={t.navbar.menuLabel}
            aria-controls="sections"
            aria-expanded={menu}
            className="menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>
      <section className="intro" aria-label={t.hero.sectionLabel}>
        <div>
          <a className="status" href="#contact">
            <i />
            {es ? "Disponible para trabajar" : "Available for work"}
          </a>
          <h1>
            Cristopher <br />
            Areche
            <i />
          </h1>
          <h2>{t.hero.role}</h2>
          <p>
            {es
              ? "Desarrollo aplicaciones para banca y salud. En Qik, colaboro en un sistema de diseño con más de 40 componentes en React Native."
              : "I build banking and healthcare apps. At Qik, I help build a design system with 40+ React Native components."}
          </p>
          <div className="actions">
            <a href="#project" className="pill primary">
              {es ? "Ver proyecto" : "View work"} <FiArrowDown />
            </a>
            <a href={GITHUB_URL} aria-label={t.hero.githubAria}>
              <FaGithub />
            </a>
            <a href={LINKEDIN_URL} aria-label={t.hero.linkedinAria}>
              <FaLinkedin />
            </a>
          </div>
        </div>
        <Portrait />
      </section>
      <div className="location">
        <span>
          <FiMapPin /> Santo Domingo,{" "}
          {es ? "República Dominicana" : "Dominican Republic"}
        </span>
        <LocalTime />
      </div>
      <section id="project" className="block-section">
        <h2>{es ? "Proyecto destacado" : "Selected work"}</h2>
        <div className="showcase">
          <WorkoutSample />
          <div>
            <h3>WON</h3>
            <p>
              {es
                ? "¿Tienes tres días para entrenar y solo un par de mancuernas? Creé WON para convertir tus objetivos, tu equipo y tu horario en un plan de entrenamiento con IA."
                : "Three days to train and only a pair of dumbbells? I built WON to turn your goals, equipment and schedule into a workout plan using AI."}
            </p>
            <p>
              {es
                ? "Elige un día y marca los ejercicios para ver el progreso semanal. Este ejemplo se reinicia al recargar la página."
                : "Pick a day and check off exercises to see your weekly progress. This sample resets when you reload the page."}
            </p>
            <details>
              <summary>
                {es ? "Decisiones técnicas" : "Engineering decisions"}
                <FiPlus />
              </summary>
              {(es ? project.contributionsEs : project.contributions).map(
                (c) => (
                  <p key={c}>{c}</p>
                )
              )}
              <small>
                {[...project.frontend_tech, ...(project.backend_tech ?? [])]
                  .map((x) => x.name)
                  .join(" · ")}
              </small>
            </details>
            <div className="actions">
              {project.deployment.status === "live" && (
                <a className="pill primary" href={project.deployment.url}>
                  {es ? "Probar WON" : "Try WON"}
                  <FiArrowUpRight />
                </a>
              )}
              <a className="source" href={project.sourceCode}>
                {t.projects.sourceCode} <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="experience" className="block-section">
        <h2>{t.navbar.experience}</h2>
        {experiences.map((job) => (
          <details key={job.id}>
            <summary>
              <strong>{job.id === "sii" ? "SII" : job.company}</strong>
              <span>{es ? job.roleEs : job.role}</span>
              <small>{es ? job.periodEs : job.period}</small>
              <FiPlus />
            </summary>
            {job.id === "sii" && <p>{job.company}</p>}
            <ul className="highlights">
              {(es ? job.highlightsEs : job.highlights).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <small>{job.skills.join(" · ")}</small>
          </details>
        ))}
        <details>
          <summary>
            <strong>{es ? "Educación" : "Education"}</strong>
            <FiPlus />
          </summary>
          {education.map((item) => (
            <p key={item.id}>
              <b>{es ? item.degreeEs : item.degree}</b>
              <br />
              {item.institution} · {es ? item.periodEs : item.period}
            </p>
          ))}
        </details>
      </section>
      <footer id="contact">
        <a className="talk" href={"mailto:" + CONTACT_EMAIL}>
          {es ? "Hablemos" : "Let’s talk"} <FiArrowUpRight />
        </a>
        <p>
          {es
            ? "Tengo ciudadanía estadounidense. Puedo trabajar en remoto o mudarme a Nueva York o Boston."
            : "I’m a U.S. citizen, open to remote work or relocation to New York or Boston."}
        </p>
        <div className="email">
          <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
          <button
            onClick={copyEmail}
            title={t.hero.email}
            aria-label={t.hero.copyEmailAria}
          >
            <FiCopy />
          </button>
        </div>
        <div className="bottom">
          <svg className="sunset" viewBox="0 0 420 218" aria-hidden="true">
            <g fill="none" stroke="currentColor" opacity=".35">
              <circle cx="210" cy="218" r="204" strokeDasharray="3 6" />
              <circle cx="210" cy="218" r="171" />
              <circle cx="210" cy="218" r="145" strokeDasharray="1 4" />
            </g>
            <g className="setting-sun">
              <circle cx="210" cy="218" r="120" fill="var(--sun)" />
              <path
                stroke="var(--paper)"
                strokeWidth="5"
                d="M85 166H335M85 181H335M85 196H335M85 211H335"
              />
            </g>
            <path
              fill="currentColor"
              d="M83 82Q84 102 104 103Q84 104 83 124Q82 104 62 103Q82 102 83 82M325 39Q326 50 337 51Q326 52 325 63Q324 52 313 51Q324 50 325 39"
            />
          </svg>
          <a href={GITHUB_URL}>GitHub</a>
          <a href={LINKEDIN_URL}>LinkedIn</a>
          <a href="#about">
            {es ? "Volver arriba" : "Back to top"} <FiArrowUp />
          </a>
        </div>
      </footer>
    </div>
  );
}
