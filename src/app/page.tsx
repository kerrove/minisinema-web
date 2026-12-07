import { Hero, SiteHeader } from "@/widgets/hero";
import { ProjectsSection } from "@/widgets/projects";
import { ContactSection } from "@/widgets/studio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">К содержанию</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <div className="site-width">
          <ProjectsSection />
        </div>
      </main>
      <ContactSection />
    </>
  );
}
