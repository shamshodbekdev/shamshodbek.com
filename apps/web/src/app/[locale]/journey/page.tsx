import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Timeline } from "@/components/ui/Timeline";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { journeyEntries } from "@/content/journey";
import { pick, type Locale } from "@/content/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.journey" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function JourneyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const t = await getTranslations("pages.journey");

  const items = journeyEntries.map((entry) => ({
    period: pick(entry.period, locale),
    title: pick(entry.title, locale),
    description: pick(entry.description, locale),
    tags: entry.tags,
  }));

  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <PageHeader title={t("title")} description={t("description")} />
            <div className="mt-12">
              {items.length > 0 ? (
                <Timeline items={items} />
              ) : (
                <p className="text-muted">{t("empty")}</p>
              )}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
