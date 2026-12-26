import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Головна", href: "/" },
  { label: "Роботи", href: "/works" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const description = `
Меню сайту: список пунктів-посилань. На широкому екрані пункти в рядок, на вузькому меню згортається в кнопку-бургер.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | масив пунктів \`{ label, href }\` | немає |
| \`activeHref\` | \`href\` активного пункту | немає (активного немає) |
| \`label\` | назва меню для скрінрідерів | «Головне меню» |
| \`menuExtra\` | вміст під пунктами у відкритому меню на вузькому екрані | немає |
| \`menuLabel\` | назва кнопки-бургера для скрінрідерів | «Меню» |

## Варіанти і стани

- **default**: простий текст \`text\`, на широкому екрані пункти розділені крапкою «·».
- **hover**: пункт підкреслюється; у відкритому меню на вузькому екрані заливка \`surface-deco\`.
- **focus**: контур \`text\` товщиною 2 з відступом, видно при навігації клавішею Tab. Контраст контуру з фоном 15,45:1 (потрібно не менше 3:1).
- **активний пункт**: підкреслення й вага 600, колір \`text\`; у розмітці \`aria-current="page"\`.
- **широкий екран** (від 768 px): пункти в рядок.
- **вузький екран**: кнопка з іконкою бургера праворуч (коли меню відкрите, іконка хрестика), з \`aria-label\` і \`aria-expanded\`. Відкрите меню вирівняне по правому краю, лежить поверх контенту і не зсуває сторінку вниз. Закривається клавішею Escape (фокус повертається на кнопку), вибором пункту або повторним натисканням кнопки. Перевірити можна через Viewport у тулбарі Storybook.

## Токени

- Кольори: \`surface-deco\`, \`canvas\`, \`text\`, \`text-muted\`.
- Радіуси: \`rounded-control\` (пункти, кнопка), \`rounded-card\` (відкрите меню).
- Шрифт: \`font-sans\`; розмір тексту \`text-ui-m\`.
- Відступи: на широкому екрані \`gap-3\` (12 px) між пунктами і після крапки, без відступів у самих пунктах; на вузькому \`px-4 py-2\`, \`gap-2\`, \`p-2\` у відкритому меню і в кнопці; іконка \`size-6\`.

Розміри, крапки й hover взяті з референсу manakova-portfolio.vercel.app.

## Коли використовувати

- Одне головне меню в шапці сайту.
- Пунктів має бути небагато (до п'яти-шести), назви короткі.
- Активним став пункт поточної сторінки: передай його \`href\` у \`activeHref\`.

## Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  items={[
    { label: "Головна", href: "/" },
    { label: "Роботи", href: "/works" },
  ]}
  activeHref="/works"
/>
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: description },
      story: { inline: false, iframeHeight: 320 },
    },
  },
  argTypes: {
    activeHref: {
      control: "select",
      options: [undefined, ...items.map((item) => item.href)],
    },
    items: { control: false },
    label: { control: "text" },
    menuLabel: { control: "text" },
  },
  args: {
    items,
    activeHref: "/works",
    label: "Головне меню",
    menuLabel: "Меню",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
