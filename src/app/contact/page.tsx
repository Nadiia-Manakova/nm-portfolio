import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = { title: "Контакти — Nadiia Manakova" };

export default function Page() {
  return <Contact as="h1" />;
}
