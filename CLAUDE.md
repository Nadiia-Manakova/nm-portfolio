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
| `surface-deco` | #ffdebd | картки, велике декоративне коло, фон `soft`-кнопки й вимкненої кнопки, ховер | `bg-surface-deco` |
| `accent` | #e29136 | ховер кнопок, обрана мова й активний пункт меню, межі кнопок і фото | `bg-accent`, `text-accent` |
| `text` | #2e1b06 | основний текст, темна кнопка, межі карток і розділювачі | `text-text`, `border-text` |
| `text-muted` | #6b5a45 | другорядний текст, підказки, межа поля, вимкнений стан | `text-text-muted` |
| `danger` | #c0123c | текст помилки й межа поля з помилкою | `text-danger` |

Білого кольору в системі немає: поля, меню й кнопки мають фон `canvas` і тонку межу.

## Межі

- Межа завжди 1,5 px: клас `border-thin` (для лівої `border-l-thin`). `border-2` не використовувати.

## Типографіка

- Шрифти: `font-sans` (Onest, текст і UI), `font-display` (Unbounded: H1, логотип, назви карток; додавати клас `font-display` вручну).
- Токен розміру задає ще висоту рядка, трекінг і вагу, окремі `leading-*`, `tracking-*`, `font-*` не потрібні.

| Клас | Розмір | Де |
| --- | --- | --- |
| `text-display` | 28→52px (`clamp`) | H1, з `font-display` |
| `text-title` | 28→44px (`clamp`) | заголовки секцій H2, з `font-display` |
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
- Пропорції: `aspect-cover` (16/10, обкладинка роботи), `aspect-photo` (3/4, вертикальне фото). Для квадрата стандартний `aspect-square`. Стандартні `aspect-*` лишаються.
- Лише для сторінок, не для компонентів: `max-w-container-page` (1440px), `px-gutter` (бокові відступи: 16px на телефоні, до 94px), `py-section` (80px між великими секціями).
- Своя утиліта `writing-vertical` (вертикальний підпис).

## Компоненти

Лежать у `src/components/`, історія поруч (`<Компонент>.stories.tsx`, одна історія на компонент, `title` латиницею).

