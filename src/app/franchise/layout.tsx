import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildBreadcrumbJsonLd, buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "EV Charging Station Franchise in Kerala & India | FICO & FICO-JV",
    description:
      "Start an EV charging station franchise in Kerala and across India with EVION (evioncharging). Choose FICO, FICO-JV (70:30), or COCO land lease, calculate 7-year ROI, and get SBI EV Mitra loan support from 7.50% p.a.",
    path: "/franchise",
    keywords: [
      "evioncharging franchise",
      "EV charging franchise Kerala",
      "EV charging franchise India",
      "EV charging franchise cost India",
      "EVION FICO FICO-JV COCO franchise",
      "SBI EV Mitra Scheme loan",
      "EV charging station ROI payback calculator",
      "start EV charging station in Kerala",
      "EV charging dealership India",
    ],
    image: content.home.heroImageUrl,
  });
}

export default async function FranchiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl();

  const franchiseFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ...(content.franchise.faqs ?? []).map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
      {
        "@type": "Question",
        name: "What franchise partnership models does EVION offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "EVION offers FICO (100% franchisee investment with 80% station profit share), FICO-JV (70:30 co-investment with 56% partner share), and COCO (EVION's own stations on leased commercial land).",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to launch an EVION charging hub?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Typical deployment takes 12 to 16 weeks after site approval across ${siteUrl}/franchise.`,
        },
      },
    ],
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Franchise", path: "/franchise" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(franchiseFaqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
