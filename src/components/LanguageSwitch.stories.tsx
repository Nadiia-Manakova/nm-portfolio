import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitch } from "./LanguageSwitch";

const description = `
Перемикач мови сайту: EN | DE | UA. Обрана мова виділена кольором і вагою.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`languages\` | \`{ code, label }[]\` | немає |
| \`defaultValue\` | код мови на старті | перша в списку |
| \`onChange\` | викликається з кодом мови | немає |
| \`label\` | назва групи для скрінрідерів | «Мова сайту» |

## Варіанти і стани

- **default**: текст \`text\`, без заливки.
- **active**: \`aria-pressed\`, текст \`accent\`, вага 600.
- **hover**: текст необраної мови стає \`accent\`.
- **focus**: контур \`text\` товщиною 2, видно при Tab.

## Токени

\`accent\`, \`text\`, \`line\` (риска 1,5 px між мовами), \`text-lang\` (17 px), \`px-2\` у кнопці. Розміри й вигляд з референсу manakova-portfolio.vercel.app.

## Коли використовувати

У шапці сайту. Переклад текстів поки не підключений: перемикач візуальний.

## Як брати в код

\`\`\`tsx
import { LanguageSwitch } from "@/components/LanguageSwitch";

<LanguageSwitch
  languages={[{ code: "en", label: "EN" }, { code: "de", label: "DE" }, { code: "ua", label: "UA" }]}
  defaultValue="ua"
/>
\`\`\`
`;

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    languages: { control: false },
    defaultValue: { control: "select", options: ["en", "de", "ua"] },
    label: { control: "text" },
    onChange: { control: false },
  },
  args: {
    languages: [
      { code: "en", label: "EN" },
      { code: "de", label: "DE" },
      { code: "ua", label: "UA" },
    ],
    defaultValue: "ua",
  },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
