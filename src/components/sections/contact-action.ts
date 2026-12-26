"use server";

import { Resend } from "resend";
import { initialContactState, TRAP_NAME, validateContact } from "./contact-form";
import type { ContactState, ContactValues } from "./contact-form";

export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const text = (name: string) => {
    const value = formData.get(name);
    // Браузер надсилає переноси рядків як CRLF; для ліміту це один символ.
    return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
  };
  const success: ContactState = { ...initialContactState, success: true };

  // Бот заповнив пастку: відповідаємо як на успіх і нічого не робимо.
  if (text(TRAP_NAME)) return success;

  const values = {
    name: text("name"),
    email: text("email"),
    message: text("message"),
    consent: formData.has("consent"),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return { ...initialContactState, errors, values };

  const sent = await sendEmail(values);
  return sent ? success : { ...initialContactState, failed: true, values };
}

/** Будь-який збій (немає ключа, виняток, error від Resend) дає false. */
async function sendEmail({ name, email, message }: ContactValues): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  try {
    if (!apiKey) throw new Error("Не задано RESEND_API_KEY");

    const resend = new Resend(apiKey);
    const visitorName = name.trim().replace(/\s+/g, " ");
    const visitorEmail = email.trim();
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      to: "nadiiamanakova33@gmail.com",
      replyTo: visitorEmail,
      subject: `Заявка з сайту від ${visitorName}`,
      text: `Ім'я: ${visitorName}\nПошта: ${visitorEmail}\n\nПовідомлення:\n${message.trim()}`,
    });
    if (error) throw new Error(`${error.name} (${error.statusCode}): ${error.message}`);

    return true;
  } catch (error) {
    // Текст винятку може містити заголовок із ключем, тому ключ вирізаємо.
    let details = String(error);
    if (apiKey) details = details.replaceAll(apiKey, "***");
    console.error("Заявку не надіслано.", details.replace(/re_\w+/g, "***"));
    return false;
  }
}
