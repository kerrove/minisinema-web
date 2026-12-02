import { HeroIntro } from "./hero-intro";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner site-width">
        <a className="wordmark" href="#top">СнимиСинема</a>
        <nav className="site-nav" aria-label="Основная навигация">
          <a href="#about">О компании</a>
          <a href="#projects">Проекты</a>
          <a href="#contact">Контакты</a>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero frame" id="top" aria-labelledby="hero-title">
      <HeroIntro>
        <h1 id="hero-title">
          <span>Большие истории</span>{" "}
          <span>на любых экранах.</span>
        </h1>
        <p>Кино <span aria-hidden="true">/</span> Сериалы <span aria-hidden="true">/</span> Микродрамы</p>
      </HeroIntro>
    </section>
  );
}
