"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import call from "@/assets/photos/call.webp";
import glasses from "@/assets/photos/glasses.webp";
import { DownloadIcon } from "./DownloadIcon";
import { SplitSection } from "./SplitSection";

const links = [
  { label: "Email", href: "mailto:nadiiamanakova33@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nadiia-manakova/" },
  { label: "GitHub", href: "https://github.com/Nadiia-Manakova" },
  { label: "Behance", href: "https://www.behance.net/nadiia_manakova" },
];

type Errors = { name?: string; email?: string; message?: string; consent?: string };

export function Contact({ as }: { as?: "h1" | "h2" }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const next: Errors = {};
    if (!value("name")) next.name = "Вкажіть ім'я";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) next.email = "Вкажіть коректний email";
    if (!value("message")) next.message = "Напишіть повідомлення";
    if (!data.get("consent")) next.consent = "Потрібна згода на обробку даних";
    setErrors(next);
    // Prototype: nothing is sent, so do not claim that it was.
    setStatus(
      Object.keys(next).length === 0
        ? "Це прототип: повідомлення поки нікуди не надсилається."
        : "",
    );
  }

  return (
    <SplitSection
      id="contact"
      as={as}
      title="Маєте вакансію"
      accentTitle="чи проєкт?"
      titleClassName="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end"
      accentClassName="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:justify-self-end"
    >
      <div className="relative aspect-cover overflow-hidden rounded-card lg:col-span-3 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:aspect-photo">
        <Image src={call} alt="" fill sizes="(min-width: 64rem) 22vw, 100vw" className="object-cover" />
      </div>
      <p className="text-ui-m lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1 lg:self-end">
        Напишіть мені. Відповідаю протягом [N] робочих днів.
      </p>
        <form noValidate onSubmit={handleSubmit} className="flex flex-col items-start gap-3 lg:col-span-6 lg:col-start-1">
          <div className="grid w-full gap-3 md:grid-cols-2">
            <FormField label="Ім'я" name="name" autoComplete="name" error={errors.name} />
            <FormField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              error={errors.email}
            />
          </div>
          <FormField label="Повідомлення" name="message" multiline error={errors.message} />
          <label className="flex items-center gap-2 text-ui-m">
            <input
              type="checkbox"
              name="consent"
              aria-invalid={errors.consent ? true : undefined}
              className="size-4 cursor-pointer appearance-none border-thin border-text-muted checked:bg-text hover:border-text aria-invalid:border-danger outline-offset-2 focus-visible:outline-2 focus-visible:outline-text"
            />
            Я згоджуюсь на обробку моїх даних
          </label>
          {errors.consent && <p className="text-ui-s text-danger">{errors.consent}</p>}
          <Button type="submit" size="lg">
            Надіслати
          </Button>
          <p role="status" className="text-ui-m">
            {status}
          </p>
        </form>
        <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-cover overflow-hidden rounded-card lg:aspect-auto lg:h-64">
            <Image src={glasses} alt="" fill sizes="(min-width: 64rem) 45vw, 100vw" className="object-cover" />
          </div>
          <ul className="flex flex-wrap gap-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-ui-m underline outline-offset-2 hover:text-text-muted focus-visible:outline-2 focus-visible:outline-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="secondary" icon={<DownloadIcon />} disabled disabledReason="Файл CV ще додається.">
            Завантажити CV
          </Button>
        </div>
    </SplitSection>
  );
}
