import "../globals.css";
import { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import Providers from "../providers";
import SkipToContentLink from "@/components/SkipToContentLink";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_URL,
} from "@/utils/constants";
import { projects } from "@/utils/data";
import { getTranslations } from "@/utils/i18n";
import {
  getAbsoluteLocalizedUrl,
  isValidLocale,
  LOCALES,
} from "@/utils/locale";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-main",
  display: "swap",
});

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: {
    locale: string;
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: LocaleLayoutProps): Metadata {
  if (!isValidLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale;
  const t = getTranslations(locale);
  const localizedHomeUrl = getAbsoluteLocalizedUrl(locale, "/");
  const alternateLanguages = {
    en: getAbsoluteLocalizedUrl("en", "/"),
    es: getAbsoluteLocalizedUrl("es", "/"),
    "x-default": getAbsoluteLocalizedUrl("en", "/"),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.metadata.siteTitle,
      template: `%s | ${SITE_NAME}`,
    },
    description: t.metadata.siteDescription,
    keywords: [
      "Cristopher Areche",
      "Senior Software Engineer",
      "React Developer",
      "React Native",
      "TypeScript",
      "Design Systems",
      "Storybook",
      "C# .NET",
      "Full Stack Engineer",
      "Next.js",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    alternates: {
      canonical: localizedHomeUrl,
      languages: alternateLanguages,
    },
    openGraph: {
      title: t.metadata.siteTitle,
      description: t.metadata.siteDescription,
      url: localizedHomeUrl,
      siteName: SITE_NAME,
      locale: locale === "es" ? "es_DO" : "en_US",
      type: "website",
      images: [
        {
          url: SITE_OG_IMAGE,
          width: 1124,
          height: 1399,
          alt: `${SITE_NAME} — Senior Software Engineer`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: t.metadata.siteTitle,
      description: t.metadata.siteDescription,
      images: [SITE_OG_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  if (!isValidLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale;
  const t = getTranslations(locale);
  const pageUrl = getAbsoluteLocalizedUrl(locale, "/");
  const personId = SITE_URL + "/#person";
  const project = projects[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": pageUrl + "#profile",
        url: pageUrl,
        name: t.metadata.siteTitle,
        description: t.metadata.siteDescription,
        inLanguage: locale,
        isPartOf: { "@id": SITE_URL + "/#website" },
        mainEntity: { "@id": personId },
        mentions: { "@id": pageUrl + "#project" },
      },
      {
        "@type": "Person",
        "@id": personId,
        image: SITE_URL + SITE_OG_IMAGE,
        knowsLanguage: ["en", "es"],
        homeLocation: { "@type": "City", name: "Santo Domingo" },
        subjectOf: {
          "@type": "DigitalDocument",
          name: "Cristopher Areche — Résumé",
          inLanguage: "en",
          encodingFormat: "application/pdf",
          url: SITE_URL + RESUME_URL,
        },
        name: SITE_NAME,
        url: getAbsoluteLocalizedUrl(locale, "/"),
        email: `mailto:${CONTACT_EMAIL}`,
        jobTitle: t.metadata.jobTitle,
        description: t.metadata.siteDescription,
        knowsAbout: [
          "React",
          "React Native",
          "TypeScript",
          "Next.js",
          "Design Systems",
          "Storybook",
          "C#",
          ".NET",
          "Node.js",
          "PostgreSQL",
          "SQL Server",
        ],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "John Jay College of Criminal Justice",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Borough of Manhattan Community College",
          },
        ],
        sameAs: [GITHUB_URL, LINKEDIN_URL],
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": pageUrl + "#project",
        name: project.name,
        author: { "@id": personId },
        description: locale === "es" ? project.descriptionEs : project.description,
        codeRepository: project.sourceCode,
        url: project.deployment.status === "live" ? project.deployment.url : project.sourceCode,
        programmingLanguage: "TypeScript",
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: LOCALES,
      },
    ],
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${manrope.variable} font-main-font solar`}>
        <Providers language={locale}>
          <Toaster position="top-center" />
          <SkipToContentLink />
          <main
            id="main-content"
            className="relative min-h-screen overflow-x-clip"
          >
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
