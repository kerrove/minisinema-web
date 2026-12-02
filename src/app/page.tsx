import { Hero, SiteHeader } from "@/widgets/hero";
import { ProjectsSection } from "@/widgets/projects";
import { AboutSection, ContactSection } from "@/widgets/studio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">К содержанию</a>
      <SiteHeader />
      <main className="site-width" id="main">
        <Hero />
        <AboutSection />
        <ProjectsSection />
      </main>
      <ContactSection />
    </>
  );
}
