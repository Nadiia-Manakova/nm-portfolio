import { Inter } from "next/font/google";

// Placeholder family (neutral grotesque with Cyrillic) until the real one is checked in Figma.
export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});
