import type { Metadata } from "next";
import { SiteContent } from "@/lib/siteContentSchema";

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://evioncharging.com").replace(/\/$/, "");
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/hero-station-charger-family-v5.jpg",
}: PageSeoOptions): Metadata {
  const canonicalUrl = path === "/" ? "/" : path;
  const fullImageUrl = image.startsWith("http") ? image : `${getSiteUrl()}${image}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "EVION Charging Private Limited",
      title,
      description,
      url: `${getSiteUrl()}${canonicalUrl}`,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
  };
}

export function buildOrganizationJsonLd(content: SiteContent) {
  const siteUrl = getSiteUrl();
  const socialSameAs = content.contact.socials
    .map((s) => s.href)
    .filter((href) => href.startsWith("http"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "EVION Charging Private Limited",
        legalName: "EVION Charging Private Limited",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${content.brand.logoDarkUrl}`,
        },
        founder: {
          "@type": "Person",
          name: content.about.founder.name,
          jobTitle: content.about.founder.role,
        },
        email: content.contact.emailDisplay,
        telephone: content.contact.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: "5/324, T C Road, Near Reliance Petrol Bunk, Koothuparamba",
          addressLocality: "Koothuparamba",
          addressRegion: "Kerala",
          postalCode: "670643",
          addressCountry: "IN",
        },
        sameAs: socialSameAs,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: content.contact.phoneDisplay,
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["English", "Malayalam", "Hindi"],
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "00:00",
              closes: "23:59",
            },
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "EVION Charging Private Limited",
        description: content.brand.siteDescription,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };
}
