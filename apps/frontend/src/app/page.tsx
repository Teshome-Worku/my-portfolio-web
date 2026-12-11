import type { Metadata } from "next";
import Hero from "@/sections/Hero";
import AnimatedIntro from "@/components/AnimatedIntro";

export const metadata: Metadata = {
  title: "Kenan Worku | Full-Stack Developer & Web Developer Portfolio",
  description:
    "Explore the portfolio of Kenan Worku, a Full-Stack Developer building modern websites, web applications, and custom digital solutions. Discover selected projects, technical skills, and development experience.",
  alternates: {
    canonical: "https://www.kenandev.tech/",
  },
  openGraph: {
    title: "Kenan Worku | Full-Stack Developer & Web Developer Portfolio",
    description:
      "Explore the portfolio of Kenan Worku, a Full-Stack Developer building modern websites, web applications, and custom digital solutions. Discover selected projects, technical skills, and development experience.",
    siteName: "Kenan Worku",
    url: "https://www.kenandev.tech/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenan Worku | Full-Stack Developer & Web Developer Portfolio",
    description:
      "Explore the portfolio of Kenan Worku, a Full-Stack Developer building modern websites, web applications, and custom digital solutions. Discover selected projects, technical skills, and development experience.",
  },
};

export default function Home() {
  return (
    <>
      <AnimatedIntro />
      <Hero />
    </>
  );
}
