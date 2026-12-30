import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} Shamshodbek</p>
        <div className="flex gap-4">
          <a href="https://github.com/shamshodbekdev" className="hover:text-foreground">
            GitHub
          </a>
          <a href="mailto:shamshodbekdev@gmail.com" className="hover:text-foreground">
            Email
          </a>
        </div>
      </Container>
    </footer>
  );
}
