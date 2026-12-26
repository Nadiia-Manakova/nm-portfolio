"use client";

import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/Button";
import { Checkbox } from "@/components/Checkbox";
import { FormField } from "@/components/FormField";
import { TextLink } from "@/components/TextLink";
import phone from "@/assets/photos/contact-phone.webp";
import table from "@/assets/photos/contact-table.webp";
import { sendContact } from "./contact-action";
import {
  contactErrorTexts,
  contactFields,
  contactTexts,
  initialContactState,
  TRAP_NAME,
  validateContact,
} from "./contact-form";
import type { ContactErrors, ContactField } from "./contact-form";
import { DownloadIcon } from "./DownloadIcon";
import { SplitSection } from "./SplitSection";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nadiia-manakova/" },
  { label: "GitHub", href: "https://github.com/Nadiia-Manakova" },
  { label: "Behance", href: "https://www.behance.net/nadiia_manakova" },
];

const fieldId = (field: ContactField) => `contact-${field}`;

export function Contact({ as }: { as?: "h1" | "h2" }) {
  const [{ success, failed, errors, values }, formAction, pending] = useActionState(
    sendContact,
    initialContactState,
  );
  const [cvNote, setCvNote] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const failureRef = useRef<HTMLParagraphElement>(null);
  const invalidFields = contactFields.filter((field) => errors[field]);

  // Поля, виправлені після останньої відповіді сервера: їхню помилку вже не показуємо.
  const [fixed, setFixed] = useState<{ source: ContactErrors; fields: ContactField[] }>({
    source: errors,
    fields: [],
  });
  const fixedFields = fixed.source === errors ? fixed.fields : [];
  const errorOf = (field: ContactField) => (fixedFields.includes(field) ? undefined : errors[field]);

  // Лише прибирає помилки: поки людина друкує, нові не зʼявляються.
  function clearFixed(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "");
    const current = validateContact({
      name: text("name"),
      email: text("email"),
      message: text("message"),
      consent: data.has("consent"),
    });
    const next = invalidFields.filter((field) => fixedFields.includes(field) || !current[field]);
    if (next.length !== fixedFields.length) setFixed({ source: errors, fields: next });
  }

  // Кожна відповідь сервера — новий обʼєкт errors, тож вікно відкривається щоразу.
  useEffect(() => {
    if (Object.keys(errors).length > 0) dialogRef.current?.showModal();
  }, [errors]);

  // Кнопка стоїть нижче за повідомлення про збій: на телефоні його інакше може бути не видно.
  useEffect(() => {
    if (failed && !pending) failureRef.current?.scrollIntoView({ block: "nearest" });
  }, [failed, pending]);

  // Після закриття вікна (кнопка або Escape) фокус іде в перше поле з помилкою.
  function focusFirstInvalid() {
    if (invalidFields[0]) document.getElementById(fieldId(invalidFields[0]))?.focus();
  }

  function preventResubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) event.preventDefault();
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
        <p>{contactTexts.responseTime}</p>
      </div>
      {/* Від lg: перший ряд — поля й фото однакової висоти, другий — кнопка й посилання. */}
      <div className="flex flex-col gap-3 lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-6">
        {/* Контейнер є на сторінці завжди: так скрінрідер оголосить текст, що зʼявиться. */}
        <div role="status" className="lg:col-span-6 lg:col-start-1 lg:row-start-1 xl:col-span-7 xl:col-start-1">
          {success && <p className="text-subtitle">{contactTexts.success}</p>}
        </div>
        {!success && (
          // React 19 скидає поля після action, тому введене вертається з сервера в defaultValue.
          <form
            noValidate
            action={formAction}
            onSubmit={preventResubmit}
            onChange={clearFixed}
            className="flex flex-col gap-3 md:w-2/3 md:self-center lg:contents"
          >
            <div className="flex flex-col gap-3 lg:col-span-6 lg:col-start-1 lg:row-start-1 xl:col-span-7 xl:col-start-1">
              {/* Під час повторного надсилання ховаємо, щоб новий збій оголосився знову. */}
              {failed && !pending && (
                <p ref={failureRef} role="alert" className="text-ui-m text-danger">
                  {contactErrorTexts.sendFailed}
                </p>
              )}
              <div className="grid w-full gap-3 md:grid-cols-2">
                <FormField
                  id={fieldId("name")}
                  label={contactTexts.nameLabel}
                  name="name"
                  autoComplete="name"
                  defaultValue={values.name}
                  error={errorOf("name")}
                />
                <FormField
                  id={fieldId("email")}
                  label={contactTexts.emailLabel}
                  name="email"
                  type="email"
                  autoComplete="email"
                  defaultValue={values.email}
                  error={errorOf("email")}
                />
              </div>
              <FormField
                id={fieldId("message")}
                label={contactTexts.messageLabel}
                name="message"
                multiline
                defaultValue={values.message}
                hint={contactTexts.messageHint}
                error={errorOf("message")}
              />
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-6 lg:col-start-1 lg:row-start-2 xl:col-span-7 xl:col-start-1">
              {/* Поле-пастка для ботів: людина його не бачить і не чує. */}
              <div aria-hidden="true" className="sr-only">
                <label>
                  {contactTexts.trapLabel}
                  <input type="text" name={TRAP_NAME} tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <Checkbox
                id={fieldId("consent")}
                name="consent"
                label={contactTexts.consentLabel}
                defaultChecked={values.consent}
                error={errorOf("consent")}
              />
              <Button type="submit" size="lg" disabled={pending}>
                {pending ? contactTexts.pending : contactTexts.submit}
              </Button>
            </div>
          </form>
        )}
        <dialog
          ref={dialogRef}
          onClose={focusFirstInvalid}
          aria-labelledby="contact-dialog-title"
          aria-describedby="contact-dialog-text"
          className="m-auto flex-col items-center gap-4 rounded-card border-thin border-danger bg-canvas p-8 text-text backdrop:bg-text/50 open:flex"
        >
          <p id="contact-dialog-title" className="font-display text-card-title text-danger">
            {contactTexts.dialogTitle}
          </p>
          <p id="contact-dialog-text" className="text-ui-m">
            {contactTexts.dialogText}
          </p>
          <Button onClick={() => dialogRef.current?.close()}>{contactTexts.dialogClose}</Button>
        </dialog>
        <div className="mt-3 flex flex-col gap-2 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mt-0 xl:col-span-5 xl:col-start-8">
          {/* Порожні рядки заввишки з підпис поля й підказку: фото стає врівень із полями. */}
          <span aria-hidden="true" className="hidden text-ui-m lg:block">
            &nbsp;
          </span>
          <div className="relative aspect-cover overflow-hidden rounded-card md:w-2/3 md:self-center lg:w-full lg:grow">
            <Image src={phone} alt="" fill sizes="(min-width: 64rem) 45vw, 100vw" className="object-cover" />
          </div>
          <span aria-hidden="true" className="hidden text-ui-s lg:block">
            &nbsp;
          </span>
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
      </div>
    </SplitSection>
  );
}
