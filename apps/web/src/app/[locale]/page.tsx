import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  const t = useTranslations();

  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <p className="text-sm uppercase tracking-widest text-muted">
              {t("hero.eyebrow")}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              {t("hero.subtitle")}
            </p>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
