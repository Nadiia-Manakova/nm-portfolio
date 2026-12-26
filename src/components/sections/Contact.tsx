"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { Checkbox } from "@/components/Checkbox";
import { FormField } from "@/components/FormField";
import { TextLink } from "@/components/TextLink";
import phone from "@/assets/photos/contact-phone.webp";
import table from "@/assets/photos/contact-table.webp";
import { DownloadIcon } from "./DownloadIcon";
import { SplitSection } from "./SplitSection";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nadiia-manakova/" },
  { label: "GitHub", href: "https://github.com/Nadiia-Manakova" },
  { label: "Behance", href: "https://www.behance.net/nadiia_manakova" },
];

type Errors = { name?: string; email?: string; message?: string; consent?: string };

export function Contact({ as }: { as?: "h1" | "h2" }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [cvNote, setCvNote] = useState("");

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
    // TODO: nothing is sent yet; the success text is the one from docs/homepage.md.
    setStatus(Object.keys(next).length === 0 ? "Дякую! Повідомлення надіслано." : "");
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
      <div className="relative aspect-cover overflow-hidden rounded-card lg:col-span-4 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
        <Image src={table} alt="" fill sizes="(min-width: 64rem) 30vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col gap-2 text-ui-m lg:col-span-2 lg:col-start-11 lg:row-span-2 lg:row-start-1 lg:self-end">
        <p>Напишіть мені</p>
        <p>Відповідаю протягом двох робочих днів.</p>
      </div>
      {/* Від lg: перший ряд — поля й фото однакової висоти, другий — кнопки. */}
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-6"
      >
        <div className="flex flex-col gap-3 lg:col-span-6 lg:col-start-1 lg:row-start-1 xl:col-span-7">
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
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-6 lg:col-start-1 lg:row-start-2 xl:col-span-7">
          <Checkbox name="consent" label="Я згоджуюсь на обробку моїх даних" error={errors.consent} />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" size="lg">
              Надіслати
            </Button>
            <p role="status" className="text-ui-m">
              {status}
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2 lg:mt-0 lg:col-span-6 lg:col-start-7 lg:row-start-1 xl:col-span-5 xl:col-start-8">
          {/* Порожній рядок заввишки з підпис поля: верх фото стає на рівні полів. */}
          <span aria-hidden="true" className="hidden text-ui-m lg:block">
            &nbsp;
          </span>
          <div className="relative aspect-cover overflow-hidden rounded-card md:w-2/3 md:self-center lg:w-full">
            <Image src={phone} alt="" fill sizes="(min-width: 64rem) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:self-end xl:col-span-5 xl:col-start-8">
          <div className="flex flex-wrap items-center gap-4">
            <ul className="flex flex-wrap gap-4 text-ui-m">
              {links.map((link) => (
                <li key={link.label}>
                  <TextLink href={link.href}>{link.label}</TextLink>
                </li>
              ))}
            </ul>
            <div className="ml-auto">
              <Button
                variant="secondary"
                icon={<DownloadIcon />}
                onClick={() => setCvNote("Файл CV ще додається.")}
              >
                Завантажити CV
              </Button>
            </div>
          </div>
          <p role="status" className={cvNote ? "mt-2 text-right text-ui-s text-text-muted" : ""}>
            {cvNote}
          </p>
        </div>
      </form>
    </SplitSection>
  );
}
