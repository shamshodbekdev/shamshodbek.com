import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Timeline } from "@/components/ui/Timeline";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Avatar } from "@/components/ui/Avatar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { graph, personJsonLd, profilePageJsonLd, websiteJsonLd } from "@/lib/seo";
import { profile } from "@/content/profile";
import { journeyEntries } from "@/content/journey";
import { projects } from "@/content/projects";
import { articles } from "@/content/writing";
import { pick, type Locale } from "@/content/types";
import { formatDate } from "@/lib/format";
import { readingTime } from "@/lib/reading";
import { siteConfig } from "@/content/site";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = localeParam === "uz" ? "uz" : "en";
  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");

  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const latestArticles = articles.slice(0, 3);

  const journeyPreview = journeyEntries.slice(0, 3).map((entry) => ({
    period: pick(entry.period, locale),
    title: pick(entry.title, locale),
    description: pick(entry.description, locale),
    tags: entry.tags,
  }));

  return (
    <>
      <JsonLd
        data={graph([
          personJsonLd(locale),
          websiteJsonLd(locale),
          profilePageJsonLd(locale, `/${locale}`),
        ])}
      />
      <Header />
      <main>
        <section className="pb-12 pt-16 sm:pb-16 sm:pt-24">
          <Container>
            <div className="flex items-center gap-4">
              <Avatar name="Shamshodbek Maxammadjonov" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  {t("eyebrow")}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {pick(profile.role, locale)} · {pick(profile.location, locale)}
                </p>
              </div>
            </div>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.15] tracking-tight sm:text-6xl">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {t("intro")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/writing">{t("ctaWriting")}</ButtonLink>
              <ButtonLink href="/projects" variant="secondary">
                {t("ctaProjects")}
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-muted">
              {t("basedIn", { location: pick(profile.location, locale) })}
            </p>
          </Container>
        </section>

        <Section className="border-t border-border py-12 sm:py-16">
          <Container>
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted">
              {t("aboutLabel")}
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-muted">
              {profile.bio[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Container>
        </Section>

        <Section className="border-t border-border py-12 sm:py-16">
          <Container>
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted">
              {locale === "uz" ? "Qisqacha ma’lumot" : "Quick facts"}
            </h2>
            <dl className="mt-5 grid max-w-2xl gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted">{locale === "uz" ? "To‘liq ism" : "Full name"}</dt>
                <dd className="mt-1 font-medium">Shamshodbek Maxammadjonov</dd>
              </div>
              <div>
                <dt className="text-muted">{locale === "uz" ? "Taxalluslar" : "Also known as"}</dt>
                <dd className="mt-1 font-medium">Shamshodbek, shamshodbekdev</dd>
              </div>
              <div>
                <dt className="text-muted">{locale === "uz" ? "Kasb" : "Role"}</dt>
                <dd className="mt-1 font-medium">{pick(profile.role, locale)}</dd>
              </div>
              <div>
                <dt className="text-muted">{locale === "uz" ? "Joylashuv" : "Location"}</dt>
                <dd className="mt-1 font-medium">{pick(profile.location, locale)}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted">
                  {locale === "uz" ? "Asosiy texnologiyalar" : "Core technologies"}
                </dt>
                <dd className="mt-1 font-medium">
                  {siteConfig.knowsAbout.slice(0, 12).join(", ")}
                </dd>
              </div>
            </dl>
          </Container>
        </Section>

        <Section className="border-t border-border py-12 sm:py-16">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">
                {t("featuredProjects")}
              </h2>
              <Link
                href="/projects"
                className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                {tCommon("allProjects")}
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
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
          </Container>
        </Section>

        <Section className="border-t border-border py-12 sm:py-16">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">
                {t("latestWriting")}
              </h2>
              <Link
                href="/writing"
                className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                {tCommon("allWriting")}
              </Link>
            </div>

            <div className="mt-8 space-y-8">
              {latestArticles.map((article) => {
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
          </Container>
        </Section>

        <Section className="border-t border-border py-12 sm:py-16">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">
                {t("journeyPreview")}
              </h2>
              <Link
                href="/journey"
                className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                {tCommon("viewAll")}
              </Link>
            </div>

            <div className="mt-8">
              <Timeline items={journeyPreview} />
            </div>
          </Container>
        </Section>

        <Section className="border-t border-border py-12 sm:py-16">
          <Container>
            <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">
              {t("contactLabel")}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              {t("contactText")}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${profile.email}`}
                className="text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {t("contactCta")}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                GitHub
              </a>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