- `Button` (Components/Button). `variant`: `primary` (темна), `secondary` (з межею), `soft` (персикова); `icon` (іконка в темному колі праворуч); `size`: `md`, `lg`; `disabled`, `disabledReason`. Ховер: primary і soft стають `accent`, secondary отримує `bg-surface-deco`, усі на 2px вгору. Disabled через `aria-disabled`, пояснення під кнопкою звʼязане через `aria-describedby`.
- `FormField` (Components/FormField). Поле з підписом над ним: `label`, `defaultValue`, `error`, `hint` (підказка під полем, поки немає помилки), `disabled`, `multiline` (textarea, щонайменше 3 рядки, заповнює вільну висоту), `id` (власний, для посилань зі зведення помилок; без нього створюється сам), `autoComplete` та інші атрибути input. Стани: default, hover, focus, disabled, помилка (межа `danger`, іконка й текст під полем із прихованим префіксом «Помилка:», `aria-invalid`, `aria-describedby`). Межа `text-muted`, не `line`.
- `Checkbox` (Components/Checkbox). Прапорець із підписом: `label`, `error`, `disabled`, `defaultChecked`, `id` (для посилань зі зведення помилок) й атрибути input. Помилка має прихований префікс «Помилка:».
- `TextLink` (Components/TextLink). Підкреслене посилання: `href`, `tone` (`default`, `inverse` для темного фону), `disabled`. Розмір тексту бере від батьківського елемента.
- `WorkCard` (Components/WorkCard). Клікабельна картка роботи, весь блок — посилання: `title`, `description`, `href`, `image` (імпорт із `src/assets`), `imageAlt`. Приклад обкладинки: `work-cover-sample.svg`.
- `Navigation` (Components/Navigation). `items` (`{ label, href }`), `activeHref`, `label`, `menuLabel`, `menuExtra` (мови й CV у меню-бургері). Від 768px пункти в рядок через «·», на вузькому екрані кнопка-бургер праворуч, `menuLabel` це її назва для скрінрідерів (відкрите меню поверх контенту, закривається Escape). Активний пункт: підкреслення, вага 600, `aria-current="page"`.
- `CategoryCard` (Components/CategoryCard). Некліковна картка категорії: `title`, `description`, `icon` (за замовчуванням «#»). Знак у колі `canvas`.
- `LanguageSwitch` (Components/LanguageSwitch). EN | DE | UA: `languages` (`{ code, label }`), `defaultValue`, `onChange`, `label`. Обрана мова: `aria-pressed`, `text-accent`, вага 600. Переклад поки не підключений.
- Сайт багатосторінковий: `/`, `/cases`, `/about`, `/contact`, `/reviews`. Шапка `Header` і `Footer` стоять у `src/app/layout.tsx`. Меню веде на сторінки, не на якорі.
- Головна: `Hero`, `Process`, `About`, `Contact` із `src/components/sections/`. Фото в `src/assets/photos/`.
- `SplitSection` (`sections/`): асиметрична секція, у якій фото розбиває заголовок на дві частини. Нові секції роби через неї.
- `Process` («Як я працюю»): текст кроків по лівому краю; до `lg:` кроки один під одним (фото `w-3/4`, по черзі праворуч і ліворуч), від `lg:` три в ряд асиметрично: однакові фото (по 1/4 ширини), рівні проміжки, перший і третій на одній висоті, середній нижче на `section` (80px). `CategoryCard` тут не використовується.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беремо тільки з токенів `@theme`.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-lg`, `rounded-lg`), не використовувати.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24 і 32 px (числа 2, 3, 4, 6, 8 у класах). Токени розкладки сторінки (`container-page`, `gutter`, `section`) лише на сторінках.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#e29136]`) заборонені.
- Нові кольори не додавати. Потрібен новий токен — спершу спитай мене.
- Ширини курсу в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовувати.
- Секції сторінок лежать у `src/components/sections/`, кожна окремим компонентом. Це не компоненти дизайн-системи, історії в Storybook їм не потрібні.
- Використовуй готові компоненти замість нових. Новий компонент створюй, лише якщо готового немає.
- Кожен інтерактивний елемент має стани default, hover, focus (`focus-visible:outline-2 focus-visible:outline-text`; у полях і прапорці замість темного контуру товщає власна межа) і disabled; поле форми ще й стан помилки.
- Вимкнену кнопку роби через `aria-disabled` з поясненням (`disabledReason`), а не атрибутом `disabled`.
- Картинки лежать у `src/assets` і імпортуються (`import img from "@/assets/..."`), не з рядкових шляхів.
- Після змін у компонентах оновлюй його історію й документацію в Storybook (скіл `storybook`).
- Шапка і футер — лише в `src/app/layout.tsx`, сторінки їх не повторюють.

## Форма заявки

- Форма в `src/components/sections/Contact.tsx` (`id="contact"`). Серверна функція `sendContact` у `src/components/sections/contact-action.ts`; тексти, перевірки й типи поруч, у `contact-form.ts`.
- Після перевірки полів і пастки для ботів лист надсилається через Resend (`resend.emails.send()`) на пошту власниці, `replyTo` — пошта відвідувача. Відправник `onboarding@resend.dev`.
- Ключ у змінній `RESEND_API_KEY`: локально в `.env.local`, на сайті в налаштуваннях Vercel (Environment Variables). У код ключ не записувати.
- Файли `.env*` не відкриваємо й не читаємо. Вони в `.gitignore`.
- Будь-який збій надсилання: форма лишається з введеним, над нею повідомлення `sendFailed`, помилка в `console.error` на сервері без ключа.

## Посилання

- План сайту: `site-plan.md` (у корені проєкту).
- Опис головної сторінки (секції, тексти, поведінка на ширинах): `docs/homepage.md`.
- Опис сторінки «Про мене» (`/about`): `docs/about.md`.
- Спільне для всіх сторінок (навігація й футер): `docs/layout.md`.
- Storybook: `npm run storybook`, http://localhost:6006 (сторінка токенів: Foundations/Tokens).
- Репозиторій: https://github.com/Nadiia-Manakova/nm-portfolio
