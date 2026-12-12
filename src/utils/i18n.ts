import { TranslationDictionary } from "@/types/i18n";
import { LanguageCode } from "@/types";

export const uiTranslations: TranslationDictionary = {
  en: {
    metadata: {
      siteTitle: "Cristopher Areche | Senior Software Engineer",
      siteDescription:
        "Cristopher Areche builds banking and healthcare apps with React Native, TypeScript and .NET. Explore 4+ years of experience, projects and his résumé.",
      projectsTitle: "Featured Project",
      projectsDescription:
        "WON — Workout AI Planner built with Next.js, TypeScript, Tailwind CSS, Node.js, Prisma, Supabase, and PostgreSQL.",
      jobTitle: "Senior Software Engineer",
    },
    layout: {
      skipToContent: "Skip to main content",
    },
    navbar: {
      about: "About",
      experience: "Experience",
      project: "Project",
      contact: "Contact",
      languageLabel: "Language selector",
      languageToggleLabel: "Toggle language",
      english: "EN",
      spanish: "ES",
      menuLabel: "Toggle navigation menu",
    },
    hero: {
      sectionLabel: "About Cristopher Areche",
      statusBadge: "U.S. Citizen · Open to Remote & Relocation (NY / Boston)",
      greeting: "Hi, I’m",
      role: "Senior Software Engineer",
      specialty: "React · React Native · TypeScript · C#/.NET · Design Systems",
      descriptionFirst:
        "Software Engineer with 4+ years building web, mobile, and backend features across digital banking and healthcare.",
      descriptionSecond:
        "Specialized in architecting cross-platform design systems with React, React Native, and TypeScript, backed by robust APIs and data layers in Node.js, C#/.NET, and SQL databases.",
      resume: "Resume / CV",
      viewWork: "View Featured Work",
      contact: "Contact",
      email: "Copy email",
      copied: "Copied!",
      copyEmailAria: "Copy email to clipboard",
      emailCopiedAria: "Email copied",
      copySuccessToast: "Email copied to clipboard!",
      copyErrorToast: "Failed to copy email. Please try manually.",
      linkedinAria: "Visit LinkedIn profile",
      githubAria: "Visit GitHub profile",
      globeCaption: "Interactive 3D · Drag to rotate · NY · Boston · DR",
      globeMetricExperience: "4+ Years",
      globeMetricDomain: "Fintech & Healthcare",
      globeMetricComponents: "40+ UI Components",
      globeAriaLabel:
        "Interactive 3D globe highlighting remote reach across New York, Boston, and the Dominican Republic",
    },
    capabilities: {
      sectionLabel: "Core Capabilities",
      heading: "Engineering Capabilities",
      subheading:
        "End-to-end product execution from tokenized multi-platform UI systems to resilient enterprise APIs.",
      frontendTitle: "Frontend & Mobile",
      frontendDesc:
        "Accessible, high-FPS web and mobile interfaces built for consistency across iOS, Android, and desktop.",
      backendTitle: "Backend & Data",
      backendDesc:
        "Secure REST APIs, relational data modeling, stored procedures, and cloud-hosted PostgreSQL / SQL Server.",
      deliveryTitle: "Architecture & Delivery",
      deliveryDesc:
        "Component library governance, Storybook documentation, automated testing, and CI/CD pipelines.",
    },
    experience: {
      sectionLabel: "Work Experience",
      heading: "Experience & Track Record",
      subheading:
        "Production engineering across digital banking, enterprise integrations, and regulated healthcare platforms.",
      workHeading: "Professional Experience",
      educationHeading: "Education & Credentials",
    },
    projects: {
      sectionLabel: "Featured Project",
      eyebrow: "Featured Project",
      heading: "Selected Independent Build",
      introduction:
        "My latest independent application showcasing product architecture, AI integration, and full-stack engineering.",
      contribution: "Key technical contributions",
      stack: "Technologies",
      independent: "Independent project",
      previewAria: (name: string) => `Preview of ${name}`,
      sourceCode: "Source code",
      sourceCodeAria: (name: string) => `View ${name} source code on GitHub`,
      visitWebsite: "Open live demo",
      visitWebsiteAria: (name: string) => `Visit ${name} live website`,
    },
    contactFooter: {
      sectionLabel: "Contact",
      eyebrow: "Get in touch",
      heading: "Let’s build something exceptional.",
      subheading:
        "Open to Senior Frontend, React Native, and Full Stack roles — remote or relocation to New York or Boston (U.S. Citizen, no sponsorship required).",
      emailCta: "Send an email",
      copyright: "Cristopher Areche. Crafted with Next.js & TypeScript.",
    },
    errorBoundary: {
      title: "Something went wrong",
      description: "Please try refreshing the page.",
      retry: "Try Again",
    },
    themeSwitcher: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
  },
  es: {
    metadata: {
      siteTitle: "Cristopher Areche | Ingeniero de Software Senior",
      siteDescription:
        "Cristopher Areche desarrolla aplicaciones para banca y salud con React Native, TypeScript y .NET. Conoce sus proyectos, más de 4 años de experiencia y su CV.",
      projectsTitle: "Proyecto Destacado",
      projectsDescription:
        "WON — Planificador de entrenamientos con IA construido con Next.js, TypeScript, Tailwind CSS, Node.js, Prisma, Supabase y PostgreSQL.",
      jobTitle: "Ingeniero de Software Senior",
    },
    layout: {
      skipToContent: "Saltar al contenido principal",
    },
    navbar: {
      about: "Inicio",
      experience: "Experiencia",
      project: "Proyecto",
      contact: "Contacto",
      languageLabel: "Selector de idioma",
      languageToggleLabel: "Cambiar idioma",
      english: "EN",
      spanish: "ES",
      menuLabel: "Abrir menú de navegación",
    },
    hero: {
      sectionLabel: "Sobre Cristopher Areche",
      statusBadge:
        "Ciudadano EE.UU. · Disponible Remoto y Reubicación (NY / Boston)",
      greeting: "Hola, soy",
      role: "Ingeniero de Software Senior",
      specialty:
        "React · React Native · TypeScript · C#/.NET · Sistemas de Diseño",
      descriptionFirst:
        "Ingeniero de software con más de 4 años desarrollando soluciones web, móviles y backend en banca digital y salud.",
      descriptionSecond:
        "Especializado en la arquitectura de sistemas de diseño multiplataforma con React, React Native y TypeScript, respaldados por APIs y capas de datos sólidas en Node.js, C#/.NET y bases de datos SQL.",
      resume: "Ver CV",
      viewWork: "Ver Proyecto",
      contact: "Contactar",
      email: "Copiar correo",
      copied: "¡Copiado!",
      copyEmailAria: "Copiar correo al portapapeles",
      emailCopiedAria: "Correo copiado",
      copySuccessToast: "¡Correo copiado al portapapeles!",
      copyErrorToast: "No se pudo copiar el correo. Intenta manualmente.",
      linkedinAria: "Visitar perfil de LinkedIn",
      githubAria: "Visitar perfil de GitHub",
      globeCaption: "3D Interactivo · Arrastra para rotar · NY · Boston · RD",
      globeMetricExperience: "4+ Años",
      globeMetricDomain: "Banca y Salud",
      globeMetricComponents: "40+ Componentes UI",
      globeAriaLabel:
        "Globo 3D interactivo mostrando alcance remoto entre Nueva York, Boston y República Dominicana",
    },
    capabilities: {
      sectionLabel: "Capacidades Clave",
      heading: "Capacidades de Ingeniería",
      subheading:
        "Ejecución de producto de extremo a extremo, desde sistemas de diseño multiplataforma hasta APIs empresariales resilientes.",
      frontendTitle: "Frontend y Móvil",
      frontendDesc:
        "Interfaces web y móviles accesibles y fluidas diseñadas para mantener consistencia en iOS, Android y escritorio.",
      backendTitle: "Backend y Datos",
      backendDesc:
        "APIs REST seguras, modelado relacional, procedimientos almacenados y bases de datos PostgreSQL / SQL Server en la nube.",
      deliveryTitle: "Arquitectura y Entrega",
      deliveryDesc:
        "Gobernanza de librerías de componentes, documentación en Storybook, pruebas automatizadas y pipelines CI/CD.",
    },
    experience: {
      sectionLabel: "Experiencia Laboral",
      heading: "Experiencia y Trayectoria",
      subheading:
        "Ingeniería en producción en banca digital a gran escala, integraciones empresariales y plataformas reguladas de salud.",
      workHeading: "Experiencia Profesional",
      educationHeading: "Educación y Credenciales",
    },
    projects: {
      sectionLabel: "Proyecto Destacado",
      eyebrow: "Proyecto Destacado",
      heading: "Desarrollo Independiente",
      introduction:
        "Mi último proyecto independiente que demuestra arquitectura de producto, integración con IA e ingeniería full stack.",
      contribution: "Aportes técnicos clave",
      stack: "Tecnologías",
      independent: "Proyecto independiente",
      previewAria: (name: string) => `Vista previa de ${name}`,
      sourceCode: "Código",
      sourceCodeAria: (name: string) =>
        `Ver el código fuente de ${name} en GitHub`,
      visitWebsite: "Abrir demo en vivo",
      visitWebsiteAria: (name: string) => `Visitar sitio en vivo de ${name}`,
    },
    contactFooter: {
      sectionLabel: "Contacto",
      eyebrow: "Hablemos",
      heading: "Construyamos algo excepcional.",
      subheading:
        "Disponible para roles Senior Frontend, React Native y Full Stack — remoto o reubicación a Nueva York o Boston (Ciudadano EE.UU., sin patrocinio requerido).",
      emailCta: "Enviar correo",
      copyright: "Cristopher Areche. Creado con Next.js y TypeScript.",
    },
    errorBoundary: {
      title: "Algo salió mal",
      description: "Por favor, intenta recargar la página.",
      retry: "Intentar de nuevo",
    },
    themeSwitcher: {
      toLight: "Cambiar a modo claro",
      toDark: "Cambiar a modo oscuro",
    },
  },
};

export function getTranslations(language: LanguageCode) {
  return uiTranslations[language];
}
