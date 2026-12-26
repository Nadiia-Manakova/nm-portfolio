import type { Metadata } from "next";
import { Reviews } from "@/components/sections/Reviews";

export const metadata: Metadata = { title: "Відгуки — Nadiia Manakova" };

export default function Page() {
  return <Reviews />;
}
