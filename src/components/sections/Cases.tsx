"use client";

import Image from "next/image";
import { useState } from "react";
import book from "@/assets/photos/book.webp";
import couch from "@/assets/photos/couch.webp";
import glasses from "@/assets/photos/glasses.webp";
import laptop from "@/assets/photos/laptop.webp";
import phone from "@/assets/photos/phone.webp";
import red from "@/assets/photos/red.webp";
import sofa from "@/assets/photos/sofa.webp";
import tablet from "@/assets/photos/tablet.webp";
import working from "@/assets/photos/working.webp";
import { SplitSection } from "./SplitSection";

const directions = [
  { title: "Landing pages", image: laptop },
  { title: "APPs", image: phone },
  { title: "Web Services", image: tablet },
  { title: "Coding", image: couch },
  { title: "UX-дослідження", image: book },
  { title: "Прототипи у Figma", image: red },
  { title: "Графічний дизайн", image: sofa },
  { title: "3D і друк", image: glasses },
];

export function Cases() {
  const [open, setOpen] = useState(0);

  return (
    <SplitSection id="cases" as="h1" title="Мої напрями" accentTitle="з першого погляду">
      <div className="relative aspect-cover overflow-hidden rounded-card lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:mt-8">
        <Image src={working} alt="Nadiia Manakova за роботою" fill priority sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      <p className="text-ui-m text-text-muted lg:col-span-12">Кейси з’являться тут згодом.</p>
      <ul className="flex flex-col gap-2 lg:col-span-12 lg:h-96 lg:flex-row">
        {directions.map((direction, index) => {
          const active = index === open;
          return (
            <li
              key={direction.title}
              className={
                "lg:min-w-0 lg:basis-0 lg:transition-all lg:duration-150 " +
                (active ? "lg:grow-4" : "lg:grow")
              }
            >
              <button
                type="button"
                aria-expanded={active}
                onClick={() => setOpen(index)}
                onMouseEnter={() => setOpen(index)}
                onFocus={() => setOpen(index)}
                className="relative flex size-full cursor-pointer flex-col overflow-hidden rounded-card border-thin border-text bg-canvas outline-offset-2 hover:bg-surface-deco focus-visible:outline-2 focus-visible:outline-text"
              >
                {active && (
                  <span className="relative block aspect-cover w-full lg:aspect-auto lg:min-h-0 lg:flex-1">
                    <Image
                      src={direction.image}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 30vw, 100vw"
                      className="object-cover"
                    />
                  </span>
                )}
                <span
                  className={
                    "block w-full p-4 text-center text-ui-m uppercase " +
                    (active ? "" : "lg:m-auto lg:w-auto lg:writing-vertical")
                  }
                >
                  {direction.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </SplitSection>
  );
}
