import { BrandMark, FilmStrip } from "@/shared/ui";

const navigation = [
  ["Проекты", "#projects"],
  ["Форматы", "#formats"],
  ["Поддержка", "#support"],
  ["Команда", "#people"],
] as const;

export function Hero() {
  return (
    <header className="hero" id="top">
      <nav className="hero__nav" aria-label="Основная навигация">
        <a className="hero__logo-link" href="#top" aria-label="СнимиСинема — наверх">
          <BrandMark inverse />
        </a>
        <div className="hero__links">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <a className="hero__contact" href="#contact">Сотрудничество</a>
      </nav>
      <div className="hero__frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="hero__content">
        <p className="hero__eyebrow">Продюсерский центр · Москва</p>
        <h1>Истории,<span>которые должны</span>стать кино</h1>
        <p className="hero__lead">
          Объединяем авторов и производственную команду, чтобы создавать кино, сериалы и
          новые экранные форматы для широкой аудитории.
        </p>
        <div className="hero__actions">
          <a className="button button--signal" href="#projects">Смотреть проекты</a>
          <a className="text-link" href="/snimi-cinema-presentation.pdf" target="_blank">
            Открыть презентацию
          </a>
        </div>
      </div>
      <div className="hero__projector" aria-hidden="true">
        <span className="hero__beam" />
        <span className="hero__reel hero__reel--small" />
        <span className="hero__reel hero__reel--large" />
        <span className="hero__camera" />
        <span className="hero__tripod" />
      </div>
      <FilmStrip className="hero__strip">
        <p>Кино · телепроизводство · микродрама · социальные форматы</p>
      </FilmStrip>
    </header>
  );
}
