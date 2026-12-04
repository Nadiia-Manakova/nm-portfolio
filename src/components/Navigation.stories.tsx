import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "Головна", href: "/" },
  { label: "Роботи", href: "/works" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const description = `
Меню сайту: список пунктів-посилань. На широкому екрані пункти в рядок, на вузькому меню згортається в кнопку «Меню».

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | масив пунктів \`{ label, href }\` | немає |
| \`activeHref\` | \`href\` активного пункту | немає (активного немає) |
| \`label\` | назва меню для скрінрідерів | «Головне меню» |
| \`menuLabel\` | текст кнопки на вузькому екрані | «Меню» |

## Варіанти і стани

- **default**: простий текст \`text\`, на широкому екрані пункти розділені крапкою «·».
- **hover**: текст стає \`accent\`; у відкритому меню на вузькому екрані ще й заливка \`surface-deco\`.
- **focus**: контур \`text\` товщиною 2 з відступом, видно при навігації клавішею Tab. Контраст контуру з фоном 15,45:1 (потрібно не менше 3:1).
- **активний пункт**: текст \`accent\`, вага 600; у розмітці \`aria-current="page"\`. Контраст \`accent\` на \`canvas\` близько 2,4:1, тобто нижче норми 4,5:1 для дрібного тексту; вага 600 і крапки-роздільники це лише частково компенсують.
- **широкий екран** (від 768 px): пункти в рядок.
- **вузький екран**: кнопка «Меню» з \`aria-expanded\`. Відкрите меню лежить поверх контенту і не зсуває сторінку вниз. Закривається клавішею Escape (фокус повертається на кнопку), вибором пункту або повторним натисканням кнопки. Перевірити можна через Viewport у тулбарі Storybook.

## Токени

- Кольори: \`accent\`, \`surface-deco\`, \`surface-alt\`, \`line\`, \`text\`.
- Радіуси: \`rounded-control\` (пункти, кнопка), \`rounded-card\` (відкрите меню).
- Шрифт: \`font-sans\`; розмір тексту \`text-ui-m\`.
- Відступи: на широкому екрані \`gap-3.5\` (14 px) між пунктами і після крапки, без відступів у самих пунктах; на вузькому \`px-4 py-2\`, \`gap-2\`, \`p-2\` у відкритому меню.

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
