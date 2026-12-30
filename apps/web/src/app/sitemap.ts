import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { routing } from "@/i18n/routing";
import { articles } from "@/content/writing";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/journey", "/projects", "/writing", "/experience"];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((loc) => [loc, `${siteConfig.url}/${loc}${path}`])
          ),
        },
      });
    }

    for (const article of articles) {
      entries.push({
        url: `${siteConfig.url}/${locale}/writing/${article.slug}`,
        lastModified: new Date(article.date),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((loc) => [
              loc,
              `${siteConfig.url}/${loc}/writing/${article.slug}`,
            ])
          ),
        },
      });
    }

    for (const project of projects) {
      entries.push({
        url: `${siteConfig.url}/${locale}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((loc) => [
              loc,
              `${siteConfig.url}/${loc}/projects/${project.slug}`,
            ])
          ),
        },
      });
    }
  }

  return entries;
}
