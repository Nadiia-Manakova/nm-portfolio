// Тексти, перевірки й типи форми заявки. Їх читають і форма, і серверна функція.

export const MESSAGE_LIMIT = 1000;

export const contactTexts = {
  nameLabel: "Ім'я",
  emailLabel: "Email",
  messageLabel: "Повідомлення",
  messageHint: "До 1000 символів",
  consentLabel: "Я згоджуюсь на обробку моїх даних",
  submit: "Надіслати",
  pending: "Надсилаю…",
  responseTime: "Відповідаю протягом двох робочих днів.",
  dialogTitle: "Перевірте форму",
  dialogText: "Підказки є під полями.",
  dialogClose: "Добре",
  success: "Дякую! Повідомлення надіслано.",
  trapLabel: "Не заповнюйте це поле",
};

export const contactErrorTexts = {
  nameEmpty: "Вкажіть ім'я",
  emailEmpty: "Вкажіть email",
  emailFormat: "Вкажіть коректний email у форматі name@example.com",
  messageEmpty: "Напишіть повідомлення",
  messageTooLong: "Повідомлення задовге: скоротіть до 1000 символів",
  consentMissing: "Потрібна згода на обробку даних",
  sendFailed:
    "Заявка не надіслалась. Спробуйте ще раз або напишіть мені на nadiiamanakova33@gmail.com",
};

/** Порядок полів у формі для фокуса на першій помилці. */
export const contactFields = ["name", "email", "message", "consent"] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactErrors = Partial<Record<ContactField, string>>;
export type ContactValues = { name: string; email: string; message: string; consent: boolean };

export type ContactState = {
  success: boolean;
  /** Поля правильні, але лист не надіслався. */
  failed: boolean;
  errors: ContactErrors;
  values: ContactValues;
};

/** Назва поля-пастки: не схожа на жодне поле контактів, щоб браузер її не заповнював. */
export const TRAP_NAME = "extra_field";

export const initialContactState: ContactState = {
  success: false,
  failed: false,
  errors: {},
  values: { name: "", email: "", message: "", consent: false },
};

export function validateContact(values: ContactValues): ContactErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = contactErrorTexts.nameEmpty;

  if (!email) errors.email = contactErrorTexts.emailEmpty;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = contactErrorTexts.emailFormat;

  if (!message) errors.message = contactErrorTexts.messageEmpty;
  else if (message.length > MESSAGE_LIMIT) errors.message = contactErrorTexts.messageTooLong;

  if (!values.consent) errors.consent = contactErrorTexts.consentMissing;

  return errors;
}
