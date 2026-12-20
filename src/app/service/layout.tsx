import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "What We Do — Turnkey EV Charging Services & Hardware",
    description:
      "Turnkey EV charging station setup, Standard EVION Station (30-120 kW DC dual-gun CCS2 Fast Charging, 500 sq.ft. bay) & 180–360 kW Ultra Fast Charging hardware, 24x7 monitoring, fleet charging, and four EVION station formats.",
    path: "/service",
    keywords: [
      "turnkey EV charging station India",
      "30-120 kW DC Dual Gun CCS2 Fast Charging",
      "Ultra Fast Charging 180-360 kW",
      "EVION Hub Express Host Fleet Depot",
      "EV charging network operations Kerala",
      "CCS2 UPI GPay EV charger",
    ],
    image: content.service.heroBackdropImageUrl,
  });
}

export default async function ServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Turnkey EV Charging Station Setup & Operations",
    provider: {
      "@type": "Organization",
      name: "EVION Charging Private Limited",
      url: siteUrl,
    },
    areaServed: "India",
    description: content.service.heroDescription,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "EVION Services & Station Formats",
      itemListElement: content.service.servicesList.map((svc) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: svc.title,
          description: svc.text,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {children}
    </>
  );
}
