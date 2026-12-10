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

const profilePageData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://www.kenandev.tech/about#profilepage",
  url: "https://www.kenandev.tech/about",
  name: "About Kenan Worku | Full-Stack Developer",
  mainEntity: {
    "@id": "https://www.kenandev.tech/#person",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageData).replace(/</g, "\\u003c"),
        }}
      />
      <About />
    </>
  );
}
