import { CredibilitySection } from "@/widgets/credibility";
import { FormatsSection } from "@/widgets/formats";
import { Hero } from "@/widgets/hero";
import { PeopleSection } from "@/widgets/people";
import { ProjectsSection } from "@/widgets/projects";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectsSection />
      <FormatsSection />
      <CredibilitySection />
      <PeopleSection />
      <a className="back-to-top" href="#top" aria-label="Вернуться наверх">Наверх</a>
    </main>
  );
}
