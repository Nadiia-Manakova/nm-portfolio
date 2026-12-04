import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

export interface FormFieldProps
  extends Omit<ComponentPropsWithoutRef<"input">, "className" | "id"> {
  /** Підпис над полем. Обов'язковий: завжди показується над полем. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа `danger`, іконка і текст під полем. */
  error?: string;
  /** Вимкнене поле. */
  disabled?: boolean;
}

const input =
  "w-full rounded-control border-2 border-text-muted bg-surface-alt px-4 py-3 " +
  "font-sans text-ui-m text-text placeholder:text-text-muted " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
  "hover:border-text " +
  "aria-invalid:border-danger " +
  "disabled:cursor-not-allowed disabled:border-text-muted disabled:bg-surface-deco " +
  "disabled:text-text-muted";

/**
 * Текстове поле з підписом над ним. Стани: default, hover, focus,
 * заповнене, помилка, disabled.
 */
export function FormField({
  label,
  error,
  disabled = false,
  type = "text",
  ...rest
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col items-start gap-2">
      <label htmlFor={id} className="text-ui-m text-text">
        {label}
      </label>
      <input
        {...rest}
        id={id}
        type={type}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={input}
      />
      {error && (
        <p id={errorId} className="flex items-center gap-2 text-ui-s text-danger">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 4.5v4" />
            <path d="M8 11v.01" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
