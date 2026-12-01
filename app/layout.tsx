import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import SiteLayoutWrapper from "@/components/SiteLayoutWrapper";

const SITE_URL = "https://www.arogyabandhanfoundation.co.in";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${SITE_URL}/#organization`,
  name: "Arogyabandhan Foundation",
  alternateName: "Arogyabandhan",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/images/hero_healthcare.jpg`,
  description:
    "Arogyabandhan Foundation is a social welfare organization in Patna, Bihar, India dedicated to accessible healthcare, free medical camps, food distribution, child welfare, mass marriage, women empowerment, and rural development.",
  foundingDate: "2026",
  foundingLocation: {
    "@type": "Place",
    name: "Patna, Bihar, India",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "VILL- DAHIBHATTA, TOLA- DAHIBHATTA, PANCH- NISIAWAN, BLOCK- MASAURHI",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "801105",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-75449-90585",
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["Hindi", "English"],
    },
    {
      "@type": "ContactPoint",
      email: "aarogyabandhanfoundation@gmail.com",
      contactType: "customer support",
    },
  ],
  sameAs: [
    "https://facebook.com/arogyabandhan",
    "https://instagram.com/arogyabandhan",
    "https://youtube.com/@arogyabandhan",
    "https://linkedin.com/company/arogyabandhan",
    "https://x.com/arogyabandhan",
  ],
  areaServed: {
    "@type": "Place",
    name: "Patna, Bihar, India",
  },
  knowsAbout: [
    "Healthcare",
    "Rural Development",
    "Child Welfare",
    "Women Empowerment",
    "Food Distribution",
    "Community Development",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Arogyabandhan Foundation",
  alternateName: "Arogyabandhan",
  description:
    "Official website of Arogyabandhan Foundation — a social welfare organization in Patna, Bihar, India working for health, education, and community welfare.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
  inLanguage: ["en-IN", "hi-IN"],
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  SITE_URL;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#087F5B",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arogyabandhan Foundation | Healthy People | Stronger Communities",
    template: "%s | Arogyabandhan Foundation",
  },
  description:
    "Arogyabandhan Foundation is a social welfare organization in Patna, Bihar, India dedicated to free healthcare camps, food distribution, child welfare, women empowerment, and rural development.",
  keywords: [
    "Arogyabandhan Foundation",
    "Arogyabandhan",
    "Arogya Bandhan Foundation",
    "NGO Patna Bihar",
    "Healthcare NGO India",
    "Free Medical Camps Bihar",
    "Rural Health Camps India",
    "Social Welfare Foundation Bihar",
    "Free Health Checkup Patna",
    "Food Distribution NGO India",
    "Child Welfare NGO Bihar",
    "Women Empowerment NGO India",
    "Mass Marriage NGO Bihar",
    "Donate NGO India",
    "Healthy People Stronger Communities",
  ],
  authors: [{ name: "Arogyabandhan Foundation", url: siteUrl }],
  creator: "Arogyabandhan Foundation",
  publisher: "Arogyabandhan Foundation",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.arogyabandhanfoundation.co.in/",
  },
  openGraph: {
    title: "Arogyabandhan Foundation | Healthy People | Stronger Communities",
    description:
      "Arogyabandhan Foundation empowers underserved communities in Patna, Bihar, India through accessible healthcare, free medical camps, food distribution, child welfare, women empowerment, and rural development.",
    url: "https://www.arogyabandhanfoundation.co.in/",
    siteName: "Arogyabandhan Foundation",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        width: 1200,
        height: 630,
        alt: "Arogyabandhan Foundation — Free Healthcare Camps and Community Welfare in Patna, Bihar, India",
        type: "image/jpeg",
      },
    ],
    locale: "en_IN",
    type: "website",
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    site: "@arogyabandhan",
    creator: "@arogyabandhan",
    title: "Arogyabandhan Foundation | Healthy People | Stronger Communities",
    description:
      "Arogyabandhan Foundation — free healthcare, food distribution, women empowerment & rural welfare NGO in Patna, Bihar, India.",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        alt: "Arogyabandhan Foundation Healthcare Mission",
        width: 1200,
        height: 630,
      },
    ],
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/logo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/logo.png",
  },
  manifest: "/site.webmanifest",
  category: "nonprofit",
  classification: "Social Welfare / NGO",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="geo.region" content="IN-BR" />
        <meta name="geo.placename" content="Patna, Bihar, India" />
        <meta name="geo.position" content="25.5941;85.1376" />
        <meta name="ICBM" content="25.5941, 85.1376" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <Script
          id="org-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          strategy="beforeInteractive"
        />
        <Script
          id="website-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
          strategy="beforeInteractive"
        />
      </head>
      <body className="antialiased selection:bg-[#EAF7F2] selection:text-[#087F5B]">
        <LanguageProvider>
          <AuthProvider>
            <SiteLayoutWrapper>{children}</SiteLayoutWrapper>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
