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
  const siteUrl = getSiteUrl();
  const canonicalUrl = path === "/" ? "/" : path;
  const fullCanonicalUrl = path === "/" ? siteUrl : `${siteUrl}${canonicalUrl}`;
  const fullImageUrl = image.startsWith("http") ? image : `${siteUrl}${image}`;
  const baseKeywords = [
    "evioncharging",
    "EVION Charging",
    "EV charging Kerala",
    "EV charging India",
  ];
  const mergedKeywords = Array.from(new Set([...keywords, ...baseKeywords]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": fullCanonicalUrl,
        "x-default": fullCanonicalUrl,
      },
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
      url: fullCanonicalUrl,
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

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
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
        alternateName: [
          "EVION",
          "evioncharging",
          "EVION Charging",
          "EVION Charging India",
          "EVION Charging Kerala",
        ],
        description: content.brand.siteDescription,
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
        areaServed: [
          {
            "@type": "State",
            name: "Kerala",
            containedInPlace: {
              "@type": "Country",
              name: "India",
            },
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
        knowsAbout: [
          "EV charging stations in Kerala",
          "EV charging network in India",
          "DC fast charging stations",
          "CCS2 dual-gun EV chargers",
          "Turnkey EV charging station franchise",
          "NH-66 and NH-544 highway EV charging",
        ],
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
            areaServed: ["IN-KL", "IN"],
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
        alternateName: ["evioncharging", "EVION Charging India", "EVION Charging Kerala"],
        description: content.brand.siteDescription,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };
}
