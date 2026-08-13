import type { Metadata } from "next";
import { Cinzel, Geist, Geist_Mono, Grenze_Gotisch, Pinyon_Script } from "next/font/google";
import "./globals.css";
import Nav from "./_components/layout/nav/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const grenzeGotisch = Grenze_Gotisch({
  variable: "--font-grenze-gotisch",
  subsets: ["latin"],
});

const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon-script",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dreamy Land",
  description: "Welcome to Dreamy land",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${grenzeGotisch.variable} ${pinyonScript.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-white dark:bg-zinc-900">
        <Nav className="opacity-30 hover:opacity-100" listClassName="bg-white dark:bg-zinc-700" />
        {children}
      </body>
    </html>
  );
}
