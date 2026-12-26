import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Checkbox } from "./Checkbox";

const description = `
Прапорець із підписом для згоди чи вибору «так / ні».

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис праворуч (обов'язковий) | немає |
| \`defaultChecked\` | \`true\`, \`false\` | \`false\` |
| \`error\` | текст помилки | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`id\` | власний id, для посилань зі зведення помилок | створюється сам |
| \`name\`, \`onChange\` та інші атрибути input | як у звичайного прапорця | немає |

## Варіанти і стани

- **default**: порожній квадрат з межею \`text-muted\`.
- **hover**: межа темнішає до \`text\`.
- **focus**: межа стає товщою.
- **позначений**: квадрат залитий \`accent\`.
- **помилка**: межа \`danger\`, під прапорцем текст помилки (перед ним прихований префікс «Помилка:»), зв'язаний через \`aria-describedby\`.
- **disabled**: заливка \`surface-deco\`, підпис \`text-muted\`, курсор «заборонено».

## Токени

\`text\`, \`text-muted\`, \`accent\`, \`canvas\`, \`surface-deco\`, \`danger\`; \`text-ui-m\`, \`text-ui-s\`; \`border-thin\`; відступ \`gap-2\`.

## Коли використовувати

Для згоди або незалежного вибору. Для вибору одного з кількох варіантів потрібен інший компонент.

## Як брати в код

\`\`\`tsx
import { Checkbox } from "@/components/Checkbox";

<Checkbox name="consent" label="Я згоджуюсь на обробку моїх даних" />
\`\`\`
`;

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    label: { control: "text" },
    defaultChecked: { control: "boolean" },
    error: { control: "text" },
    id: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Я згоджуюсь на обробку моїх даних",
    defaultChecked: false,
    error: "",
    id: "consent",
    disabled: false,
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Checkbox key={String(args.defaultChecked)} {...args} />,
};
