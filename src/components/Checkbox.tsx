import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<"input">, "className" | "id" | "type"> {
  /** Власний id прапорця, щоб на нього посилатися (зведення помилок). Без нього id створюється сам. */
  id?: string;
  /** Підпис праворуч від прапорця. Обов'язковий, клік по ньому теж перемикає. */
  label: string;
  /** Текст помилки. Якщо заданий: межа `danger` і текст під прапорцем. */
  error?: string;
  /** Вимкнений прапорець. */
  disabled?: boolean;
}

/** Прапорець із підписом. Стани: default, hover, focus, позначений, помилка, disabled. */
export function Checkbox({ label, error, disabled = false, id, ...rest }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col items-start gap-2">
      <label
        className={`flex items-center gap-2 text-ui-m ${
          disabled ? "cursor-not-allowed text-text-muted" : "cursor-pointer text-text"
        }`}
      >
        <input
          {...rest}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={
            "size-4 shrink-0 cursor-pointer appearance-none border-thin border-text-muted bg-canvas " +
            "checked:border-accent checked:bg-accent enabled:hover:border-text aria-invalid:border-danger " +
            "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-text-muted " +
            "checked:focus-visible:outline-accent aria-invalid:focus-visible:outline-danger " +
            "disabled:cursor-not-allowed disabled:bg-surface-deco disabled:checked:bg-text-muted"
          }
        />
        {label}
      </label>
      {error && (
        <p id={errorId} className="text-ui-s text-danger">
          <span className="sr-only">Помилка: </span>
          {error}
        </p>
      )}
    </div>
  );
}
