import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис, 1–2 речення. */
  description: string;
  /** Куди веде картка. */
  href: string;
  /** Обкладинка, імпортована з `src/assets`. */
  image: StaticImageData;
  /** Опис обкладинки для скрінрідерів; порожній рядок, якщо картинка суто декоративна. */
  imageAlt?: string;
}

/**
 * Клікабельна картка роботи: обкладинка, назва, короткий опис.
 * Уся картка — одне посилання.
 */
export function WorkCard({
  title,
  description,
  href,
  image,
  imageAlt = "",
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "flex flex-col gap-4 rounded-card border-thin border-text bg-surface-deco p-4 font-sans text-text " +
        "outline-offset-2 focus-visible:outline-2 focus-visible:outline-text " +
        "transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
      }
    >
      <div className="relative aspect-cover w-full overflow-hidden rounded-card">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 48rem) 48rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-card-title">{title}</h3>
        <p className="text-ui-m text-text-muted">{description}</p>
      </div>
    </Link>
  );
}
