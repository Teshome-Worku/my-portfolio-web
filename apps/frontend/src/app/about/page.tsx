import type { Metadata } from "next";
import About from "@/sections/About";

export const metadata: Metadata = {
  title: "About Kenan Worku | Full-Stack Developer",
  description:
    "Learn more about Kenan Worku, a Full-Stack Developer focused on building modern websites, scalable web applications, and practical digital solutions.",
  alternates: {
    canonical: "https://www.kenandev.tech/about",
  },
  openGraph: {
    title: "About Kenan Worku | Full-Stack Developer",
    description:
      "Learn more about Kenan Worku, a Full-Stack Developer focused on building modern websites, scalable web applications, and practical digital solutions.",
    url: "https://www.kenandev.tech/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Kenan Worku | Full-Stack Developer",
    description:
      "Learn more about Kenan Worku, a Full-Stack Developer focused on building modern websites, scalable web applications, and practical digital solutions.",
  },
};

export default function AboutPage() {
  return <About />;
}
