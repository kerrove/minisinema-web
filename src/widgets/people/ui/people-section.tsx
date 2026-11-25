import { FilmStrip } from "@/shared/ui";

const authors = [
  ["Яна Поляруш", "сценарист, режиссёр-постановщик"],
  ["Инга Киркиж", "сценарист, редактор"],
  ["Ольга Собенина", "сценарист, драматург"],
  ["Лада Кутузова", "писатель-сценарист"],
  ["Юлия и Анастасия Лавряшины", "сценаристы"],
] as const;

const team = [
  ["Татьяна Тренина", "директор и генеральный продюсер"],
  ["Елена Лобанёва", "главный бухгалтер"],
  ["Марина Глухова", "исполнительный продюсер"],
  ["Лидия Неборская", "дизайнер, художник"],
  ["Роман Вегеле", "режиссёр монтажа и звукорежиссёр"],
  ["Марк Глухов", "оператор, дизайнер VFX"],
] as const;

function InitialPortrait({ name, index }: { name: string; index: number }) {
  const initials = name.split(" ").slice(0, 2).map((part) => part[0]).join("");
  return <span className="initial-portrait" data-portrait={index % 4} aria-hidden="true">{initials}</span>;
}

export function PeopleSection() {
  return (
    <section className="people-section" id="people" aria-labelledby="people-title">
      <div className="authors-block">
        <div className="section-heading section-heading--light">
          <p className="section-kicker">Наши авторы</p>
          <h2 id="people-title">Сильный сценарий начинается с голоса</h2>
          <p>Команда авторов работает с полнометражным кино, сериалами, детской литературой и новыми цифровыми форматами.</p>
        </div>
        <div className="authors-list">
          {authors.map(([name, role], index) => (
            <article className="author-row" key={name}>
              <InitialPortrait name={name} index={index} />
              <div><h3>{name}</h3><p>{role}</p></div>
            </article>
          ))}
        </div>
      </div>
      <div className="team-block">
        <p className="section-kicker">Наша команда</p>
        <FilmStrip className="team-film" label="Команда СнимиСинема">
          <div className="team-list">
            {team.map(([name, role], index) => (
              <article className="team-member" key={name}>
                <InitialPortrait name={name} index={index + 1} />
                <h3>{name}</h3><p>{role}</p>
              </article>
            ))}
          </div>
        </FilmStrip>
      </div>
      <div className="contact-block" id="contact">
        <p>Готовы к сотрудничеству</p>
        <h2>Давайте снимем следующую историю</h2>
        <a href="tel:+79059671110">+7 905 967-11-10</a>
        <span>Татьяна Тренина · генеральный продюсер</span>
      </div>
    </section>
  );
}
