import type { MetadataRoute } from "next";
import { RESUME_DATA } from "@/data/resume-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = RESUME_DATA.personalWebsiteUrl;
  const languages = { tr: `${baseUrl}/`, en: `${baseUrl}/en/` };

  return [
    {
      url: languages.tr,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: languages.en,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
    ...RESUME_DATA.projects
      .filter((p) => p.slug)
      .map((p) => ({
        url: `${baseUrl}/projeler/${p.slug}/`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
