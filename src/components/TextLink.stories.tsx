import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const description = `
Підкреслене текстове посилання: соцмережі, «Більше про мене», «Нагору».

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | адреса (обов'язковий) | немає |
| \`children\` | текст посилання | немає |
| \`tone\` | \`default\` (світлий фон), \`inverse\` (темний фон) | \`default\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |

## Варіанти і стани

- **default**: текст \`text\`, для \`inverse\` — \`canvas\`.
- **hover**: \`text-muted\`, для \`inverse\` — \`accent\`.
- **focus**: контур \`text\` або \`canvas\`.
- **disabled**: без адреси, \`aria-disabled\`, приглушений колір, курсор «заборонено».

## Токени

\`text\`, \`text-muted\`, \`canvas\`, \`accent\`, \`surface-deco\`. Розмір тексту задає батьківський елемент (\`text-ui-m\`, \`text-ui-s\`).

## Коли використовувати

Для переходу за адресою. Для дії (надіслати, завантажити) бери \`Button\`, для меню — \`Navigation\`.

## Як брати в код

\`\`\`tsx
import { TextLink } from "@/components/TextLink";

<TextLink href="/about">Більше про мене</TextLink>
\`\`\`
`;

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    href: { control: "text" },
    children: { control: "text" },
    tone: { control: "select", options: ["default", "inverse"] },
    disabled: { control: "boolean" },
  },
  args: { href: "#", children: "Більше про мене", tone: "default", disabled: false },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <p className={`inline-block p-4 text-ui-m ${args.tone === "inverse" ? "bg-text" : ""}`}>
      <TextLink {...args} />
    </p>
  ),
};
