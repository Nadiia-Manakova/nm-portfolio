import type { ReactNode } from "react";

interface SplitSectionProps {
  id: string;
  /** Перша частина заголовка: ліворуч від фото, вирівняна вправо. */
  title: string;
  /** Друга, приглушена частина: праворуч від фото. */
  accentTitle: string;
  /** `h1`, якщо секція є головною на своїй сторінці. */
  as?: "h1" | "h2";
  /** Місце заголовка в сітці, коли воно інше, ніж звичайне. */
  titleClassName?: string;
  accentClassName?: string;
  /** Фото й інший вміст: кожен елемент сам задає своє місце в сітці з 12 колонок. */
  children: ReactNode;
}

/** Асиметрична секція: фото розбиває заголовок на дві частини. */
export function SplitSection({
  id,
  title,
  accentTitle,
  as: Heading = "h2",
  titleClassName = "lg:col-span-4 lg:col-start-1 lg:row-start-1",
  accentClassName = "lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end",
  children,
}: SplitSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-container-page px-8 pt-section lg:px-gutter"
    >
      <div className="grid grid-cols-1 content-start gap-6 lg:grid-cols-12">
        <Heading id={`${id}-title`} className="contents font-display text-title uppercase">
          <span className={`block lg:text-right ${titleClassName}`}>{title}</span>{" "}
          <span className={`block text-right text-text-muted lg:text-left ${accentClassName}`}>
            {accentTitle}
          </span>
        </Heading>
        {children}
      </div>
    </section>
  );
}
