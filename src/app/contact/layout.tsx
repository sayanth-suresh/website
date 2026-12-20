import type { Metadata } from "next";
import React from "react";
import { getSiteContent } from "@/lib/contentStore";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildPageMetadata({
    title: "Contact Us — 24x7 Customer Support & Head Office",
    description:
      "Contact EVION Charging Private Limited 24x7 support at +91 6238-887611 or Info@evioncharging.com. Head office at 5/324, T C Road, Koothuparamba, Kannur, Kerala 670643.",
    path: "/contact",
    keywords: [
      "EVION contact number",
      "EVION 24x7 EV support",
      "EVION Koothuparamba Kannur office",
      "EV charging franchise helpline Kerala",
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
      telephone: content.contact.phoneDisplay,
      email: content.contact.emailDisplay,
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
