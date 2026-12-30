import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ArticleBody } from "@/components/writing/ArticleBody";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, graph, personJsonLd } from "@/lib/seo";
import { articles, getArticleBySlug } from "@/content/writing";
import { pick, type Locale } from "@/content/types";
import { formatDate } from "@/lib/format";
import { readingTime } from "@/lib/reading";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    articles.map((article) => ({ locale, slug: article.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {};
  }

  const loc: Locale = locale === "uz" ? "uz" : "en";
  const title = pick(article.title, loc);
  const description = pick(article.excerpt, loc);

  return {
    title,
    description,
    alternates: {
      canonical: `/${loc}/writing/${article.slug}`,
      languages: {
        en: `/en/writing/${article.slug}`,
        uz: `/uz/writing/${article.slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale: Locale = localeParam === "uz" ? "uz" : "en";
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const t = await getTranslations("common");
  const title = pick(article.title, locale);
  const excerpt = pick(article.excerpt, locale);
  const body = article.body[locale];
  const tags = pick(article.tags, locale);
  const minutes = readingTime(body, locale);

  return (
    <>
      <JsonLd
        data={graph([
          personJsonLd(locale),
          articleJsonLd(article, locale, `/${locale}/writing/${article.slug}`),
          breadcrumbJsonLd([
            { name: "Writing", path: `/${locale}/writing` },
            { name: title, path: `/${locale}/writing/${article.slug}` },
          ]),
        ])}
      />
      <Header />
      <main>
        <Section className="pt-12 sm:pt-16">
          <Container className="max-w-3xl">
            <Link
              href="/writing"
              className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              ← {t("backToWriting")}
            </Link>

            <article className="mt-8">
              <header>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-widest text-muted">
                  <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
                  <span aria-hidden>·</span>
                  <span>{t("minRead", { minutes: String(minutes) })}</span>
                </div>

                <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                  {title}
                </h1>

                <p className="mt-4 text-lg leading-relaxed text-muted">{excerpt}</p>

                {tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                )}
              </header>

              <div className="mt-10 border-t border-border pt-10">
                <ArticleBody blocks={body} />
              </div>
            </article>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
