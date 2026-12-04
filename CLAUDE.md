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

- Кольори (`--color-*`): `canvas`, `surface-deco`, `surface-alt`, `accent`, `text`, `text-muted`, `line`, `danger`.
- Шрифти (з референсу manakova-portfolio.vercel.app): `--font-sans` (Onest, текст і UI), `--font-display` (Unbounded: H1, логотип, назви карток; клас `font-display`). Підключені в `src/app/fonts.ts`.
- Текст (`--text-*`, з `--line-height`, `--letter-spacing`, `--font-weight`): `display`, `subtitle`, `logo`, `eyebrow`, `card-icon`, `card-title`, `lang`, `ui-m`, `ui-s`, `button-lg` (10 токенів; `display` і `subtitle` плавно ростуть з шириною екрана через `clamp`, як на референсі). Відступи кнопок: `button-x-md`, `button-y-md`, `button-x-lg`, `button-y-lg`.
- Радіуси: `radius-control` (кнопки, поля), `radius-card` (картки, 24px).
- Пропорції: `aspect-cover`, `aspect-portrait` (стандартні `aspect-*` лишаються).
- Лише для сторінок, не для компонентів: `container-page` (макс. ширина 1440px), `spacing-gutter` (бокові відступи сторінки: 16px на телефоні, до 94px; `px-gutter`), `spacing-section`.
- Відступи не оголошені, беремо кроки Tailwind 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), наприклад `p-4`.

## Компоненти

Компоненти лежать у `src/components/`, історія й docs поруч (`<Компонент>.stories.tsx`, одна історія на компонент, `title` латиницею).

- `Button` (`src/components/Button.tsx`, Storybook: Components/Button). Параметри: `variant` (`primary` темна, `secondary` з межею, `soft` персикова; primary і soft при ховері стають `accent`), `size` (`md`, `lg`), `disabled`, `disabledReason`. Disabled робиться через `aria-disabled` (кнопка лишається у фокусі), пояснення під кнопкою зв'язане через `aria-describedby`. Токени: `accent`, `canvas`, `surface`, `surface-deco`, `text`, `text-muted`, `rounded-control`, `text-ui-s`, `text-button-lg`, `px-button-x-*`, `py-button-y-*`. Розміри з референсу: md 13px (22×10), lg 15px (28×14).
- `FormField` (`src/components/FormField.tsx`, Storybook: Components/FormField). Текстове поле з підписом над ним. Параметри: `label`, `defaultValue`, `error`, `disabled` та атрибути input. Помилка: межа `danger`, іконка й текст під полем, `aria-invalid` і `aria-describedby`. Токени: `text`, `text-muted`, `surface-alt`, `surface-deco`, `danger`, `rounded-control`, `text-ui-m`, `text-ui-s`. Межа — `text-muted`, не `line`.
- `WorkCard` (`src/components/WorkCard.tsx`, Storybook: Components/WorkCard). Клікабельна картка роботи (весь блок — посилання): обкладинка, назва, опис. Параметри: `title`, `description`, `href`, `image` (імпорт з `src/assets`), `imageAlt`. Токени: `surface-deco`, `line`, `text`, `text-muted`, `rounded-card`, `aspect-cover`, `text-card-title`, `text-ui-m`. Приклад обкладинки: `src/assets/work-cover-sample.svg`.
- `Navigation` (`src/components/Navigation.tsx`, Storybook: Components/Navigation). Меню сайту. Параметри: `items` (`{ label, href }`), `activeHref`, `label`, `menuLabel`. Від 768 px пункти в рядок, на вузькому екрані кнопка «Меню»; відкрите меню лежить поверх контенту, закривається Escape. Від 768 px пункти розділені крапкою «·», hover і активний пункт — текст `accent` (активний ще й вага 600, `aria-current="page"`). Токени: `accent`, `surface`, `surface-alt`, `line`, `text`, `rounded-control`, `rounded-card`, `text-ui-m`.

- `CategoryCard` (`src/components/CategoryCard.tsx`, Storybook: Components/CategoryCard). Некліковна картка категорії, вирівняна за лівим краєм: знак «#» у колі `canvas`, назва (Unbounded), опис. Параметри: `title`, `description`, `icon` (за замовчуванням «#»). Токени: `surface-deco`, `canvas`, `accent`, `text`, `rounded-card`, `text-card-icon`, `text-card-title`, `text-ui-m`. Відступи 20×24px, gap 10px.
- `LanguageSwitch` (`src/components/LanguageSwitch.tsx`, Storybook: Components/LanguageSwitch). Перемикач EN | DE | UA. Параметри: `languages` (`{ code, label }`), `defaultValue`, `onChange`, `label`. Вигляд як на референсі: текст 17px, риска між мовами, обрана мова `aria-pressed` з кольором `accent` і вагою 600. Токени: `accent`, `line`, `text`, `text-lang`. Переклад поки не підключений.

## Сторінки

- Головна (`src/app/page.tsx`): перший екран у `src/app/Hero.tsx`, зібраний з `Navigation`, `LanguageSwitch`, `Button`, `CategoryCard`. Картинка `src/assets/hero-visual.webp` (фото з великим колом, 792×643).

## Правила

Заповнимо далі.

## Посилання

- План сайту: `site-plan.md` (у корені проєкту).
