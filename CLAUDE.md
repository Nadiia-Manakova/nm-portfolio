@AGENTS.md

# Портфоліо nm_portfolio

## Проєкт і стек

- Сайт-портфоліо. Next.js (App Router), TypeScript, Tailwind CSS v4, Storybook для компонентів.
- Хостинг: Vercel.
- Усі токени дизайн-системи в блоці `@theme` у `src/app/globals.css`. Стандартні палітра, розміри тексту й радіуси Tailwind скинуті (`--color-*: initial` тощо), тому працюють лише класи з токенів.
- Шрифти підключені в `src/app/fonts.ts`. Компоненти в `src/components/`, картинки в `src/assets/`.
- Команди: `npm run dev`, `npm run build`, `npm run lint`, `npm run storybook` (порт 6006), `npm run build-storybook`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel оновлює адресу після кожного пушу), тому перед пушем завжди питай мене.

## Кольори

Назви за роллю, не за кольором. Клас: `bg-*`, `text-*`, `border-*`, `outline-*` + імʼя токена.

| Токен | Значення | Для чого | Приклад |
| --- | --- | --- | --- |
| `canvas` | #ffeece | фон сторінки | `bg-canvas` |
| `surface-deco` | #ffdebd | картки, велике декоративне коло, фон `soft`-кнопки й вимкненої кнопки | `bg-surface-deco` |
| `surface-alt` | #ffffff | нижня смуга, кола іконок, фон поля форми | `bg-surface-alt` |
| `accent` | #e29136 | ховер кнопок, обрана мова й активний пункт меню, межі кнопок і фото | `bg-accent`, `text-accent` |
| `text` | #2e1b06 | основний текст, темна кнопка | `text-text` |
| `text-muted` | #6b5a45 | другорядний текст, підказки, межа поля, вимкнений стан | `text-text-muted` |
| `line` | #2e1b06 | межі карток, розділювачі | `border-line` |
| `danger` | #c0123c | текст помилки й межа поля з помилкою | `text-danger` |

## Типографіка

- Шрифти: `font-sans` (Onest, текст і UI), `font-display` (Unbounded: H1, логотип, назви карток; додавати клас `font-display` вручну).
- Токен розміру задає ще висоту рядка, трекінг і вагу, окремі `leading-*`, `tracking-*`, `font-*` не потрібні.

| Клас | Розмір | Де |
| --- | --- | --- |
| `text-display` | 28→52px (`clamp`) | H1, з `font-display` |
| `text-subtitle` | 18→24px (`clamp`) | рядок під H1 |
| `text-logo` | 20px | логотип, з `font-display` |
| `text-eyebrow` | 15px, uppercase | теги над H1 |
| `text-card-title` | 16px | назви карток, з `font-display` |
| `text-card-icon` | 22px | знак у картці |
| `text-lang` | 17px | перемикач мов |
| `text-ui-m` | 14px | меню, описи, підписи полів |
| `text-ui-s` | 13px | кнопка `md`, підказки, помилки |
| `text-button-lg` | 15px | кнопка `lg` |

## Відступи, радіуси й пропорції

- Відступи: беремо кроки Tailwind 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), наприклад `p-4`, `gap-2`, `mt-6`.
- Відступи кнопок: `px-button-x-md` (22px), `py-button-y-md` (10px), `px-button-x-lg` (28px), `py-button-y-lg` (14px).
- Радіуси: `rounded-control` (повністю заокруглені кнопки й поля), `rounded-card` (24px, картки).
- Пропорції: `aspect-cover` (16/10, обкладинка роботи), `aspect-portrait` (1/1, портрет у колі). Стандартні `aspect-*` лишаються.
- Лише для сторінок, не для компонентів: `max-w-container-page` (1440px), `px-gutter` (бокові відступи: 16px на телефоні, до 94px), `py-section` (80px між великими секціями).

## Компоненти

Лежать у `src/components/`, історія поруч (`<Компонент>.stories.tsx`, одна історія на компонент, `title` латиницею).

- `Button` (Components/Button). `variant`: `primary` (темна), `secondary` (з межею), `soft` (персикова); `size`: `md`, `lg`; `disabled`, `disabledReason`. Ховер: primary і soft стають `accent`, secondary отримує `bg-surface-deco`, усі на 2px вгору. Disabled через `aria-disabled`, пояснення під кнопкою звʼязане через `aria-describedby`.
- `FormField` (Components/FormField). Поле з підписом над ним: `label`, `defaultValue`, `error`, `disabled` й атрибути input. Стани: default, hover, focus, disabled, помилка (межа `danger`, іконка й текст під полем, `aria-invalid`, `aria-describedby`). Межа `text-muted`, не `line`.
- `WorkCard` (Components/WorkCard). Клікабельна картка роботи, весь блок — посилання: `title`, `description`, `href`, `image` (імпорт із `src/assets`), `imageAlt`. Приклад обкладинки: `work-cover-sample.svg`.
- `Navigation` (Components/Navigation). `items` (`{ label, href }`), `activeHref`, `label`, `menuLabel`. Від 768px пункти в рядок через «·», на вузькому екрані кнопка «Меню» (відкрите меню поверх контенту, закривається Escape). Активний пункт: `text-accent`, вага 600, `aria-current="page"`.
- `CategoryCard` (Components/CategoryCard). Некліковна картка категорії: `title`, `description`, `icon` (за замовчуванням «#»). Знак у колі `canvas`.
- `LanguageSwitch` (Components/LanguageSwitch). EN | DE | UA: `languages` (`{ code, label }`), `defaultValue`, `onChange`, `label`. Обрана мова: `aria-pressed`, `text-accent`, вага 600. Переклад поки не підключений.
- Головна (`src/app/page.tsx`): перший екран у `src/app/Hero.tsx`, зібраний з `Navigation`, `LanguageSwitch`, `Button`, `CategoryCard`; картинка `src/assets/hero-visual.webp`.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беремо тільки з токенів `@theme`.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-lg`, `rounded-lg`), не використовувати.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24 і 32 px (числа 2, 3, 4, 6, 8 у класах). Токени розкладки сторінки (`container-page`, `gutter`, `section`) лише на сторінках.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#e29136]`) заборонені.
- Нові кольори не додавати. Потрібен новий токен — спершу спитай мене.
- Використовуй готові компоненти замість нових. Новий компонент створюй, лише якщо готового немає.
- Кожен інтерактивний елемент має стани default, hover, focus (`focus-visible:outline-2 focus-visible:outline-text`) і disabled; поле форми ще й стан помилки.
- Вимкнену кнопку роби через `aria-disabled` з поясненням (`disabledReason`), а не атрибутом `disabled`.
- Картинки лежать у `src/assets` і імпортуються (`import img from "@/assets/..."`), не з рядкових шляхів.
- Після змін у компонентах оновлюй його історію й документацію в Storybook (скіл `storybook`).

## Посилання

- План сайту: `site-plan.md` (у корені проєкту).
- Storybook: `npm run storybook`, http://localhost:6006 (сторінка токенів: Foundations/Tokens).
- Репозиторій: https://github.com/Nadiia-Manakova/nm-portfolio
