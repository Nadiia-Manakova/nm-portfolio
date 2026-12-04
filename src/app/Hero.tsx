"use client";

import Image from "next/image";
import { Button } from "@/components/Button";
import { CategoryCard } from "@/components/CategoryCard";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";
import visual from "@/assets/hero-visual.webp";

// Pages that do not exist yet point to section anchors, so nothing leads to 404.
const menu = [
  { label: "Кейси", href: "#cases" },
  { label: "Про мене", href: "#about" },
  { label: "Контакти", href: "#contact" },
  { label: "Відгуки", href: "#reviews" },
];

const languages = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "ua", label: "UA" },
];

const categories = [
  { title: "Landing pages", description: "Лендинги з чіткою метою і дією" },
  { title: "APPs", description: "Мобільні застосунки з продуманим UX" },
  { title: "Web Services", description: "Вебсервіси від дослідження до релізу" },
  { title: "Coding", description: "Верстка та код сайтів: HTML, CSS, React" },
];

function goTo(hash: string) {
  window.location.hash = hash;
}

export function Hero() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-canvas font-sans text-text">
      <div className="mx-auto max-w-container-page px-gutter pb-16">
        <header className="grid items-center justify-items-start gap-4 py-6 min-[901px]:grid-cols-[1fr_auto_1fr]">
          <Navigation items={menu} />
          <span className="font-display text-logo">Nadiia Manakova</span>
          <div className="flex items-center gap-6 min-[901px]:justify-self-end">
            <LanguageSwitch languages={languages} defaultValue="ua" />
            <Button variant="secondary" onClick={() => goTo("#contact")}>
              Завантажити CV
            </Button>
          </div>
        </header>

        <section className="grid items-center gap-12 pt-10 min-[901px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] min-[901px]:pt-18">
          <div className="flex flex-col items-start">
            <p className="mb-5 text-eyebrow text-accent uppercase">
              UI/UX Designer · UI/UX Engineer
            </p>
            <h1 className="font-display text-display">
              Проєктую інтерфейси і сама перетворюю їх на робочий код
            </h1>
            <p className="mt-6 text-subtitle">від дослідження та Figma до живого сайту</p>
            <div className="mt-11 flex flex-wrap gap-4">
              <Button size="lg" onClick={() => goTo("#cases")}>
                Дивитися кейси
              </Button>
              <Button size="lg" variant="secondary" onClick={() => goTo("#contact")}>
                Написати
              </Button>
            </div>
            <p className="mt-7 text-ui-m">Фултайм · Швейцарія</p>
          </div>
          {/* Photo + circle in one picture: 55vw wide (792px max), starts at the right column and bleeds off the right edge. */}
          <div className="relative [--art-w:min(55vw,792px)] min-[901px]:self-stretch">
            <Image
              src={visual}
              alt="Портрет Nadiia Manakova"
              sizes="(min-width: 56.25rem) 55vw, 20rem"
              priority
              className="h-auto w-full max-w-xs min-[901px]:absolute min-[901px]:-z-10 min-[901px]:top-[calc(var(--art-w)*-0.28)] min-[901px]:left-0 min-[901px]:w-(--art-w) min-[901px]:max-w-none"
            />
          </div>
        </section>

        <section
          aria-label="Напрями роботи"
          className="mt-18 grid grid-cols-2 gap-5 min-[901px]:grid-cols-4"
        >
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </section>
      </div>
    </div>
  );
}
