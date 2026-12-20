import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildBreadcrumbJsonLd, buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "EV Charging Services in Kerala & India — 30-120 kW & Ultra Fast",
    description:
      "Turnkey EV charging station setup in Kerala and India: 30-120 kW DC Dual-Gun CCS2 Fast Charging, 180-360 kW Ultra Fast Charging hardware, 24x7 monitoring, fleet charging, and four EVION station formats.",
    path: "/service",
    keywords: [
      "evioncharging services",
      "turnkey EV charging station India",
      "EV charging setup Kerala",
      "30-120 kW DC Dual Gun CCS2 Fast Charging",
      "Ultra Fast Charging 180-360 kW India",
      "EVION Hub Express Host Fleet Depot",
      "EV charging network operations Kerala",
      "CCS2 UPI GPay EV charger India",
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
    name: "Turnkey EV Charging Station Setup & Operations in Kerala & India",
    serviceType: "Electric Vehicle DC Fast Charging Infrastructure",
    provider: {
      "@type": "Organization",
      name: "EVION Charging Private Limited",
      alternateName: "evioncharging",
      url: siteUrl,
    },
    areaServed: [
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
    ],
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

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "What We Do", path: "/service" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
