import type { Metadata } from "next";
import {
  FileText,
  Zap,
  CreditCard,
  ShieldAlert,
  Headphones,
  Mail,
  Phone,
} from "lucide-react";
import FloatingHeader from "@/components/FloatingHeader";
import TornPaperEdge from "@/components/TornPaperEdge";
import TornPaperCard from "@/components/TornPaperCard";
import SiteFooter from "@/components/SiteFooter";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing access to and use of EVION Charging (evioncharging) EV charging stations in Kerala and India, mobile app services, and website.",
  path: "/terms-and-conditions",
  keywords: ["EVION Terms and Conditions", "EVION Charging Private Limited", "evioncharging terms"],
});

export default function TermsAndConditionsPage() {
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
            Effective Date: October 2026 • EVION Network Agreement
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.96] text-white">
            Terms and Conditions
          </h1>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl text-justify">
            Welcome to EVION. These Terms and Conditions govern your access to and use of EVION
            charging stations, mobile digital services, and website operated by EVION Mobility
            Network Ltd (&ldquo;EVION&rdquo;). By connecting to any EVION charger or using our
            digital services, you agree to comply with these terms.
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
          {/* 1. Scope of Services */}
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
                  <FileText className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  1. Scope of Services
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                EVION provides electric vehicle charging equipment, station discovery services, and
                energy delivery. EVION is exclusively an EV charging network infrastructure provider.
                EVION does not manufacture vehicles, sell cars, or warrant the mechanical or
                electrical systems of vehicles connected to its charging bays.
              </p>
            </div>
          </TornPaperCard>

          {/* 2. Station Use and Bay Etiquette */}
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
                  <Zap className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  2. Station Use and Bay Etiquette
                </h2>
              </div>
              <ul className="list-disc pl-6 space-y-3 text-sm sm:text-base text-neutral-600 leading-relaxed text-justify marker:text-[#00b4d8]">
                <li>
                  Charging bays are reserved exclusively for electric vehicles actively receiving power.
                </li>
                <li>
                  Once charging completes or reaches your vehicle&apos;s specified target percentage,
                  users are required to move their vehicle within a 15-minute grace period to ensure
                  fair access for other motorists.
                </li>
                <li>
                  Users must use manufacturer-certified cables and connectors compatible with CCS2,
                  NACS, or Type 2 standards. Never force a connector into a damaged vehicle charging
                  port.
                </li>
              </ul>
            </section>
          </TornPaperCard>

          {/* 3. Pricing and Billing */}
          <TornPaperCard
            variant={4}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
            disableHoverScale
          >
            <section className="p-6 sm:p-9 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  3. Pricing and Billing
                </h2>
              </div>
              <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-neutral-600 leading-relaxed text-justify marker:text-[#00b4d8]">
                <li>
                  Applicable per-kWh charging rates and connection fees are clearly displayed on the
                  station screen prior to session initiation.
                </li>
                <li>
                  A temporary pre-authorization hold may be placed on your credit or debit card when
                  starting a session and is released automatically upon settlement of final energy
                  delivered.
                </li>
                <li>
                  Tariffs are subject to periodic adjustments based on wholesale energy costs and grid
                  demand.
                </li>
              </ul>
            </section>
          </TornPaperCard>

          {/* 4. Limitation of Liability */}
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
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  4. Limitation of Liability
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                EVION maintains its charging network in accordance with industry safety standards (ISO
                15118, IEC 61851). However, EVION is not liable for indirect damages, vehicle battery
                degradation inherent to manufacturer fast-charging profiles, or interruptions caused
                by external electricity grid outages.
              </p>
            </section>
          </TornPaperCard>

          {/* 5. Support and Dispute Resolution */}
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
                  <Headphones className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  5. Support and Dispute Resolution
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                For billing queries, hardware assistance, or service reports, contact our 24/7
                Operations Desk at{" "}
                <a
                  href="mailto:Info@evioncharging.com"
                  className="inline-flex items-center gap-1 font-bold text-[#0077b6] hover:text-[#00b4d8] underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Info@evioncharging.com</span>
                </a>{" "}
                or telephone{" "}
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
