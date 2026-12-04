import { useId } from "react";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "disabled" | "className"> {
  /** Вигляд кнопки: `primary` на кольорі accent, `secondary` без заливки з межею. */
  variant?: ButtonVariant;
  /** Розмір: `md` звичайний, `lg` великий. */
  size?: ButtonSize;
  /**
   * Вимкнена кнопка. Робиться через `aria-disabled`, а не атрибут `disabled`,
   * тому кнопка лишається у фокусі клавіатури, а клік нічого не робить.
   */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою; зв'язане з нею через `aria-describedby`. */
  disabledReason?: string;
}

const base =
  "inline-flex items-center justify-center rounded-control border-2 font-sans cursor-pointer " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
  "aria-disabled:cursor-not-allowed aria-disabled:border-text-muted " +
  "aria-disabled:bg-surface aria-disabled:text-text-muted";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-accent bg-accent text-text " +
    "not-aria-disabled:hover:bg-surface-deco",
  secondary:
    "border-text-muted bg-transparent text-text " +
    "not-aria-disabled:hover:bg-surface",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-ui-s",
  lg: "px-8 py-4 text-lead",
};

/**
 * Кнопка дизайн-системи. Дві варіації (`primary`, `secondary`), два розміри
 * (`md`, `lg`), стани default, hover, focus і disabled.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  type = "button",
  onClick,
  children,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : undefined}
        onClick={handleClick}
        className={`${base} ${variants[variant]} ${sizes[size]}`}
      >
        {children}
      </button>
      {hasReason && (
        <p id={reasonId} className="text-ui-s text-text-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
