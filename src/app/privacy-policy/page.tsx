import type { Metadata } from "next";
import { ShieldCheck, Lock, Database, Globe, Mail, Settings } from "lucide-react";
import FloatingHeader from "@/components/FloatingHeader";
import TornPaperEdge from "@/components/TornPaperEdge";
import TornPaperCard from "@/components/TornPaperCard";
import SiteFooter from "@/components/SiteFooter";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How EVION Charging Private Limited (evioncharging) collects, handles, processes, and protects information across EV charging stations in Kerala and India, website, and mobile platform.",
  path: "/privacy-policy",
  keywords: ["EVION Privacy Policy", "EVION Charging Private Limited", "evioncharging privacy"],
});

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl text-justify">
            At EVION (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), we take your privacy and personal
            data seriously. This Privacy Policy outlines how EVION Mobility Network Ltd collects,
            handles, processes, and protects information when you access our electric vehicle
            charging stations, website, and mobile platform.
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
          {/* 1. Information We Collect */}
          <TornPaperCard
            variant={1}
            borderPadding="p-2"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-white"
            shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.10)]"
          >
            <div className="p-6 sm:p-9 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  1. Information We Collect
                </h2>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                To deliver rapid and dependable charging services, we collect limited personal and
                technical information, including:
              </p>

              <ul className="list-disc pl-6 space-y-3 text-sm sm:text-base text-neutral-600 leading-relaxed text-justify marker:text-[#00b4d8]">
                <li>
                  <strong className="text-[#06283d]">Session Telemetry:</strong> Charging energy
                  consumed (kWh), peak power draw (kW), vehicle battery state of charge (SoC),
                  charging duration, connector type, and charging station hardware ID.
                </li>
                <li>
                  <strong className="text-[#06283d]">Payment &amp; Billing Data:</strong> Transaction
                  tokens, masked card digits (last 4), billing postcode, and digital receipt
                  delivery email or phone number. We do not store raw primary account credit card
                  numbers on our servers; payments are processed securely through PCI-DSS Level 1
                  certified gateways.
                </li>
                <li>
                  <strong className="text-[#06283d]">Geographic Location Data:</strong> Precise or
                  approximate location data shared via your browser or mobile device strictly to
                  locate nearby EVION charging stations and provide directions when authorized.
                </li>
                <li>
                  <strong className="text-[#06283d]">Enquiry &amp; Communication Data:</strong> Full
                  name, email address, phone number, and message contents submitted through our
                  contact and enterprise survey forms.
                </li>
              </ul>
            </div>
          </TornPaperCard>

          {/* 2. How We Use Your Data */}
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
                  <Settings className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  2. How We Use Your Data
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                Your information is processed exclusively for legitimate operational purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-neutral-600 leading-relaxed text-justify marker:text-[#00b4d8]">
                <li>Facilitating charging station access, connection verification, and session completion.</li>
                <li>Accurate per-kilowatt-hour invoicing and issuing digital receipts.</li>
                <li>Real-time network capacity management, dynamic load balancing, and fault diagnosis.</li>
                <li>Responding to customer support tickets and business site survey enquiries.</li>
              </ul>
            </section>
          </TornPaperCard>

          {/* 3. Data Sharing & Third Parties */}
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
                  <Globe className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  3. Data Sharing &amp; Third Parties
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                EVION does not sell, rent, or trade your personal data. We share necessary data only
                with certified service providers, such as payment processors (PCI-DSS compliant),
                cloud telemetry infrastructure providers, and mapping providers under strict data
                processing agreements in compliance with GDPR.
              </p>
            </section>
          </TornPaperCard>

          {/* 4. Data Security & Retention */}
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
                  <Lock className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  4. Data Security &amp; Retention
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                We implement state-of-the-art encryption (TLS 1.3 in transit, AES-256 at rest) across
                all charging station communications, using OCPP 2.0.1 secure profiles. Telemetry data
                is pseudonymized after 90 days.
              </p>
            </section>
          </TornPaperCard>

          {/* 5. Your Legal Rights */}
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
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d]">
                  5. Your Legal Rights
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                Under applicable privacy laws (including GDPR and UK Data Protection Act), you have
                the right to access, rectify, export, or request erasure of your personal data. To
                exercise these rights, email{" "}
                <a
                  href="mailto:Info@evioncharging.com"
                  className="inline-flex items-center gap-1 font-bold text-[#0077b6] hover:text-[#00b4d8] underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Info@evioncharging.com</span>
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
