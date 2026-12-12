import { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/constants";
import { LOCALES } from "@/utils/locale";

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    changeFrequency: "monthly",
    priority: 1,
  }));
}
