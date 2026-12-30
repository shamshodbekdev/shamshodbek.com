import { siteConfig } from "@/content/site";
import type { Article } from "@/content/writing/types";
import type { Project } from "@/content/projects";
import { pick, type Locale } from "@/content/types";

export function personId() {
  return `${siteConfig.url}/#person`;
}

export function websiteId() {
  return `${siteConfig.url}/#website`;
}

export function personJsonLd(locale: Locale) {
  return {
    "@type": "Person",
    "@id": personId(),
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.avatarPath}`,
    jobTitle: pick(siteConfig.jobTitle, locale),
    email: `mailto:${siteConfig.email}`,
    sameAs: [...siteConfig.sameAs],
    knowsAbout: [...siteConfig.knowsAbout],
    description:
      locale === "uz"
        ? "Shamshodbek Maxammadjonov — O‘zbekistondan dasturiy ta’minot muhandisi. Python, Go, backend tizimlar, hosting infratuzilmasi va Telegram platformalari ustida ishlaydi."
        : "Shamshodbek Maxammadjonov is a software engineer from Uzbekistan working with Python, Go, backend systems, hosting infrastructure, and Telegram platforms.",
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    inLanguage: ["en", "uz"],
    publisher: { "@id": personId() },
    description:
      locale === "uz"
        ? "Shamshodbekning shaxsiy raqamli identifikatsiyasi: hayot yo‘li, dasturlash tajribasi, loyihalar va maqolalar."
        : "Personal digital identity of Shamshodbek: life journey, software engineering experience, projects, and writing.",
  };
}

export function profilePageJsonLd(locale: Locale, path: string) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: siteConfig.name,
    mainEntity: { "@id": personId() },
    isPartOf: { "@id": websiteId() },
    inLanguage: locale,
  };
}

export function articleJsonLd(article: Article, locale: Locale, path: string) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: pick(article.title, locale),
    description: pick(article.excerpt, locale),
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: locale,
    mainEntityOfPage: url,
    author: { "@id": personId() },
    publisher: { "@id": personId() },
    keywords: pick(article.tags, locale).join(", "),
  };
}

export function projectJsonLd(project: Project, locale: Locale, path: string) {
  const url = `${siteConfig.url}${path}`;
  return {
    "@type": "SoftwareSourceCode",
    "@id": `${url}#project`,
    name: project.title,
    description: pick(project.summary, locale),
    url,
    programmingLanguage: project.tech,
    author: { "@id": personId() },
    creator: { "@id": personId() },
    inLanguage: locale,
    ...(project.links?.repo ? { codeRepository: project.links.repo } : {}),
    ...(project.links?.live ? { sameAs: project.links.live } : {}),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function graph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
