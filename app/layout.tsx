import "./globals.css";
import LanguageShell from "@/components/LanguageShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raahat – Civic issues, made visible",
  description: "Report local civic issues, follow their progress and confirm when they are fixed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><LanguageShell>{children}</LanguageShell></body>
    </html>
  );
}
