"use client";

import Link from "next/link";
import type { ReactNode } from "react";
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
  /** Назва кнопки-бургера для скрінрідерів. */
  menuLabel?: string;
  /** Додатковий вміст у відкритому меню на вузькому екрані (мови, CV). */
  menuExtra?: ReactNode;
}

/**
 * Навігація сайту. На широкому екрані пункти стоять у рядок. На вузькому
 * вони ховаються за кнопку-бургер праворуч; відкрите меню лежить поверх контенту і
 * закривається клавішею Escape, вибором пункту або повторним натисканням кнопки.
 */
export function Navigation({
  items,
  activeHref,
  label = "Головне меню",
  menuLabel = "Меню",
  menuExtra,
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
    <nav aria-label={label} className="relative flex justify-end font-sans text-text md:block">
      <button
        ref={buttonRef}
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={
          "rounded-control border-thin border-text-muted bg-canvas p-2 " +
          "cursor-pointer outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
          "hover:bg-surface-deco md:hidden"
        }
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-6"
        >
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <div
        id={listId}
        className={
          (open ? "flex " : "hidden ") +
          "absolute top-full right-0 z-10 mt-2 min-w-full flex-col gap-4 rounded-card border-thin border-text bg-canvas p-4 " +
          "md:contents"
        }
      >
      <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center md:gap-3">
        {items.map((item, index) => {
          const active = item.href === activeHref;
          return (
            <li
              key={item.href}
              className="md:flex md:items-center"
            >
              {index > 0 && (
                <span aria-hidden="true" className="hidden md:mr-3 md:inline">
                  ·
                </span>
              )}
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                data-active={active || undefined}
                onClick={() => setOpen(false)}
                className={
                  "block rounded-control px-4 py-2 text-ui-m whitespace-nowrap transition-colors duration-150 " +
                  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
                  "md:rounded-none md:p-0 " +
                  "underline-offset-8 data-active:font-semibold data-active:underline " +
                  "hover:bg-surface-deco md:hover:bg-transparent md:hover:underline"
                }
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
        {menuExtra && <div className="flex flex-col items-start gap-4 md:hidden">{menuExtra}</div>}
      </div>
    </nav>
  );
}
