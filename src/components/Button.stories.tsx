import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка для головних і другорядних дій на сторінці: надіслати форму, написати мені, відкрити проєкт.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` |
| \`size\` | \`md\` (звичайний), \`lg\` (великий) | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненою кнопкою | немає |
| \`children\` | текст кнопки | немає |
| \`onClick\`, \`type\` та інші атрибути кнопки | як у звичайної кнопки | \`type="button"\` |

## Варіанти і стани

- **primary**: заливка \`accent\`, текст \`text\`. Контраст тексту на \`accent\` 6,54:1 (потрібно не менше 4,5:1).
- **secondary**: без заливки, межа \`text-muted\`, текст \`text\`. Контраст межі з фоном сторінки 6,21:1 (потрібно не менше 3:1).
- **default**: спокійний вигляд.
- **hover**: primary світлішає до \`surface-deco\`, secondary отримує заливку \`surface\`.
- **focus**: контур \`text\` товщиною 2 з відступом від кнопки; видно лише при навігації клавішею Tab. Контраст контуру з фоном 15,45:1 (потрібно не менше 3:1).
- **disabled**: заливка \`surface\`, текст і межа \`text-muted\`, курсор «заборонено», hover не діє. Кнопка зроблена через \`aria-disabled\`, а не атрибут \`disabled\`, тому лишається у фокусі, а клік нічого не робить. Пояснення в \`disabledReason\` з'являється під кнопкою і зв'язане з нею через \`aria-describedby\`.

## Токени

- Кольори: \`accent\`, \`surface\`, \`surface-deco\`, \`text\`, \`text-muted\`.
- Радіус: \`rounded-control\`.
- Шрифт: \`font-sans\`; розмір тексту \`text-ui-s\` (звичайний) і \`text-lead\` (великий).
- Відступи: \`px-6 py-3\` (звичайний), \`px-8 py-4\` (великий), \`gap-2\` між кнопкою і поясненням.

У \`@theme\` немає токена \`ink-muted\`, тому межа secondary використовує найближчий за роллю \`text-muted\`.

## Коли використовувати

- \`primary\`: одна головна дія в блоці.
- \`secondary\`: додаткова дія поруч із головною.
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
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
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
