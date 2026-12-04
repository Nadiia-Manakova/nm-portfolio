import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CategoryCard } from "./CategoryCard";

const description = `
Картка категорії: знак у колі, назва і короткий опис, вирівняні за лівим краєм. Не клікабельна. Вигляд і розміри взяті з референсу manakova-portfolio.vercel.app.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва категорії | немає |
| \`description\` | короткий опис, одне речення | порожньо |
| \`icon\` | знак у колі | «#» |

## Варіанти і стани

Один вигляд, без станів: картка не інтерактивна. Висота залежить від тексту.

## Токени

- Кольори: \`surface-deco\` (картка), \`canvas\` (коло знака), \`accent\` (знак), \`text\`.
- Радіуси: \`rounded-card\` (24 px), \`rounded-control\` (коло).
- Текст: \`text-card-icon\` (знак, 22 px), \`font-display text-card-title\` (назва), \`text-ui-m\` з прозорістю 80% (опис).
- Відступи: \`px-6 py-6\` (24 × 24 px), \`gap-3\` (12 px), \`mb-2\` під колом; коло 32 px (\`size-8\`).

## Коли використовувати

Ряд коротких категорій на головній (Landing pages, APPs, Web Services, Coding). Для картки, що веде на роботу, бери \`WorkCard\`.

## Як брати в код

\`\`\`tsx
import { CategoryCard } from "@/components/CategoryCard";

<CategoryCard title="APPs" description="Вебзастосунки" />
\`\`\`
`;

const meta = {
  title: "Components/CategoryCard",
  component: CategoryCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    icon: { control: false },
  },
  args: { title: "Landing pages", description: "Лендинги під задачу" },
} satisfies Meta<typeof CategoryCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
