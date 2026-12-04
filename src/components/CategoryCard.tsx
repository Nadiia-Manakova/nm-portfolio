import type { ReactNode } from "react";

export interface CategoryCardProps {
  /** Назва категорії. */
  title: string;
  /** Короткий опис, одне речення. */
  description?: string;
  /** Знак у колі над назвою; за замовчуванням «#». */
  icon?: ReactNode;
}

/**
 * Картка категорії: знак у колі, назва і короткий опис, вирівняні за лівим
 * краєм. Не клікабельна; для картки-посилання на роботу є `WorkCard`.
 */
export function CategoryCard({ title, description, icon = "#" }: CategoryCardProps) {
  return (
    <div className="flex flex-col items-start gap-2.5 rounded-card bg-surface-deco px-5 py-6 font-sans text-text">
      <span
        aria-hidden="true"
        className="mb-2 grid size-[41px] place-items-center rounded-control bg-canvas text-card-icon text-accent"
      >
        {icon}
      </span>
      <h3 className="font-display text-card-title">{title}</h3>
      {description && <p className="text-ui-m opacity-80">{description}</p>}
    </div>
  );
}
