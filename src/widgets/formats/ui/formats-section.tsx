import { projects } from "@/entities/project";
import { FilmStrip } from "@/shared/ui";

const formatLabels: Record<string, string> = {
  "who-am-i": "микродрама",
  "who-am-i-verbatim": "честные интервью",
  "first-about-first": "короткие портреты",
};

export function FormatsSection() {
  const formats = projects.filter((project) => project.kind === "short-form");

  return (
    <section className="formats-section" id="formats" aria-labelledby="formats-title">
      <div className="section-heading section-heading--dark">
        <p className="section-kicker">Новые форматы</p>
        <h2 id="formats-title">Истории для экрана в ладони</h2>
        <p>
          Короткий хронометраж здесь не ограничение, а другой ритм драматургии — точный,
          личный и рассчитанный на мобильный просмотр.
        </p>
      </div>
      <div className="formats-grid">
        {formats.map((project) => (
          <article className="format-feature" key={project.id} id={project.id}>
            <div className="format-feature__screen" data-tone={project.tone} aria-hidden="true">
              <span>9:41</span>
              <strong>{project.title}</strong>
              <i>{formatLabels[project.id]}</i>
            </div>
            <div className="format-feature__copy">
              <p className="section-kicker">{project.status}</p>
              <h3>{project.title}</h3>
              <p>{project.logline}</p>
              {project.note && <strong>{project.note}</strong>}
            </div>
          </article>
        ))}
      </div>
      <FilmStrip className="formats-section__strip" />
    </section>
  );
}
