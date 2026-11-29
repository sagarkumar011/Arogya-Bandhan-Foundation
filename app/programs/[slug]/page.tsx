import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgramDetailView from "@/components/ProgramDetailView";
import { getProgramBySlug } from "@/lib/programs-data";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const program = await getProgramBySlug(params.slug);
  if (!program) {
    return {
      title: "Program Focus | Arogya Bandhan Foundation",
    };
  }
  const title = `${program.title} | Arogya Bandhan Foundation`;
  const description = program.description || `Learn about the ${program.title} program by Arogya Bandhan Foundation.`;
  return {
    title,
    description,
    alternates: { canonical: `/programs/${params.slug}` },
    openGraph: {
      title,
      description,
      url: `/programs/${params.slug}`,
      type: "website",
      images: [
        {
          url: "/images/hero_healthcare.jpg",
          width: 1200,
          height: 630,
          alt: `${program.title} — Arogya Bandhan Foundation Program`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero_healthcare.jpg"],
    },
  };
}

export function generateStaticParams() {
  return [
    { slug: "social-welfare" },
    { slug: "food-distribution" },
    { slug: "child-welfare" },
    { slug: "education-support" },
    { slug: "rural-development" },
    { slug: "emergency-relief" },
    { slug: "blood-donation-camps" },
    { slug: "community-welfare" },
  ];
}

export default async function DynamicProgramDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const program = await getProgramBySlug(params.slug);

  if (!program) {
    notFound();
  }

  return <ProgramDetailView program={program} />;
}
