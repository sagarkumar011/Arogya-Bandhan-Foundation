import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Arogya Bandhan Foundation",
  description:
    "Find answers to common questions about donations, volunteering, health camps, programs, and the work of Arogya Bandhan Foundation.",
  keywords: [
    "FAQ Arogya Bandhan Foundation",
    "NGO Questions India",
    "Donation FAQ India",
    "Volunteer FAQ NGO Bihar",
  ],
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | Arogya Bandhan Foundation",
    description:
      "Answers to your questions about donations, volunteering, programs, and how Arogya Bandhan Foundation works.",
    url: "/faq",
    type: "website",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        width: 1200,
        height: 630,
        alt: "FAQ — Arogya Bandhan Foundation",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "FAQ | Arogya Bandhan Foundation",
    description: "Common questions about NGO donations, volunteering, and programs.",
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
