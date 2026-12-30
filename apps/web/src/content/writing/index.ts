import type { Article } from "./types";
import { whyIChoseProgramming } from "./why-i-chose-programming";
import { myFirstStep } from "./my-first-step";

export const articles: Article[] = [myFirstStep, whyIChoseProgramming].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
