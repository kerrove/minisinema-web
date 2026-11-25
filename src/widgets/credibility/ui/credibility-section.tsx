import Image from "next/image";

const evidence = [
  {
    image: "/images/support/support-1.webp",
    page: 10,
    title: "Театр и просвещение",
    description:
      "Рекомендация проекта «Маяк Маруси»; Минпросвещения сообщает о готовности рассмотреть информационную поддержку «Океана без границ».",
  },
  {
    image: "/images/support/support-2.webp",
    page: 11,
    title: "Режиссёр и регион",
    description:
      "Готовность режиссёра к постановке «Маяка Маруси» и письмо Минкульта Мурманской области о поддержке проекта.",
  },
  {
    image: "/images/support/support-3.webp",
    page: 12,
    title: "Профессиональные рекомендации",
    description:
      "Рекомендации о предыдущей работе продюсера и готовность помочь продвижению образовательного цикла.",
  },
] as const;

export function CredibilitySection() {
  return (
    <section className="credibility-section" id="support" aria-labelledby="support-title">
      <div className="credibility-section__intro">
        <p className="section-kicker">Нас поддерживают</p>
        <h2 id="support-title">Истории проходят проверку реальностью</h2>
        <p>
          В презентации собраны письма поддержки культурных, образовательных и общественных
          организаций. Мы сохраняем их в исходном виде.
        </p>
        <a className="button button--dark" href="/snimi-cinema-presentation.pdf" download>
          Скачать презентацию
        </a>
      </div>
      <div className="evidence-gallery" aria-label="Письма и рекомендации">
        {evidence.map((item) => (
          <a
            className="evidence-document"
            href={`/snimi-cinema-presentation.pdf#page=${item.page}`}
            target="_blank"
            rel="noreferrer"
            key={item.image}
          >
            <Image src={item.image} alt="" width={1179} height={834} unoptimized />
            <span>
              <strong>{item.title}</strong>
              <small>{item.description}</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
