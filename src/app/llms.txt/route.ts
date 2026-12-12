import {
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  SITE_NAME,
  SITE_URL,
} from "@/utils/constants";
import { experiences, projects } from "@/utils/data";
import { getTranslations } from "@/utils/i18n";

export function GET() {
  const project = projects[0];
  const profile = `# ${SITE_NAME}

> ${getTranslations("en").metadata.siteDescription}

## Profile

- [English portfolio](${SITE_URL}/en)
- [Portafolio en español](${SITE_URL}/es)
- [English résumé (PDF)](${SITE_URL}${RESUME_URL})
- [LinkedIn](${LINKEDIN_URL})
- [GitHub](${GITHUB_URL})

## Experience

${experiences.map((job) => `- ${job.role} at ${job.company} (${job.period}). ${job.highlights[0]}`).join("\n")}

## Selected work

- [${project.name}](${SITE_URL}/en#project). ${project.description}
- [Source code](${project.sourceCode})
`;
  return new Response(profile, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
