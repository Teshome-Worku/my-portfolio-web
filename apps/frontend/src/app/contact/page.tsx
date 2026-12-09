import type { Metadata } from "next";
import Contact from "@/sections/Contact";

export const metadata: Metadata = {
  title: "Contact Kenan Worku | Hire a Full-Stack Developer",
  description:
    "Get in touch with Kenan Worku for full-stack development projects, modern websites, web applications, and custom digital solutions.",
  alternates: {
    canonical: "https://www.kenandev.tech/contact",
  },
  openGraph: {
    title: "Contact Kenan Worku | Hire a Full-Stack Developer",
    description:
      "Get in touch with Kenan Worku for full-stack development projects, modern websites, web applications, and custom digital solutions.",
    url: "https://www.kenandev.tech/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Kenan Worku | Hire a Full-Stack Developer",
    description:
      "Get in touch with Kenan Worku for full-stack development projects, modern websites, web applications, and custom digital solutions.",
  },
};

export default function ContactPage() {
  return <Contact />;
}
