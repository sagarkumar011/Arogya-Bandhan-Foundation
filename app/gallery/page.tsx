import React from "react";
import prisma from "@/lib/prisma";
import GalleryLightbox from "@/components/GalleryLightbox";

export const metadata = {
  title: "Media Gallery | Arogya Bandhan Foundation",
  description:
    "Browse authentic photographs and visuals from Arogya Bandhan Foundation's free medical camps, health awareness drives, food distribution, rural welfare programs, and community initiatives across Bihar, India.",
  keywords: [
    "Arogya Bandhan Foundation Photos",
    "NGO Gallery Bihar",
    "Health Camp Photos India",
    "Community Welfare Photos Bihar",
  ],
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Media Gallery | Arogya Bandhan Foundation",
    description:
      "Authentic photos from health camps, food drives, rural welfare, and community programs by Arogya Bandhan Foundation.",
    url: "/gallery",
    type: "website",
    images: [
      {
        url: "/images/hero_healthcare.jpg",
        width: 1200,
        height: 630,
        alt: "Media Gallery — Arogya Bandhan Foundation Programs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Arogya Bandhan Foundation",
    description: "Photos from NGO health camps, food distribution, and welfare activities in Bihar.",
    images: ["/images/hero_healthcare.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  let images: any[] = [];
  try {
    images = await prisma.galleryImage.findMany({
      orderBy: { displayOrder: "asc" },
    });
  } catch (error) {
    console.error("GalleryPage database query fallback:", error);
  }

  return (
    <div className="space-y-0">
      {/* Banner */}
      <section className="bg-[#0B2F2A] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0877C9]">
              Visual Field Archive
            </span>
            <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
              Our Community in Action
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              Real moments from our mobile health clinics, village health screenings, women's wellness workshops, and youth volunteer drives.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-slate-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GalleryLightbox images={images} />
        </div>
      </section>
    </div>
  );
}
