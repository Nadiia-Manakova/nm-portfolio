"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { CategoryCard } from "@/components/CategoryCard";
import visual from "@/assets/hero-visual.webp";

const categories = [
  { title: "Landing pages", description: "Лендинги з чіткою метою і дією" },
  { title: "APPs", description: "Мобільні застосунки з продуманим UX" },
  { title: "Web Services", description: "Вебсервіси від дослідження до релізу" },
  { title: "Coding", description: "Верстка та код сайтів: HTML, CSS, React" },
];

export function Hero() {
  const router = useRouter();

  return (
    <div className="relative isolate min-h-screen overflow-x-clip font-sans text-text">
      <div className="mx-auto max-w-container-page px-gutter pb-8">
        <div id="hero">
          <section className="grid items-center gap-8 pt-8 lg:grid-cols-5 lg:pt-section">
            <div className="flex flex-col items-start lg:col-span-3">
              <p className="mb-4 text-eyebrow text-accent uppercase">
                UI/UX Designer · UI/UX Engineer
              </p>
              <h1 className="font-display text-display">
                Проєктую інтерфейси і сама перетворюю їх на робочий код
              </h1>
              <p className="mt-6 text-subtitle">від дослідження та Figma до живого сайту</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" onClick={() => router.push("/cases")}>
                  Дивитися кейси
                </Button>
                <Button size="lg" variant="secondary" onClick={() => router.push("/contact")}>
                  Написати
                </Button>
              </div>
              <p className="mt-6 text-ui-m">Фултайм · Швейцарія</p>
            </div>
            {/* Photo + circle in one picture: from lg 7/4 of the right column (792px max), bleeds off the right edge. */}
            <div className="relative lg:col-span-2 lg:self-stretch">
              <Image
                src={visual}
                alt="Портрет Nadiia Manakova"
                sizes="(min-width: 64rem) 55vw, 20rem"
                priority
                className="h-auto w-full max-w-80 lg:absolute lg:top-0 lg:left-0 lg:-z-10 lg:w-7/4 lg:max-w-198 lg:-translate-y-1/3"
              />
            </div>
          </section>

          <section
            aria-label="Напрями роботи"
            className="mt-section grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
