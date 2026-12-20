import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildBreadcrumbJsonLd, buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "Contact EVION Charging — 24x7 EV Support in Kerala & India",
    description:
      "Contact EVION Charging Private Limited (evioncharging) 24x7 EV support & franchise desk at +91 6238-887611 or Info@evioncharging.com. Head office: Koothuparamba, Kannur, Kerala 670643.",
    path: "/contact",
    keywords: [
      "evioncharging contact",
      "EVION contact number",
      "EVION 24x7 EV support Kerala",
      "EVION Koothuparamba Kannur office",
      "EV charging franchise helpline Kerala India",
      "EV charging support India",
    ],
  });
}

export default async function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl();

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteUrl}/contact`,
    name: "Contact EVION Charging Private Limited",
    mainEntity: {
      "@type": "LocalBusiness",
      name: content.contact.officeCompany,
      alternateName: "evioncharging",
      telephone: content.contact.phoneDisplay,
      email: content.contact.emailDisplay,
      areaServed: ["Kerala", "India"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5/324, T C Road, Near Reliance Petrol Bunk",
        addressLocality: "Koothuparamba",
        addressRegion: "Kerala",
        postalCode: "670643",
        addressCountry: "IN",
      },
      openingHours: "Mo-Su 00:00-23:59",
    },
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
