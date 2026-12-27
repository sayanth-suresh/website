import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildBreadcrumbJsonLd, buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "About EVION Charging — EV Charging Network in Kerala & India",
    description:
      "Learn about EVION Charging Private Limited (evioncharging), founder Sayanth Suresh K, and our journey from 25 EV charging stations in Kerala to 500 partner-owned stations across India.",
    path: "/about",
    keywords: [
      "evioncharging",
      "EVION Charging Private Limited",
      "Sayanth Suresh K EVION founder",
      "EV charging company Kerala",
      "EV charging network India",
      "EV infrastructure vision mission India",
      "500 EV stations India",
    ],
    image: content.about.heroImageUrl,
  });
}

export default async function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl();

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${siteUrl}/about`,
    name: "About EVION Charging Private Limited",
    description: content.about.heroDescription,
    mainEntity: {
      "@type": "Organization",
      name: "EVION Charging Private Limited",
      alternateName: "evioncharging",
      url: siteUrl,
      areaServed: ["Kerala", "India"],
      founder: {
        "@type": "Person",
        name: content.about.founder.name,
        jobTitle: content.about.founder.role,
        image: `${siteUrl}${content.about.founder.imageUrl}`,
      },
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
