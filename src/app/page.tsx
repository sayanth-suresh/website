import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { getSiteContent } from "@/lib/contentStore";
import { buildOrganizationJsonLd, buildPageMetadata, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    ...buildPageMetadata({
      title: content.brand.siteTitle,
      description: content.brand.siteDescription,
      path: "/",
      keywords: [
        "evioncharging",
        "evioncharging.com",
        "EVION Charging",
        "EVION Charging Private Limited",
        "EV charging Kerala",
        "EV charging station in Kerala",
        "EV charging India",
        "EV charging network India",
        "EV charging franchise Kerala",
        "EV charging franchise India",
        "DC fast charging Kerala NH-66 NH-544",
        "30-120 kW CCS2 EV charger Kerala",
        "EV charger Kannur Kochi Kozhikode Malappuram Kasaragod Thiruvananthapuram",
        "plug in tap and charge UPI EV station",
      ],
      image: content.home.heroImageUrl,
    }),
    title: {
      absolute: content.brand.siteTitle,
    },
  };
}

export default async function Home() {
  const content = await getSiteContent();
  const siteUrl = getSiteUrl();
  const orgGraph = buildOrganizationJsonLd(content);

  const stationsListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "EVION EV Charging Station Network in Kerala & India",
    itemListElement: content.home.findEvion.stations.map((st, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "LocalBusiness",
        additionalType: "https://schema.org/ElectricVehicleChargingStation",
        name: st.name,
        url: `${siteUrl}/#network`,
        openingHours: "Mo-Su 00:00-23:59",
        currenciesAccepted: "INR",
        paymentAccepted: "UPI, EVION App, Credit Card, Debit Card, RFID",
        areaServed: ["Kerala", "India"],
        address: {
          "@type": "PostalAddress",
          streetAddress: st.address,
          addressLocality: st.city,
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: st.lat,
          longitude: st.lng,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgGraph) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stationsListJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
