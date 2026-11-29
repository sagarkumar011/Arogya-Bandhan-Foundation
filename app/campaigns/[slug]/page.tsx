import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import CampaignDetailClient from "./CampaignDetailClient";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.arogyabandhanfoundation.co.in";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  try {
    const campaign = await prisma.campaign.findFirst({
      where: { OR: [{ slug: params.slug }, { id: params.slug }] },
    });
    if (!campaign) return { title: "Campaign Not Found" };
    const title = `${campaign.title} | Arogya Bandhan Foundation`;
    const description = campaign.description || "Support this campaign by Arogya Bandhan Foundation.";
    const imageUrl = campaign.coverImage || "/images/hero_healthcare.jpg";
    return {
      title,
      description,
      alternates: { canonical: `/campaigns/${params.slug}` },
      openGraph: {
        title,
        description,
        url: `/campaigns/${params.slug}`,
        type: "website",
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
            alt: campaign.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [imageUrl],
      },
    };
  } catch {
    return { title: "Campaign Details | Arogya Bandhan Foundation" };
  }
}

export default async function CampaignDetailPage({ params }: { params: { slug: string } }) {
  let campaign = null;

  try {
    campaign = await prisma.campaign.findFirst({
      where: { OR: [{ slug: params.slug }, { id: params.slug }] },
      include: {
        donations: {
          where: { status: "SUCCESS" },
          orderBy: { createdAt: "desc" },
          take: 10,
          select: {
            id: true,
            donorName: true,
            amount: true,
            isAnonymous: true,
            createdAt: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("CampaignDetailPage database error:", error);
  }

  if (!campaign) notFound();

  return <CampaignDetailClient campaign={campaign} />;
}
