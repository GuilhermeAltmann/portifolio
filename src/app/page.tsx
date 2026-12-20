import { AboutSection } from "@/components/AboutSection";
import { ArticlesSection } from "@/components/ArticlesSection";
import { ContactSection } from "@/components/ContactSection";
import { EntriesSection } from "@/components/EntriesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MentorshipSection } from "@/components/MentorshipSection";
import { PROJECTS_DATA, TALKS_DATA } from "@/data/portfolio";
import { getMediumArticles } from "@/services/medium-rss";

export const revalidate = 3600;

export default async function HomePage() {
  const articles = await getMediumArticles();

  return (
    <>
      <Header />

      <main>
        <Hero />
        <AboutSection />
        <ArticlesSection articles={articles} />
        <EntriesSection
          id={PROJECTS_DATA.id}
          eyebrow={PROJECTS_DATA.eyebrow}
          heading={PROJECTS_DATA.heading}
          entries={PROJECTS_DATA.entries}
          footerLink={PROJECTS_DATA.footerLink}
        />
        <EntriesSection
          id={TALKS_DATA.id}
          eyebrow={TALKS_DATA.eyebrow}
          heading={TALKS_DATA.heading}
          entries={TALKS_DATA.entries}
        />
        <MentorshipSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
