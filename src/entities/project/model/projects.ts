import type { Project } from "./types";

export const completedProjects: readonly Project[] = [
  {
    id: "who-am-i",
    title: "Кто я?",
    format: "Микродрама / 23 эпизода",
    description: ["История взросления, поиска себя и счастья, которое гораздо ближе, чем кажется."],
    poster: "/images/portfolio/who-am-i.webp",
    note: "VK Видео / Rutube",
  },
];

export const upcomingProjects: readonly Project[] = [
  {
    id: "neduri",
    title: "Недури",
    format: "В разработке",
    description: [
      "Что делать, если родители решили развестись, дедушка телепортировался на Счастливые острова, а взрослые окончательно разучились верить в чудеса? Люба Недури объявляет войну обстоятельствам, превращая обыденную жизнь в невероятное приключение.",
      "Добрая, смешная и трогательная история о взрослении, семейных отношениях и поиске своего предназначения. О том, как важно не разучиться мечтать и почему порой, чтобы стать счастливым, достаточно сделать счастливым кого-то другого.",
    ],
    note: "Полнометражный семейный фильм · 12+",
    poster: "/images/portfolio/neduri.webp",
  },
  {
    id: "quest-fatherhood",
    title: "Квест на отцовство",
    format: "Комедия",
    description: ["Стать отцом — ещё не значит научиться им быть."],
    poster: "/images/portfolio/quest-fatherhood.webp",
  },
  {
    id: "ocean-without-borders",
    title: "Океан без границ",
    format: "В разработке",
    description: [
      "На берегу Тихого океана переплетаются две истории любви, разделённые десятилетиями. Светлый приключенческий фильм о взрослении, верности семейным ценностям и дружбе, не знающей границ.",
    ],
    poster: "/images/portfolio/ocean-without-borders.webp",
  },
  {
    id: "mayak-marusi",
    title: "Маяк Маруси",
    format: "Историческая драма / полный метр",
    description: [
      "История подвига юной героини в годы Первой мировой войны. Основано на реальных событиях.",
    ],
    poster: "/images/portfolio/mayak-marusi.webp",
  },
];
