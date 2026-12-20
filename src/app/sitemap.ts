import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/contentStore";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const content = await getSiteContent();
  const lastModified =
    content.updatedAt && content.updatedAt !== new Date(0).toISOString()
      ? new Date(content.updatedAt)
      : new Date();

  const toAbsolute = (img: string) =>
    img.startsWith("http") ? img : `${baseUrl}${img}`;

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        toAbsolute(content.home.heroImageUrl),
        toAbsolute("/images/hero-station-charger-family-mobile.jpg"),
        toAbsolute(content.home.mindsSection.founderImageUrl),
        toAbsolute(content.home.whyEvion.imageUrl),
      ],
    },
    {
      url: `${baseUrl}/service`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        toAbsolute(content.service.heroBackdropImageUrl),
        toAbsolute(content.service.hardware.chargerImageUrl),
      ],
    },
    {
      url: `${baseUrl}/franchise`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        toAbsolute(content.about.heroImageUrl),
        toAbsolute(content.about.founder.imageUrl),
      ],
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/cookies-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
