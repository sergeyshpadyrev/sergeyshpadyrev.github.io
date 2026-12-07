import type { Props } from './types';

const communityCircles = [
  {
    name: 'Ближний круг - Сподвижники',
    description: 'Закрытые пространства для общения',
    links: [
      {
        label: 'Закрытый блог',
        href: 'https://boosty.to/sergeyshpadyrev',
      },
      {
        label: 'Закрытый чат',
        href: 'https://boosty.to/sergeyshpadyrev',
      },
    ],
  },
  {
    name: 'Средний круг - Сторонники',
    description: 'Открытые пространства с заметками и анонсами',
    links: [
      {
        label: 'Телеграм',
        href: 'https://t.me/essaurgey',
      },
      {
        label: 'MAX',
        href: 'https://max.ru/channel_sergeyshpadyrev',
      },
      {
        label: 'ВК',
        href: 'https://vk.com/club231375709',
      },
    ],
  },
  {
    name: 'Большой круг - Читатели',
    description: 'Площадки с публикациями и переводами моих текстов',
    links: [
      {
        label: 'Хабр',
        href: 'https://habr.com/ru/users/SergioShpadi/publications/articles/',
      },
      {
        label: 'Пикабу',
        href: 'https://pikabu.ru/@sergeyshpadyrev',
      },
      {
        label: 'Дзен',
        href: 'https://dzen.ru/sergeyshpadyrev',
      },
      {
        label: 'Медиум',
        href: 'https://medium.com/@sergeyshpadyrev',
      },
    ],
  },
  {
    name: 'Внешний круг - Площадки',
    description: 'Сообщества и организации, где я выступаю',
    links: [
      {
        label: 'Унивёрс',
        accessibleLabel: 'Университет мировоззрения «Унивёрс»',
        href: 'https://www.univers.id/',
      },
      {
        label: 'ИССТ',
        accessibleLabel: 'Институт сознания и социальных технологий',
        href: 'https://isst.ru/',
      },
      {
        label: 'Клуб 42',
        accessibleLabel: 'Философский лекторий «Клуб 42»',
        href: 'https://club-42.ru/',
      },
    ],
  },
];

const useLogic = (props: Props) => ({ props, communityCircles });

export default useLogic;
