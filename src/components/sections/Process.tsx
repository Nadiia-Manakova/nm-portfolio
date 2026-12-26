import Image from "next/image";
import book from "@/assets/photos/book.webp";
import laptop from "@/assets/photos/laptop.webp";
import tabletTable from "@/assets/photos/tablet-table.webp";
import windowLaptop from "@/assets/photos/window-laptop.webp";
import { SplitSection } from "./SplitSection";

// Below lg the steps are stacked with photos zigzagging; from lg they stand in one row
// with equal photos and equal gaps; the middle step is shifted down (asymmetry).
const steps = [
  {
    title: "1. Дослідження",
    text: "З'ясовую, хто користується продуктом і що йому заважає.",
    tools: "JTBD, CJM, юзабіліті-тести",
    image: book,
    photo: "self-end",
    place: "lg:w-1/4",
  },
  {
    title: "2. Figma",
    text: "Будую структуру й перевіряю рішення на прототипах.",
    tools: "Вайрфрейми, прототипи",
    image: tabletTable,
    photo: "self-start",
    place: "lg:relative lg:top-section lg:w-1/4",
  },
  {
    title: "3. Код",
    text: "Перетворюю макет на робочий сайт.",
    tools: "HTML, CSS, JS, React",
    image: windowLaptop,
    photo: "self-end",
    place: "lg:w-1/4",
  },
];

export function Process() {
  return (
    <SplitSection id="process" title="Як я працюю" accentTitle="від ідеї до коду">
      <div className="relative aspect-cover overflow-hidden rounded-card lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:mt-8">
        <Image src={laptop} alt="" fill sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      <ol className="grid gap-8 lg:col-span-12 lg:mb-section lg:flex lg:justify-between lg:pt-8">
        {steps.map((step) => (
          <li key={step.title} className={`flex flex-col gap-4 ${step.place}`}>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-card-title uppercase">{step.title}</h3>
              <p className="text-ui-m">{step.text}</p>
              <p className="text-ui-m text-text-muted">{step.tools}</p>
            </div>
            {/* lg:mt-auto keeps photos level when the texts differ in height */}
            <div className={`relative lg:mt-auto aspect-photo w-3/4 overflow-hidden rounded-card lg:w-full ${step.photo}`}>
              <Image src={step.image} alt="" fill sizes="(min-width: 64rem) 30vw, 75vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ol>
    </SplitSection>
  );
}
