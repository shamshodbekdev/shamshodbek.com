import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { projects } from "@/content/projects";
import { pick, type Locale } from "@/content/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.projects" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const t = await getTranslations("pages.projects");
  const tCommon = await getTranslations("common");

  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <PageHeader title={t("title")} description={t("description")} />
            {projects.length > 0 ? (
              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    title={project.title}
                    summary={pick(project.summary, locale)}
                    tech={project.tech}
                    links={project.links}
                    liveLabel={tCommon("live")}
                    sourceLabel={tCommon("source")}
                  />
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
