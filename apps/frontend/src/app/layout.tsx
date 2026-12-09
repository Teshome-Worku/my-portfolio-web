import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kenandev.tech"),
  title: "Kenan Worku | Full-Stack Developer",
  description:
    "Kenan Worku is a Full-Stack Developer building modern websites, web applications, and custom digital solutions using modern web technologies.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.kenandev.tech",
    siteName: "Kenan Worku",
    title: "Kenan Worku | Full-Stack Developer",
    description:
      "Kenan Worku is a Full-Stack Developer building modern websites, web applications, and custom digital solutions using modern web technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenan Worku | Full-Stack Developer",
    description:
      "Kenan Worku is a Full-Stack Developer building modern websites, web applications, and custom digital solutions using modern web technologies.",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
