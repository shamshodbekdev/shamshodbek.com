import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { projects } from "@/content/projects";
import { pick, type Locale } from "@/content/types";
import { breadcrumbJsonLd, graph, personJsonLd, projectJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const loc: Locale = locale === "uz" ? "uz" : "en";
  return {
    title: project.title,
    description: pick(project.summary, loc),
    alternates: {
      canonical: `/${loc}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        uz: `/uz/projects/${project.slug}`,
      },
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale: Locale = localeParam === "uz" ? "uz" : "en";
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const t = await getTranslations("common");
  const tPages = await getTranslations("pages.projects");

  return (
    <>
      <JsonLd
        data={graph([
          personJsonLd(locale),
          projectJsonLd(project, locale, `/${locale}/projects/${project.slug}`),
          breadcrumbJsonLd([
            { name: tPages("title"), path: `/${locale}/projects` },
            { name: project.title, path: `/${locale}/projects/${project.slug}` },
          ]),
        ])}
      />
      <Header />
      <main>
        <Section className="pt-12 sm:pt-16">
          <Container className="max-w-3xl">
            <Link
              href="/projects"
              className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              ← {tPages("title")}
            </Link>

            <header className="mt-8 border-b border-border pb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                {project.year} · {pick(project.role, locale)}
              </p>
              <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {pick(project.summary, locale)}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>

              {(project.links?.live || project.links?.repo) && (
                <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {t("live")} ↗
                    </a>
                  )}
                  {project.links?.repo && (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {t("source")} ↗
                    </a>
                  )}
                </div>
              )}
            </header>

            <div className="mt-10 space-y-6 leading-relaxed text-muted">
              {pick(project.details, locale).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {pick(project.highlights, locale).length > 0 && (
              <div className="mt-10">
                <h2 className="text-xs uppercase tracking-[0.2em] text-muted">
                  Highlights
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-foreground/90">
                  {pick(project.highlights, locale).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
