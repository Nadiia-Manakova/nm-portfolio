"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
}

export interface NavigationProps {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** `href` активного пункту (поточна сторінка). */
  activeHref?: string;
  /** Назва меню для скрінрідерів. */
  label?: string;
  /** Текст кнопки меню на вузькому екрані. */
  menuLabel?: string;
}

/**
 * Навігація сайту. На широкому екрані пункти стоять у рядок. На вузькому
 * вони ховаються за кнопку; відкрите меню лежить поверх контенту і
 * закривається клавішею Escape, вибором пункту або повторним натисканням кнопки.
 */
export function Navigation({
  items,
  activeHref,
  label = "Головне меню",
  menuLabel = "Меню",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label={label} className="relative font-sans text-text">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={
          "rounded-control border-2 border-text-muted bg-surface-alt px-4 py-2 text-ui-m " +
          "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
          "hover:bg-surface-deco md:hidden"
        }
      >
        {menuLabel}
      </button>
      <ul
        id={listId}
        className={
          (open ? "flex " : "hidden ") +
          "absolute top-full left-0 z-10 mt-2 min-w-full flex-col gap-2 rounded-card border-2 border-line bg-surface-alt p-2 " +
          "md:static md:mt-0 md:flex md:min-w-0 md:flex-row md:flex-wrap md:items-center md:gap-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0"
        }
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li
              key={item.href}
              className="md:flex md:items-center md:not-first:before:mr-3.5 md:not-first:before:content-['·']"
            >
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                data-active={active || undefined}
                onClick={() => setOpen(false)}
                className={
                  "block rounded-control px-4 py-2 text-ui-m whitespace-nowrap transition-colors duration-150 " +
                  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
                  "md:rounded-none md:p-0 " +
                  "data-active:font-semibold data-active:text-accent " +
                  "hover:bg-surface-deco md:hover:bg-transparent hover:text-accent"
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
