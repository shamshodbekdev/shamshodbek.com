import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Section>
          <Container>
            <p className="text-sm uppercase tracking-widest text-muted">
              shamshodbek.com
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Personal Digital Identity
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              Life Journey · Software Engineering · Experiences · Thoughts
            </p>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
