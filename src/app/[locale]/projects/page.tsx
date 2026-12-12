import { notFound, permanentRedirect } from "next/navigation";
import { getLocalizedPathname, isValidLocale } from "@/utils/locale";

interface ProjectsRedirectProps {
  params: {
    locale: string;
  };
}

export default function ProjectsRedirectPage({ params }: ProjectsRedirectProps) {
  if (!isValidLocale(params.locale)) {
    notFound();
  }

  permanentRedirect(`${getLocalizedPathname(params.locale, "/")}#project`);
}
