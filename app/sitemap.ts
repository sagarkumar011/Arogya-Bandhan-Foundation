import { MetadataRoute } from "next";
import prisma, { isDatabaseConfigured } from "@/lib/prisma";
import { ALL_PROGRAMS } from "@/lib/programs-data";

// Known static program slugs that always exist
const STATIC_PROGRAM_SLUGS = [
  "health-camps",
  "food-drives",
  "mass-marriage",
  "child-education",
  "women-empowerment",
  "community-support",
  "community-awareness",
  "social-welfare",
  "rural-development",
  "emergency-relief",
  "blood-donation-camps",
  "community-welfare",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    "https://www.arogyabandhanfoundation.co.in";

  const now = new Date();

  // Core static public routes with accurate priorities
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/programs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/donate`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/campaigns`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/events`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/volunteer`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/gallery`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/success-stories`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/transparency`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteUrl}/faq`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  // Static program sub-pages
  const staticProgramRoutes: MetadataRoute.Sitemap = STATIC_PROGRAM_SLUGS.map((slug) => ({
    url: `${siteUrl}/programs/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Fetch dynamic content URLs safely if database is connected
  let dynamicRoutes: MetadataRoute.Sitemap = [];
  if (isDatabaseConfigured()) {
    try {
      const [campaigns, programs, blogs] = await Promise.all([
        prisma.campaign.findMany({
          where: { status: "ACTIVE" },
          select: { slug: true, updatedAt: true },
        }),
        prisma.program.findMany({
          where: { status: "ACTIVE" },
          select: { slug: true, updatedAt: true },
        }),
        prisma.blogPost.findMany({
          where: { isPublished: true },
          select: { slug: true, updatedAt: true },
        }),
      ]);

      const campaignUrls = campaigns.map((c) => ({
        url: `${siteUrl}/campaigns/${c.slug}`,
        lastModified: c.updatedAt || now,
        changeFrequency: "daily" as const,
        priority: 0.85,
      }));

      const programsToMap = programs.length > 0 ? programs : ALL_PROGRAMS;
      const programUrls = programsToMap.map((p: any) => ({
        url: `${siteUrl}/programs/${p.slug}`,
        lastModified: p.updatedAt || now,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      }));

      const blogUrls = blogs.map((b) => ({
        url: `${siteUrl}/blog/${b.slug}`,
        lastModified: b.updatedAt || now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));

      dynamicRoutes = [...campaignUrls, ...programUrls, ...blogUrls];
    } catch (err) {
      console.warn("Could not fetch dynamic sitemap routes:", err);
    }
  }

  // Merge: dynamic DB program routes override static ones if present
  const programSlugsFromDB = new Set(
    dynamicRoutes.filter((r) => r.url.includes("/programs/")).map((r) => r.url)
  );
  const filteredStaticProgramRoutes = staticProgramRoutes.filter(
    (r) => !programSlugsFromDB.has(r.url)
  );

  return [...staticRoutes, ...filteredStaticProgramRoutes, ...dynamicRoutes];
}
