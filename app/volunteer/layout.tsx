import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Volunteer | Arogya Bandhan Foundation",
  description:
    "Join Arogya Bandhan Foundation as a volunteer. Help conduct health camps, food drives, education sessions, and rural welfare activities across Bihar, India.",
  keywords: [
    "Volunteer Arogya Bandhan Foundation",
    "NGO Volunteer Bihar India",
    "Volunteer Healthcare NGO",
    "Social Work Volunteer India",
    "Community Service Bihar",
  ],
  alternates: {
    canonical: "/volunteer",
  },
  openGraph: {
    title: "Become a Volunteer | Arogya Bandhan Foundation",
    description:
      "Make a real difference. Volunteer with Arogya Bandhan Foundation and help communities through healthcare, education, and welfare services.",
    url: "/volunteer",
    type: "website",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        width: 1200,
        height: 630,
        alt: "Volunteer with Arogya Bandhan Foundation in Bihar India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Volunteer | Arogya Bandhan Foundation",
    description: "Join our volunteers and help deliver healthcare and welfare across Bihar, India.",
    images: ["/images/hero_healthcare.jpg"],
  },
};

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
