import type { Metadata } from "next";
import { About } from "@/components/sections/About";

export const metadata: Metadata = { title: "Про мене — Nadiia Manakova" };

export default function Page() {
  return <About as="h1" />;
}
