import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>{t("copyright", { year: new Date().getFullYear() })}</p>
        <div className="flex gap-4">
          <a href="https://github.com/shamshodbekdev" className="hover:text-foreground">
            {t("github")}
          </a>
          <a href="mailto:shamshodbekdev@gmail.com" className="hover:text-foreground">
            {t("email")}
          </a>
        </div>
      </Container>
    </footer>
  );
}
