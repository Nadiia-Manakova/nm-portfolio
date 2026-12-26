"use client";

import Image from "next/image";
import { Button } from "@/components/Button";
import stairs from "@/assets/photos/stairs.webp";
import { SplitSection } from "./SplitSection";

export function Reviews() {
  return (
    <SplitSection
      id="reviews"
      as="h1"
      title="Відгуки клієнтів"
      accentTitle="дякую за довіру"
      accentClassName="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-center"
    >
      <div className="relative aspect-photo overflow-hidden rounded-card lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:mt-8">
        <Image src={stairs} alt="" fill priority sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      {/* The card overlaps the lower edge of the photo. */}
      <figure className="relative -mt-8 ml-8 flex flex-col gap-4 rounded-card bg-surface-deco p-8 lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:ml-0">
        <span
          aria-hidden="true"
          className="absolute -top-6 left-8 flex size-12 items-center justify-center rounded-control border-thin border-text bg-canvas font-display text-title"
        >
          ”
        </span>
        <blockquote className="text-ui-m">Тут буде відгук колеги або клієнта.</blockquote>
        <figcaption className="text-right text-ui-m text-text-muted">Ім’я, компанія</figcaption>
      </figure>
      <div className="flex items-start gap-4 lg:col-span-3 lg:col-start-4 lg:row-start-2 lg:justify-self-end lg:pr-4">
        <Button variant="secondary" aria-label="Попередній відгук" disabled disabledReason="Відгуки ще збираються.">
          ←
        </Button>
        <Button variant="secondary" aria-label="Наступний відгук" disabled>
          →
        </Button>
      </div>
    </SplitSection>
  );
}
