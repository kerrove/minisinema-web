import { AnimatedHeading } from "@/shared/ui/animated-heading";

export function ContactSection() {
  return (
    <footer className="contact site-width frame" id="contact" aria-labelledby="contact-title">
      <AnimatedHeading as="h2" id="contact-title">Контакты</AnimatedHeading>
      <p className="contact__statement">
        Мы верим в истории, которые сближают поколения, открывают новые миры и помогают лучше понять друг друга.
      </p>
      <div className="contact__details">
        <div>
          <p>ООО «СнимиСинема»</p>
          <p className="contact__role">Татьяна Тренина · генеральный продюсер</p>
        </div>
        <a href="/snimi-cinema-presentation.pdf" download>Скачать полную презентацию (PDF) <span aria-hidden="true">↓</span></a>
      </div>
    </footer>
  );
}
