import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка для головних і другорядних дій на сторінці: надіслати форму, написати мені, відкрити проєкт.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\`, \`soft\` | \`primary\` |
| \`size\` | \`md\` (звичайний), \`lg\` (великий) | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненою кнопкою | немає |
| \`children\` | текст кнопки | немає |
| \`icon\` | іконка в темному колі праворуч | немає |
| \`onClick\`, \`type\` та інші атрибути кнопки | як у звичайної кнопки | \`type="button"\` |

## Варіанти і стани

- **primary**: темна заливка \`text\`, текст \`canvas\`.
- **secondary**: без заливки, межа \`text\`, текст \`text\`.
- **soft**: персикова заливка \`surface-deco\`, без межі, текст \`text\`; м'яка кнопка для другорядних дій.
- **з іконкою**: \`icon\` стоїть у колі \`text\` (24 px) праворуч, іконка кольором \`canvas\`; відступи \`pl-4 pr-2 py-2\`.
- **default**: спокійний вигляд.
- **hover**: primary і soft стають оранжевими (\`accent\`, текст \`text\`, контраст 6,54:1), secondary отримує заливку \`surface-deco\`. Усі три на 2 px підіймаються вгору за 0,15 с (без руху, якщо в системі вимкнена анімація).
- **focus**: контур \`text\` товщиною 2 з відступом від кнопки; видно лише при навігації клавішею Tab. Контраст контуру з фоном 15,45:1 (потрібно не менше 3:1).
- **disabled**: заливка \`surface-deco\`, текст і межа \`text-muted\`, курсор «заборонено», hover не діє. Кнопка зроблена через \`aria-disabled\`, а не атрибут \`disabled\`, тому лишається у фокусі, а клік нічого не робить. Пояснення в \`disabledReason\` з'являється під кнопкою і зв'язане з нею через \`aria-describedby\`.

## Токени

- Кольори: \`accent\`, \`canvas\`, \`surface-deco\`, \`text\`, \`text-muted\`.
- Радіус: \`rounded-control\`.
- Шрифт: \`font-sans\` (Onest); розмір тексту \`text-ui-s\` (13 px) і \`text-button-lg\` (15 px), вага 500.
- Відступи: \`px-button-x-md py-button-y-md\` (22 × 10 px), \`px-button-x-lg py-button-y-lg\` (28 × 14 px), \`gap-2\` між кнопкою і поясненням. Межа 1,5 px.

Розміри, шрифт і поведінка при наведенні взяті з референсу manakova-portfolio.vercel.app.

## Коли використовувати

- \`primary\`: одна головна дія в блоці.
- \`secondary\`: додаткова дія поруч із головною.
- \`soft\`: м'яка другорядна дія на тлі сторінки.
- \`lg\`: головний заклик на сторінці (hero, фінальний блок).
- Вимкнену кнопку роби лише з поясненням у \`disabledReason\`, щоб було зрозуміло, чому дія недоступна.
- Для переходу на іншу сторінку використовуй посилання, а не кнопку.

## Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button variant="primary" size="lg" onClick={send}>
  Написати мені
</Button>

<Button disabled disabledReason="Заповніть усі поля форми.">
  Надіслати
</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "soft"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
    icon: {
      control: "boolean",
      mapping: { true: "↓", false: undefined },
    },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Кнопка недоступна, поки форму не заповнено.",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
