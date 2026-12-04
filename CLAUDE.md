@AGENTS.md

# Портфоліо nm_portfolio

## Стек

- Next.js (App Router), TypeScript, Tailwind CSS.
- Хостинг: Vercel.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel оновлює адресу після кожного пушу), тому перед пушем завжди питай мене.

## Токени

Усі токени в блоці `@theme` у `src/app/globals.css`. Стандартні палітра, розміри тексту й радіуси Tailwind скинуті. Назви за роллю, не за кольором. Шрифт підключений у `src/app/fonts.ts`.

- Кольори (`--color-*`): `canvas`, `surface`, `surface-deco`, `surface-alt`, `accent`, `text`, `text-muted`, `line`, `danger`.
- Шрифт: `--font-sans` (тимчасово Inter, перевірити в Figma).
- Текст (`--text-*`, з `--line-height`, `--letter-spacing`, `--font-weight`): `display`, `lead`, `ui-m`, `ui-s`.
- Радіуси: `radius-control` (кнопки, поля), `radius-card` (картки).
- Пропорції: `aspect-cover`, `aspect-portrait`, `aspect-category` (стандартні `aspect-*` лишаються).
- Лише для сторінок, не для компонентів: `container-page`, `spacing-section`.
- Відступи не оголошені, беремо кроки Tailwind 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), наприклад `p-4`.

## Компоненти

Компоненти лежать у `src/components/`, історія й docs поруч (`<Компонент>.stories.tsx`, одна історія на компонент, `title` латиницею).

- `Button` (`src/components/Button.tsx`, Storybook: Components/Button). Параметри: `variant` (`primary`, `secondary`), `size` (`md`, `lg`), `disabled`, `disabledReason`. Disabled робиться через `aria-disabled` (кнопка лишається у фокусі), пояснення під кнопкою зв'язане через `aria-describedby`. Токени: `accent`, `surface`, `surface-deco`, `text`, `text-muted`, `rounded-control`, `text-ui-s`, `text-lead`. Межа secondary — `text-muted`, бо токена `ink-muted` у `@theme` немає.
- `FormField` (`src/components/FormField.tsx`, Storybook: Components/FormField). Текстове поле з підписом над ним. Параметри: `label`, `defaultValue`, `error`, `disabled` та атрибути input. Помилка: межа `danger`, іконка й текст під полем, `aria-invalid` і `aria-describedby`. Токени: `text`, `text-muted`, `surface-alt`, `surface`, `danger`, `rounded-control`, `text-ui-m`, `text-ui-s`. Межа — `text-muted`, не `line`.
- `WorkCard` (`src/components/WorkCard.tsx`, Storybook: Components/WorkCard). Клікабельна картка роботи (весь блок — посилання): обкладинка, назва, опис. Параметри: `title`, `description`, `href`, `image` (імпорт з `src/assets`), `imageAlt`. Токени: `surface`, `surface-deco`, `line`, `text`, `text-muted`, `rounded-card`, `aspect-cover`, `text-lead`, `text-ui-m`. Приклад обкладинки: `src/assets/work-cover-sample.svg`.
- `Navigation` (`src/components/Navigation.tsx`, Storybook: Components/Navigation). Меню сайту. Параметри: `items` (`{ label, href }`), `activeHref`, `label`, `menuLabel`. Від 768 px пункти в рядок, на вузькому екрані кнопка «Меню»; відкрите меню лежить поверх контенту, закривається Escape. Активний пункт: `aria-current="page"` і заливка `accent`. Токени: `accent`, `surface`, `surface-alt`, `line`, `text`, `text-muted`, `rounded-control`, `rounded-card`, `text-ui-m`.

## Правила

Заповнимо далі.

## Посилання

- План сайту: `site-plan.md` (у корені проєкту).
