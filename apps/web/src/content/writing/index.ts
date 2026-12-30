import type { Article } from "./types";
import { whyIChoseProgramming } from "./why-i-chose-programming";

export const articles: Article[] = [whyIChoseProgramming].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
