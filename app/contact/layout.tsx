import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Us | Arogya Bandhan Foundation",
  description:
    "Get in touch with Arogya Bandhan Foundation. Reach our secretariat in Patna, Bihar for queries about donations, volunteering, health camps, or partnerships.",
  keywords: [
    "Contact Arogya Bandhan Foundation",
    "NGO Contact Bihar",
    "Donate Contact India",
    "Volunteer NGO Bihar",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Arogya Bandhan Foundation",
    description:
      "Connect with Arogya Bandhan Foundation for health camps, donations, volunteering, or partnerships.",
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Arogya Bandhan Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Arogya Bandhan Foundation",
    description: "Reach Arogya Bandhan Foundation for NGO queries, donations, volunteering.",
    images: ["/images/hero_healthcare.jpg"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Arogya Bandhan Foundation",
  url: "https://www.arogyabandhanfoundation.co.in/contact",
  description:
    "Contact page for Arogya Bandhan Foundation — reach us for donations, volunteering, health camps, and partnerships.",
  mainEntity: {
    "@type": "NGO",
    name: "Arogya Bandhan Foundation",
    telephone: "+91-75449-90585",
    email: "aarogyabandhanfoundation@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "VILL- DAHIBHATTA, TOLA- DAHIBHATTA, PANCH- NISIAWAN, BLOCK- MASAURHI",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "801105",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 09:00-18:00",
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
      name: "Contact",
      item: "https://www.arogyabandhanfoundation.co.in/contact",
    },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={contactJsonLd} id="contact-jsonld" />
      <JsonLd data={breadcrumbJsonLd} id="contact-breadcrumb-jsonld" />
      {children}
    </>
  );
}
