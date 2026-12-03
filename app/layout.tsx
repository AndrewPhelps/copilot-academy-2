import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "Copilot Academy 2.0",
  description: "Microsoft Copilot Academy - Interactive Training Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full ${spaceMono.variable}`}>
      <body className="min-h-full bg-black text-yellow overflow-x-hidden">{children}</body>
    </html>
  );
}
