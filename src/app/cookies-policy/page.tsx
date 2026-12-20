import type { Metadata } from "next";
import { Cookie, ShieldCheck, SlidersHorizontal, MapPin, HelpCircle, Mail, Phone } from "lucide-react";
import FloatingHeader from "@/components/FloatingHeader";
import TornPaperEdge from "@/components/TornPaperEdge";
import TornPaperCard from "@/components/TornPaperCard";
import { CookiePreferencesTrigger } from "@/components/CookieConsent";
import SiteFooter from "@/components/SiteFooter";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookies Policy",
  description:
    "How EVION Charging Private Limited (evioncharging) uses essential cookies, map preferences, and browser storage across our EV charging website in Kerala and India.",
  path: "/cookies-policy",
  keywords: ["EVION Cookies Policy", "EVION Charging Private Limited", "evioncharging cookies"],
});

export default function CookiesPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      <FloatingHeader
        items={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/service" },
          { label: "Franchise", href: "/franchise" },
          { label: "About Us", href: "/about" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      {/* Hero Band */}
      <section className="relative bg-[#06283d] text-white pt-28 sm:pt-32 pb-10 sm:pb-14 overflow-hidden">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8 relative z-10 space-y-4">
          <div
            className="inline-block bg-[#0086a8] text-white font-sans font-black text-[11px] sm:text-xs uppercase tracking-[0.2em] px-6 py-2 shadow-lg"
            style={{
              clipPath: "polygon(0 0, 96% 0, 100% 50%, 96% 100%, 0 100%, 2% 50%)",
            }}
          >
            Last Updated: October 2026 • EVION Mobility Network
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.96] text-white">
            Cookies Policy
          </h1>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl text-justify">
            This Cookies Policy explains how EVION Mobility Network Ltd (&ldquo;EVION&rdquo;) uses
            cookies and similar browser technologies when you visit our website, explore charging
            hubs, or submit partner enquiries.
          </p>
        </div>
      </section>

      {/* Torn Paper Edge Transition */}
      <div className="w-full bg-[#06283d] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#f1f6fa" heightClass="h-8 sm:h-12" />
      </div>

      {/* Main Content */}
      <main className="bg-[#f1f6fa] py-12 sm:py-16">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8 space-y-8">
          {/* 1. What Are Cookies */}
          <TornPaperCard
            variant={1}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
          >
            <div className="p-6 sm:p-9 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <Cookie className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  1. What Are Cookies?
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                Cookies are small text files stored on your browser or device when you load a
                website. They help keep pages secure, remember interactive selections during a visit,
                and support embedded tools such as live station maps.
              </p>
            </div>
          </TornPaperCard>

          {/* 2. Categories of Cookies We Use */}
          <TornPaperCard
            variant={3}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
            disableHoverScale
          >
            <section className="p-6 sm:p-9 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  2. Types of Cookies We Use
                </h2>
              </div>
              <ul className="list-disc pl-6 space-y-3 text-sm sm:text-base text-neutral-600 leading-relaxed text-justify marker:text-[#00b4d8]">
                <li>
                  <strong className="text-[#06283d]">Strictly Necessary &amp; Security Cookies:</strong>{" "}
                  Used to protect site integrity, prevent cross-site request forgery, enforce rate
                  limits, and maintain authenticated security sessions where applicable. These cookies
                  are required for core platform security and cannot be disabled.
                </li>
                <li>
                  <strong className="text-[#06283d]">Functional &amp; Preference Storage:</strong>{" "}
                  Used locally in your browser to keep track of selected charging hub districts, ROI
                  calculator inputs, and UI preferences while navigating between sections.
                </li>
                <li>
                  <strong className="text-[#06283d]">No Advertising Trackers:</strong> EVION does not
                  deploy third-party behavioural advertising cookies or sell browsing profiles to ad
                  networks.
                </li>
              </ul>
            </section>
          </TornPaperCard>

          {/* 3. Third-Party Map Embeds */}
          <TornPaperCard
            variant={4}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
            disableHoverScale
          >
            <section className="p-6 sm:p-9 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  3. Third-Party Map &amp; Service Providers
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                Our station locator and Contact page embed interactive Google Maps to display Kerala
                charging hub coordinates and directions. When rendered, Google Maps may store service
                and security cookies governed by Google&apos;s own privacy and cookie policies.
              </p>
            </section>
          </TornPaperCard>

          {/* 4. Managing Your Cookie Preferences */}
          <TornPaperCard
            variant={1}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
            disableHoverScale
          >
            <section className="p-6 sm:p-9 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  4. Managing Cookies in Your Browser
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                You can view, block, or delete cookies at any time through your web browser settings
                (such as Chrome, Safari, Edge, or Firefox). Note that disabling essential or
                third-party map cookies may affect embedded map loading or interactive form behaviour.
              </p>
              <div className="pt-1">
                <CookiePreferencesTrigger className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00b4d8] hover:bg-[#06283d] text-white font-display font-black text-xs uppercase tracking-wider transition-colors" />
              </div>
            </section>
          </TornPaperCard>

          {/* 5. Contact Us */}
          <TornPaperCard
            variant={2}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
          >
            <div className="p-6 sm:p-9 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  5. Questions About This Policy
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                For any questions regarding cookies or data handling, please contact our team at{" "}
                <a
                  href="mailto:Info@evioncharging.com"
                  className="inline-flex items-center gap-1 font-bold text-[#0077b6] hover:text-[#00b4d8] underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Info@evioncharging.com</span>
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+916238887611"
                  className="inline-flex items-center gap-1 font-bold text-[#0077b6] hover:text-[#00b4d8] underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 6238-887611</span>
                </a>
                .
              </p>
            </div>
          </TornPaperCard>
        </div>
      </main>

      {/* Torn Paper Edge Transition into Footer */}
      <div className="w-full bg-[#f1f6fa] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#ffffff" heightClass="h-8 sm:h-12" />
      </div>

      <SiteFooter />
    </div>
  );
}
