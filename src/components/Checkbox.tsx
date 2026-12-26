import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<"input">, "className" | "id" | "type"> {
  /** Підпис праворуч від прапорця. Обов'язковий, клік по ньому теж перемикає. */
  label: string;
  /** Текст помилки. Якщо заданий: межа `danger` і текст під прапорцем. */
  error?: string;
  /** Вимкнений прапорець. */
  disabled?: boolean;
}

/** Прапорець із підписом. Стани: default, hover, focus, позначений, помилка, disabled. */
export function Checkbox({ label, error, disabled = false, ...rest }: CheckboxProps) {
  const errorId = useId();

  return (
    <div className="flex flex-col items-start gap-2">
      <label
        className={`flex items-center gap-2 text-ui-m ${
          disabled ? "cursor-not-allowed text-text-muted" : "cursor-pointer text-text"
        }`}
      >
        <input
          {...rest}
          type="checkbox"
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={
            "size-4 shrink-0 cursor-pointer appearance-none border-thin border-text-muted bg-canvas " +
            "checked:bg-text enabled:hover:border-text aria-invalid:border-danger " +
            "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
            "disabled:cursor-not-allowed disabled:bg-surface-deco disabled:checked:bg-text-muted"
          }
        />
        {label}
      </label>
      {error && (
        <p id={errorId} className="text-ui-s text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
