import { AnimatedHeading } from "@/shared/ui/animated-heading";

export function AboutSection() {
  return (
    <section className="about frame" id="about" aria-labelledby="about-title">
      <AnimatedHeading as="h2" id="about-title">
        <span>Кино.</span>{" "}
        <span>В разных измерениях.</span>
      </AnimatedHeading>
      <p>Создаём фильмы, сериалы и микродрамы.<br />Работаем с разными жанрами и форматами.</p>
    </section>
  );
}

export function ContactSection() {
  return (
    <footer className="contact site-width frame" id="contact" aria-labelledby="contact-title">
      <AnimatedHeading as="h2" id="contact-title">Контакты</AnimatedHeading>
      <div className="contact__statement">
        <p>Мы верим в истории, которые сближают поколения, открывают новые миры и помогают лучше понять друг друга.</p>
        <p>Именно такое кино мы хотим создавать.</p>
      </div>
      <div className="contact__details">
        <div>
          <p>ООО «СнимиСинема»</p>
          <p className="contact__role">Татьяна Тренина · генеральный продюсер</p>
        </div>
        <a href="tel:+79059671110">+7 905 967-11-10</a>
        <a href="/snimi-cinema-presentation.pdf" download>Скачать полную презентацию (PDF) <span aria-hidden="true">↓</span></a>
      </div>
    </footer>
  );
}
