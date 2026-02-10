import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// PrimeReact styles
import "primeicons/primeicons.css";
import "primereact/resources/primereact.min.css";

import "primereact/resources/themes/lara-dark-amber/theme.css";

import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";



// Components
import Navbar from "./components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfólio | Marcos Paulo",
  description:
    "Portfólio de Marcos Paulo — Desenvolvedor Fullstack com foco em Backend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black dark:bg-black dark:text-white`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
