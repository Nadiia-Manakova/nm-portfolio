import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

export interface FormFieldProps
  extends Omit<ComponentPropsWithoutRef<"input">, "className" | "id"> {
  /** Власний id поля, щоб на нього посилатися (зведення помилок). Без нього id створюється сам. */
  id?: string;
  /** Підпис над полем. Обов'язковий: завжди показується над полем. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа `danger`, іконка і текст під полем. */
  error?: string;
  /** Підказка під полем. Поки є помилка, замість неї показується її текст. */
  hint?: string;
  /** Вимкнене поле. */
  disabled?: boolean;
  /**
   * Багаторядкове поле (textarea) для довгого тексту. Має щонайменше 3 рядки й
   * займає вільну висоту, якщо батьківський flex-стовпчик вищий за вміст.
   */
  multiline?: boolean;
}

const input =
  "w-full border-thin border-text-muted bg-canvas px-4 py-3 " +
  "font-sans text-ui-m text-text placeholder:text-text-muted " +
  "hover:border-text " +
  "aria-invalid:border-danger " +
  // Фокус: межа того самого кольору стає товщою.
  "focus-visible:border-text-muted focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-text-muted " +
  "aria-invalid:focus-visible:border-danger aria-invalid:focus-visible:outline-danger " +
  "disabled:cursor-not-allowed disabled:border-text-muted disabled:bg-surface-deco " +
  "disabled:text-text-muted";

/**
 * Текстове поле з підписом над ним. Стани: default, hover, focus,
 * заповнене, помилка, disabled.
 */
export function FormField({
  label,
  error,
  hint,
  disabled = false,
  type = "text",
  multiline = false,
  id,
  ...rest
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;
  const shared = {
    id: fieldId,
    disabled,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div className={`flex w-full flex-col items-start gap-2 ${multiline ? "flex-1" : ""}`}>
      <label htmlFor={fieldId} className="text-ui-m text-text">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...(rest as ComponentPropsWithoutRef<"textarea">)}
          {...shared}
          rows={3}
          className={`${input} flex-1 resize-none rounded-card`}
        />
      ) : (
        <input {...rest} {...shared} type={type} className={`${input} rounded-control`} />
      )}
      {!error && hint && (
        <p id={hintId} className="text-ui-s text-text-muted">
          {hint}
        </p>
      )}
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
          <span>
            <span className="sr-only">Помилка: </span>
            {error}
          </span>
        </p>
      )}
    </div>
  );
}
