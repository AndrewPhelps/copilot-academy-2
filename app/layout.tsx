import type { Metadata } from "next";
import { Bebas_Neue, Space_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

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
    <html lang="en" className={`h-full ${bebasNeue.variable} ${spaceMono.variable}`}>
      <body className="min-h-full bg-black text-yellow overflow-x-hidden">{children}</body>
    </html>
  );
}
