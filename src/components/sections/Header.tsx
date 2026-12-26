"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";
import { DownloadIcon } from "./DownloadIcon";

const menu = [
  { label: "Кейси", href: "/cases" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
  { label: "Відгуки", href: "/reviews" },
];

const languages = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "ua", label: "UA" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  // Shown in the header row from md, and inside the burger menu below it.
  const controls = (
    <>
      <LanguageSwitch languages={languages} defaultValue="ua" />
      <Button variant="secondary" icon={<DownloadIcon />} onClick={() => router.push("/contact")}>
        Завантажити CV
      </Button>
    </>
  );

  return (
    <header
      id="header"
      className="mx-auto flex w-full max-w-container-page items-center justify-between gap-4 px-8 py-6 md:flex-col md:items-start lg:flex-row lg:items-center xl:px-gutter"
    >
      <div className="order-2 md:order-1 lg:flex-1">
        {/* key: the menu closes after moving to another page */}
        <Navigation key={pathname} items={menu} activeHref={pathname} menuExtra={controls} />
      </div>
      <Link
        href="/"
        className="order-1 font-display text-logo outline-offset-2 focus-visible:outline-2 focus-visible:outline-text md:order-2"
      >
        Nadiia Manakova
      </Link>
      <div className="order-3 hidden items-center gap-6 md:flex lg:flex-1 lg:justify-end">
        {controls}
      </div>
    </header>
  );
}
