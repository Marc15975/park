import type { Metadata } from "next";
import { Geist_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { ThemeScript, ThemeSync } from "@/components/theme-provider";
import { LocaleProvider } from "@/lib/i18n/client";
import { isLocale, LOCALES } from "@/lib/i18n/config";
import { getLocale, getT } from "@/lib/i18n/server";
import "../globals.css";

const body = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: `Monte Mayor · ${t("Parque de atracciones")}`,
    description: t("Entradas y servicios del parque de atracciones Monte Mayor"),
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  if (!isLocale((await params).lang)) notFound();
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      // El tema se pone en el navegador antes de que React tome la página.
      suppressHydrationWarning
      className={`${body.variable} ${display.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
