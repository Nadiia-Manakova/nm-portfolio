import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { onest, unbounded } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nadiia Manakova — Portfolio",
  description: "UI/UX Designer & UI/UX Engineer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${onest.variable} ${unbounded.variable}`}>
      <body className="overflow-x-clip bg-canvas font-sans text-text">
        <div className="relative z-30">
          <Header />
        </div>
        <main>{children}</main>
        <Footer className="mt-section" />
      </body>
    </html>
  );
}
