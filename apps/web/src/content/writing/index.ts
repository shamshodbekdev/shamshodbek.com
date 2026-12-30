import type { Article } from "./types";
import { whyIChoseProgramming } from "./why-i-chose-programming";
import { myFirstStep } from "./my-first-step";
import { microservicesThoughts } from "./microservices-thoughts";
import { dockerLessons } from "./docker-lessons";

export const articles: Article[] = [
  myFirstStep,
  microservicesThoughts,
  dockerLessons,
  whyIChoseProgramming,
].sort((a, b) => b.date.localeCompare(a.date));

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
