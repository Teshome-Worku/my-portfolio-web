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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.kenandev.tech/#person",
      name: "Kenan Worku",
      url: "https://www.kenandev.tech/",
      image: "https://www.kenandev.tech/images/kenan-worku.jpg",
      jobTitle: "Full-Stack Developer",
      description:
        "Kenan Worku is a Full-Stack Developer building modern websites, web applications, and custom digital solutions.",
      sameAs: [
        "https://github.com/Teshome-Worku",
        "https://www.linkedin.com/in/kenan-worku-017834392/",
        "https://www.upwork.com/freelancers/~01998761aafa14f013",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.kenandev.tech/#website",
      url: "https://www.kenandev.tech/",
      name: "Kenan Worku | Full-Stack Developer",
      description:
        "Kenan Worku is a Full-Stack Developer building modern websites, web applications, and custom digital solutions using modern web technologies.",
      publisher: { "@id": "https://www.kenandev.tech/#person" },
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
