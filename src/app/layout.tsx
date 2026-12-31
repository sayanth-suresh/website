import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import NewYearFireworks from "@/components/NewYearFireworks";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { CookieConsentProvider } from "@/components/CookieConsent";
import { getSiteContent } from "@/lib/contentStore";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00b4d8",
};

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const baseUrl = getSiteUrl();
  const heroImg = `${baseUrl}${content.home.heroImageUrl || "/images/hero-station-charger-family-v5.jpg"}`;

  return {
    metadataBase: new URL(baseUrl),
    applicationName: "EVION Charging",
    category: "Electric Vehicle Charging Infrastructure",
    icons: {
      icon: [{ url: "/images/evion-tab-icon.png?v=3", type: "image/png" }],
      shortcut: "/images/evion-tab-icon.png?v=3",
      apple: "/images/evion-tab-icon.png?v=3",
    },
    title: {
      default: content.brand.siteTitle,
      template: "%s | EVION Charging",
    },
    description: content.brand.siteDescription,
    keywords: [
      "evioncharging",
      "evioncharging.com",
      "EVION Charging",
      "EVION Charging Private Limited",
      "EV charging Kerala",
      "EV charging stations in Kerala",
      "EV charging India",
      "EV charging stations in India",
      "EV charging franchise Kerala",
      "EV charging franchise India",
      "electric vehicle charging station business India",
      "DC fast charging station Kerala",
      "30-120 kW DC dual gun CCS2 charger",
      "180-360 kW ultra fast EV charger",
      "FICO FICO-JV COCO EV charging model",
      "highway EV charging station NH-66 NH-544 Kerala",
      "SBI EV Mitra franchise loan India",
      "Kasaragod Kannur Kozhikode Malappuram Thrissur Kochi Thiruvananthapuram EV charging",
    ],
    authors: [{ name: "EVION Charging Private Limited", url: baseUrl }],
    creator: "EVION Charging Private Limited",
    publisher: "EVION Charging Private Limited",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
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
      url: baseUrl,
      title: content.brand.siteTitle,
      description: content.brand.siteDescription,
      images: [
        {
          url: heroImg,
          width: 1200,
          height: 630,
          alt: "EVION Charging — Fast EV Charging Network & Franchise in Kerala and India",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.brand.siteTitle,
      description: content.brand.siteDescription,
      images: [heroImg],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialContent = await getSiteContent();

  return (
    <html lang="en-IN" className="antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Montserrat:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;0,900;1,700;1,800;1,900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        className="min-h-screen bg-white text-neutral-700 flex flex-col font-sans selection:bg-[#00b4d8] selection:text-white relative"
        suppressHydrationWarning
      >
        <Script
          id="strip-fdprocessedid"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const strip = () => {
                    document.querySelectorAll('[fdprocessedid]').forEach(el => el.removeAttribute('fdprocessedid'));
                  };
                  strip();
                  if (typeof MutationObserver !== 'undefined') {
                    const observer = new MutationObserver(strip);
                    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['fdprocessedid'], subtree: true });
                    setTimeout(() => observer.disconnect(), 2500);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {/* Global Tactile Paper Texture Layers across Entire Website */}
        <div
          className="fixed inset-0 pointer-events-none z-[99999] opacity-[0.24] bg-repeat"
          style={{
            backgroundImage: "url('/images/paper-texture.png')",
            backgroundSize: "360px auto",
            mixBlendMode: "multiply",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        />
        <div
          className="fixed inset-0 pointer-events-none z-[99999] opacity-[0.14] bg-repeat"
          style={{
            backgroundImage: "url('/images/paper-texture.png')",
            backgroundSize: "360px auto",
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        />
        <SiteContentProvider initialContent={initialContent}>
          <CookieConsentProvider>
            <NewYearFireworks />
            <SmoothScroll>{children}</SmoothScroll>
          </CookieConsentProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
