import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Текстове поле з підписом для форм: контакти, пошук, будь-який короткий текст.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем (обов'язковий) | немає |
| \`defaultValue\` | початкове значення; якщо є, поле «заповнене» | порожньо |
| \`error\` | текст помилки; якщо заданий, поле в стані помилки | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`multiline\` | багаторядкове поле: щонайменше 3 рядки, заповнює вільну висоту батьківського flex-стовпчика | \`false\` |
| \`placeholder\`, \`type\`, \`name\`, \`onChange\` та інші атрибути поля | як у звичайного input | \`type="text"\` |

## Варіанти і стани

- **default**: межа \`text-muted\` (контраст з фоном поля 6,62:1, потрібно не менше 3:1), заливка \`canvas\`, обводка 1,5 px, підказка \`text-muted\`.
- **hover**: межа темнішає до \`text\`.
- **focus**: контур \`text\` товщиною 2 з відступом від поля, видно при навігації клавішею Tab. Контраст контуру з фоном 15,45:1 (потрібно не менше 3:1).
- **заповнене**: у полі є значення, текст \`text\`.
- **помилка**: межа \`danger\`, під полем іконка і текст помилки кольором \`danger\` (контраст 6,19:1). Поле має \`aria-invalid\`, текст помилки зв'язаний з ним через \`aria-describedby\`.
- **disabled**: заливка \`surface-deco\`, текст і межа \`text-muted\`, курсор «заборонено», hover не діє.

Підпис завжди над полем і зв'язаний з ним через \`label\`.

## Токени

- Кольори: \`text\`, \`text-muted\`, \`canvas\`, \`surface-deco\`, \`danger\`.
- Радіус: \`rounded-control\`, для багаторядкового поля \`rounded-card\`.
- Шрифт: \`font-sans\`; розмір тексту \`text-ui-m\` (підпис і значення), \`text-ui-s\` (помилка, 13 px).
- Відступи: \`px-4 py-3\` у полі, \`gap-2\` між підписом, полем і помилкою.

У \`@theme\` немає токена \`ink-muted\`, тому межа використовує найближчий за роллю \`text-muted\`.

## Коли використовувати

- Короткий однорядковий текст: ім'я, пошта, тема.
- Помилку показуй текстом під полем, а не лише кольором: у ній має бути сказано, що виправити.
- Для кількох рядків тексту увімкни \`multiline\`; для вибору зі списку потрібен інший компонент.

## Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Пошта" name="email" type="email" placeholder="name@example.com" />

<FormField label="Пошта" defaultValue="name@" error="Вкажіть повну адресу пошти." />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    multiline: { control: "boolean" },
    placeholder: { control: "text" },
  },
  args: {
    label: "Пошта",
    placeholder: "name@example.com",
    defaultValue: "",
    error: "",
    disabled: false,
    multiline: false,
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};
