import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Donate Now | Support Arogya Bandhan Foundation",
  description:
    "Donate to Arogya Bandhan Foundation and support free health camps, food distribution, mass marriages, child welfare, and women empowerment across Bihar, India. 100% verified, tax-compliant receipts.",
  keywords: [
    "Donate Arogya Bandhan Foundation",
    "NGO Donation India",
    "Donate Healthcare NGO",
    "Tax Deductible NGO Donation India",
    "Support Social Welfare Bihar",
    "80G Donation India",
  ],
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Donate to Arogya Bandhan Foundation | Support Healthcare & Welfare",
    description:
      "Every donation powers free medical camps, food kits, mass marriages, and child welfare programs by Arogya Bandhan Foundation. Instant official tax receipt generated.",
    url: "/donate",
    type: "website",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        width: 1200,
        height: 630,
        alt: "Donate to Arogya Bandhan Foundation — Support Health & Welfare in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Donate | Arogya Bandhan Foundation",
    description:
      "Support free health camps, food drives, and social welfare programs in Bihar India.",
    images: ["/images/hero_healthcare.jpg"],
  },
};

const donateJsonLd = {
  "@context": "https://schema.org",
  "@type": "DonateAction",
  name: "Donate to Arogya Bandhan Foundation",
  description:
    "Support free healthcare, food distribution, and social welfare programs in Bihar, India.",
  url: "https://www.arogyabandhanfoundation.co.in/donate",
  recipient: {
    "@type": "NGO",
    name: "Arogya Bandhan Foundation",
    url: "https://www.arogyabandhanfoundation.co.in",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.arogyabandhanfoundation.co.in",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Donate",
      item: "https://www.arogyabandhanfoundation.co.in/donate",
    },
  ],
};

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={donateJsonLd} id="donate-jsonld" />
      <JsonLd data={breadcrumbJsonLd} id="donate-breadcrumb-jsonld" />
      {children}
    </>
  );
}
