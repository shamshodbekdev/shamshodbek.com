import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { experienceAreas } from "@/content/experience";
import { pick, type Locale } from "@/content/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.experience" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const t = await getTranslations("pages.experience");

  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <PageHeader title={t("title")} description={t("description")} />
            {experienceAreas.length > 0 ? (
              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                {experienceAreas.map((area) => (
                  <Card key={area.title.en} className="h-full">
                    <h3 className="text-lg font-medium tracking-tight">
                      {pick(area.title, locale)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pick(area.description, locale)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {area.tech.map((item) => (
                        <Badge key={item}>{item}</Badge>
                      ))}
                    </div>
                  </Card>
                ))}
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
