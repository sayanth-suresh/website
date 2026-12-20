import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "About Us — Story, Mission & Leadership",
    description:
      "Learn about EVION Charging Private Limited, founder Sayanth Suresh, and our mission to build a trusted EV charging network in partnership with local investors and site owners.",
    path: "/about",
    keywords: [
      "EVION Charging Private Limited",
      "Sayanth Suresh EVION founder",
      "EV charging company Kerala",
      "EV infrastructure vision mission India",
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
      url: siteUrl,
      founder: {
        "@type": "Person",
        name: content.about.founder.name,
        jobTitle: content.about.founder.role,
        image: `${siteUrl}${content.about.founder.imageUrl}`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  );
}
