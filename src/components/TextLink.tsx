import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export interface TextLinkProps
  extends Omit<ComponentPropsWithoutRef<"a">, "className" | "href"> {
  /** Адреса: сторінка сайту, якір, `mailto:` або зовнішній сайт. */
  href: string;
  /** Текст посилання. */
  children: ReactNode;
  /** `default` на світлому фоні, `inverse` на темному (футер). */
  tone?: "default" | "inverse";
  /** Вимкнене посилання: без адреси, з `aria-disabled`. */
  disabled?: boolean;
}

const base = "underline outline-offset-2 focus-visible:outline-2";

const tones = {
  default: "text-text hover:text-text-muted focus-visible:outline-text",
  inverse: "text-canvas hover:text-accent focus-visible:outline-canvas",
};

const disabledTones = {
  default: "text-text-muted focus-visible:outline-text",
  inverse: "text-surface-deco focus-visible:outline-canvas",
};

/**
 * Текстове посилання з підкресленням. Розмір тексту бере від батьківського
 * елемента. Стани: default, hover, focus, disabled.
 */
export function TextLink({
  href,
  children,
  tone = "default",
  disabled = false,
  ...rest
}: TextLinkProps) {
  if (disabled) {
    return (
      <a
        {...rest}
        role="link"
        tabIndex={0}
        aria-disabled="true"
        className={`${base} cursor-not-allowed ${disabledTones[tone]}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link {...rest} href={href} className={`${base} ${tones[tone]}`}>
      {children}
    </Link>
  );
}
