import Image from "next/image";

import { completedProjects, upcomingProjects, type Project } from "@/entities/project";
import { AnimatedHeading } from "@/shared/ui/animated-heading";

import { ProjectPoster } from "./project-poster";

function ProjectFrame({ project }: { project: Project }) {
  const titleId = `${project.id}-title`;

  return (
    <article className="project-frame" id={project.id} aria-labelledby={titleId}>
      <ProjectPoster>
        <Image
          className="project-frame__poster"
          src={project.poster}
          alt={`Постер «${project.title}»`}
          width={720}
          height={1290}
          unoptimized
        />
      </ProjectPoster>
      <div className="project-frame__copy">
        <AnimatedHeading as="h3" id={titleId}>{project.title}</AnimatedHeading>
        <p className="project-frame__format">{project.format}</p>
        <div className="project-frame__description">
          {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {project.note && <p className="project-frame__note">{project.note}</p>}
        {project.watchLinks?.length ? (
          <div className="project-frame__links">
            {project.watchLinks.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <div id="projects">
      <section className="project-group frame" aria-labelledby="completed-title">
        <p className="project-group__label">Реализованные проекты</p>
        <AnimatedHeading as="h2" id="completed-title">Уже в кадре.</AnimatedHeading>
        {completedProjects.map((project) => <ProjectFrame key={project.id} project={project} />)}
      </section>
      <section className="project-group frame" aria-labelledby="upcoming-title">
        <p className="project-group__label">Проекты в разработке</p>
        <AnimatedHeading as="h2" id="upcoming-title">Следующий кадр.</AnimatedHeading>
        {upcomingProjects.map((project) => <ProjectFrame key={project.id} project={project} />)}
      </section>
    </div>
  );
}
