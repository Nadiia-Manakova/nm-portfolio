import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import sampleCover from "@/assets/work-cover-sample.svg";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи для списку проєктів: обкладинка, назва і короткий опис. Уся картка клікабельна і веде на сторінку роботи.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва роботи | немає |
| \`description\` | короткий опис, 1–2 речення | немає |
| \`href\` | адреса, куди веде картка | немає |
| \`image\` | обкладинка, імпортована з \`src/assets\` | немає |
| \`imageAlt\` | опис обкладинки для скрінрідерів | порожньо (декоративна) |

## Варіанти і стани

- **default**: заливка \`surface-deco\`, межа \`line\`, назва \`text\`, опис \`text-muted\` (контраст 5,61:1).
- **hover**: картка піднімається на 2 px за 0,15 с (без руху, якщо в системі вимкнена анімація); колір не змінюється.
- **focus**: контур \`text\` товщиною 2 з відступом від картки, видно при навігації клавішею Tab. Контраст контуру з фоном сторінки 15,45:1 (потрібно не менше 3:1).
- Один розмір і один вигляд: окремих варіантів немає.

## Токени

- Кольори: \`surface-deco\`, \`line\`, \`text\`, \`text-muted\`.
- Радіус: \`rounded-card\` (картка і обкладинка).
- Пропорція обкладинки: \`aspect-cover\`.
- Шрифт: \`font-sans\`; розмір тексту \`font-display text-card-title\` (назва), \`text-ui-m\` (опис).
- Відступи: \`p-4\` у картці, \`gap-4\` між обкладинкою і текстом, \`gap-2\` між назвою й описом.

## Коли використовувати

- Список або сітка робіт, де кожна картка веде на окрему сторінку.
- Назву роби короткою, опис не довше двох речень.
- Картинки для обкладинок клади в \`src/assets\` і імпортуй у код, не бери з \`public\`.
- Якщо картка не веде нікуди, цей компонент не потрібен.

## Як брати в код

\`\`\`tsx
import cover from "@/assets/my-project.jpg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="Назва роботи"
  description="Що це за проєкт і яка моя роль."
  href="/works/my-project"
  image={cover}
  imageAlt="Скриншот головної сторінки проєкту"
/>
\`\`\`
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    href: { control: "text" },
    imageAlt: { control: "text" },
    image: { control: false },
  },
  args: {
    title: "Редизайн особистого кабінету",
    description: "Спростила шлях користувача від входу до першої дії. Моя роль: дизайн і прототипи.",
    href: "#",
    image: sampleCover,
    imageAlt: "Приклад обкладинки роботи",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
