"use client";

import { useState } from "react";

export interface LanguageOption {
  /** Код мови, напр. `en`. */
  code: string;
  /** Текст на перемикачі, напр. `EN`. */
  label: string;
}

export interface LanguageSwitchProps {
  /** Мови в порядку показу. */
  languages: LanguageOption[];
  /** Код мови, яка обрана на старті. */
  defaultValue?: string;
  /** Викликається при виборі мови. */
  onChange?: (code: string) => void;
  /** Назва групи для скрінрідерів. */
  label?: string;
}

/**
 * Перемикач мови: ряд кнопок, розділених рискою. Обрана мова має
 * `aria-pressed`, колір `accent` і вагу 600.
 */
export function LanguageSwitch({
  languages,
  defaultValue,
  onChange,
  label = "Мова сайту",
}: LanguageSwitchProps) {
  const [value, setValue] = useState(defaultValue ?? languages[0]?.code);

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center font-sans text-lang text-text"
    >
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          aria-pressed={value === language.code}
          onClick={() => {
            setValue(language.code);
            onChange?.(language.code);
          }}
          className={
            "cursor-pointer px-2 transition-colors duration-150 not-first:border-l-[1.5px] not-first:border-line " +
            "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
            "aria-pressed:font-semibold aria-pressed:text-accent not-aria-pressed:hover:text-accent"
          }
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
