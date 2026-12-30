import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { articles } from "@/content/writing";
import { pick, type Locale } from "@/content/types";
import { formatDate } from "@/lib/format";
import { readingTime } from "@/lib/reading";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.writing" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function WritingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const t = await getTranslations("pages.writing");
  const tCommon = await getTranslations("common");

  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <PageHeader title={t("title")} description={t("description")} />

            {articles.length > 0 ? (
              <div className="mt-12 space-y-10">
                {articles.map((article) => {
                  const body = article.body[locale];
                  const minutes = readingTime(body, locale);

                  return (
                    <ArticleCard
                      key={article.slug}
                      href={`/writing/${article.slug}`}
                      title={pick(article.title, locale)}
                      excerpt={pick(article.excerpt, locale)}
                      dateLabel={formatDate(article.date, locale)}
                      isoDate={article.date}
                      readingLabel={tCommon("minRead", { minutes: String(minutes) })}
                      tags={pick(article.tags, locale)}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="mt-12 text-muted">{t("empty")}</p>
            )}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
