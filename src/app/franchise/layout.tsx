import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "EV Charging Franchise, ROI Calculator & SBI EV Mitra Loan",
    description:
      "Partner with EVION under FICO or FICO-JV (70:30) models, or lease highway land for COCO stations. Calculate live 7-year ROI, payback period, and explore SBI EV Mitra financing from 7.50% p.a.",
    path: "/franchise",
    keywords: [
      "EV charging franchise cost India",
      "EVION FICO FICO-JV COCO franchise",
      "SBI EV Mitra Scheme loan",
      "EV charging station ROI payback calculator",
      "start EV charging station Kerala",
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
        name: "Can I get bank financing under SBI's EV Mitra Scheme for an EVION franchise?",
        acceptedAnswer: {
          "@type": "Answer",
          text: content.franchise.sbiMitra.description,
        },
      },
      {
        "@type": "Question",
        name: "Does EVION offer an assured minimum return?",
        acceptedAnswer: {
          "@type": "Answer",
          text: content.franchise.assuredGuaranteeText,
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(franchiseFaqJsonLd) }}
      />
      {children}
    </>
  );
}
