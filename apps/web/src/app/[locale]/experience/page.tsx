import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  const t = useTranslations("pages.experience");

  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <PageHeader title={t("title")} description={t("description")} />
            <p className="mt-12 text-muted">{t("empty")}</p>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
