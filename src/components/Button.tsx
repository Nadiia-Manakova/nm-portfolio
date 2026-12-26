import { useId } from "react";
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "soft";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "disabled" | "className"> {
  /** Вигляд: `primary` темна заливка, `secondary` без заливки з межею, `soft` персикова заливка. */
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
  /** Іконка у темному колі праворуч від тексту (кнопка-«пігулка»). */
  icon?: ReactNode;
}

const base =
  "inline-flex items-center justify-center rounded-control border-thin font-sans cursor-pointer " +
  "transition-[transform,background-color,color] duration-150 " +
  "not-aria-disabled:hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none " +
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
  "aria-disabled:cursor-not-allowed aria-disabled:border-text-muted " +
  "aria-disabled:bg-surface-deco aria-disabled:text-text-muted";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-text bg-text text-canvas " +
    "not-aria-disabled:hover:border-accent not-aria-disabled:hover:bg-accent not-aria-disabled:hover:text-text",
  secondary:
    "border-text bg-transparent text-text " +
    "not-aria-disabled:hover:bg-surface-deco",
  soft:
    "border-transparent bg-surface-deco text-text " +
    "not-aria-disabled:hover:bg-accent",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-button-x-md py-button-y-md text-ui-s",
  lg: "px-button-x-lg py-button-y-lg text-button-lg",
};

const iconSizes: Record<ButtonSize, string> = {
  md: "gap-3 py-2 pr-2 pl-4 text-ui-s whitespace-nowrap",
  lg: "gap-4 py-3 pr-3 pl-6 text-button-lg",
};

/**
 * Кнопка дизайн-системи. Три варіації (`primary`, `secondary`, `soft`), два
 * розміри (`md`, `lg`), стани default, hover, focus і disabled.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  icon,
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
        className={`${base} ${variants[variant]} ${icon ? iconSizes[size] : sizes[size]}`}
      >
        {children}
        {icon && (
          <span
            aria-hidden="true"
            className="inline-flex size-6 items-center justify-center rounded-control bg-text text-canvas"
          >
            {icon}
          </span>
        )}
      </button>
      {hasReason && (
        <p id={reasonId} className="text-ui-s text-text-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
