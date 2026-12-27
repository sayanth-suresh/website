"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Mail, MapPin, Phone } from "lucide-react";
import SocialIcon, { withFacebookSocial } from "@/components/SocialIcon";
import { useSiteContent } from "@/components/SiteContentProvider";
import { CookiePreferencesTrigger } from "@/components/CookieConsent";

const LandEnquiryModal = dynamic(() => import("@/components/LandEnquiryModal"), {
  ssr: false,
});
const CareersModal = dynamic(() => import("@/components/CareersModal"), {
  ssr: false,
});

interface SiteFooterProps {
  id?: string;
}

export default function SiteFooter({ id }: SiteFooterProps) {
  const { content } = useSiteContent();
  const { contact, footer } = content;
  const [landModalOpen, setLandModalOpen] = useState(false);
  const [careersModalOpen, setCareersModalOpen] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root || typeof window === "undefined") return;
    const targets = root.querySelectorAll(".fade-up");
    if (targets.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 40 && rect.bottom > 0) {
        el.classList.add("in-view");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <footer
        ref={footerRef}
        id={id}
        className="bg-white text-neutral-700 pt-10 sm:pt-14 pb-24 lg:pb-12 relative z-20"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-200">
            {/* Col 1: Brand & Headquarters */}
            <div className="lg:col-span-4 space-y-4 fade-up fade-delay-1">
              <p className="text-xs sm:text-sm font-bold text-neutral-600 leading-relaxed max-w-sm text-left">
                {footer.companySummary.replace(/\.$/, "")}
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-neutral-600 font-sans pt-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#00b4d8] shrink-0 mt-1" />
                  <span>{contact.officeAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#00b4d8] shrink-0" />
                  <a href={contact.phoneHref} className="hover:text-[#00b4d8] transition-colors">
                    {contact.phoneDisplay} (Franchise Helpline)
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#00b4d8] shrink-0" />
                  <a href={contact.emailHref} className="hover:text-[#00b4d8] transition-colors">
                    {contact.emailDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Network & Solutions */}
            <div className="lg:col-span-3 space-y-2 fade-up fade-delay-2">
              <h3 className="font-display font-black text-lg uppercase tracking-tight text-neutral-700 border-b border-neutral-200 pb-1.5">
                {footer.networkTitle}
              </h3>
              <ul className="space-y-1 leading-snug text-xs sm:text-sm text-neutral-600">
                <li>
                  <Link href="/service" className="hover:text-[#00b4d8] transition-colors">
                    Services &amp; Station Formats
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#00b4d8] transition-colors">
                    About Us &amp; Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/#why-evion" className="hover:text-[#00b4d8] transition-colors">
                    Why EVION Charging
                  </Link>
                </li>
                <li>
                  <Link href="/#what-we-do" className="hover:text-[#00b4d8] transition-colors">
                    What We Do &amp; Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Franchise & Partnerships */}
            <div className="lg:col-span-3 space-y-2 fade-up fade-delay-3">
              <h3 className="font-display font-black text-lg uppercase tracking-tight text-neutral-700 border-b border-neutral-200 pb-1.5">
                {footer.franchiseTitle}
              </h3>
              <ul className="space-y-1 leading-snug text-xs sm:text-sm text-neutral-600">
                <li>
                  <Link href="/franchise#models" className="hover:text-[#00b4d8] transition-colors">
                    FICO
                  </Link>
                </li>
                <li>
                  <Link href="/franchise#models" className="hover:text-[#00b4d8] transition-colors">
                    FICO-JV
                  </Link>
                </li>
                <li>
                  <Link href="/franchise#models" className="hover:text-[#00b4d8] transition-colors">
                    COCO
                  </Link>
                </li>
                <li>
                  <Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">
                    SBI EV Mitra Loan Support
                  </Link>
                </li>
                <li>
                  <Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">
                    Turnkey Site Feasibility Survey
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLandModalOpen(true)}
                    className="hover:text-[#00b4d8] transition-colors cursor-pointer text-left"
                  >
                    {footer.landCtaLabel}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Follow Us with Square Boxed Social Icons */}
            <div className="lg:col-span-2 space-y-2 fade-up fade-delay-4">
              <h3 className="font-display font-black text-lg uppercase tracking-tight text-neutral-700 border-b border-neutral-200 pb-1.5">
                {footer.followTitle}
              </h3>
              <div className="flex flex-wrap items-center gap-2 lg:gap-2.5 lg:max-w-[136px] lg:justify-start">
                {withFacebookSocial(contact.socials).map((social) => {
                  const isExternal = social.href.startsWith("http");
                  return isExternal ? (
                    <a
                      key={social.code}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-full bg-white border border-[#00b4d8]/55 text-[#00b4d8] flex items-center justify-center shadow-xs hover:bg-[#00b4d8] hover:text-white hover:border-[#00b4d8] hover:-translate-y-0.5 transition-all"
                    >
                      <SocialIcon code={social.code} className="w-[17px] h-[17px]" />
                    </a>
                  ) : (
                    <Link
                      key={social.code}
                      href="/contact"
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-full bg-white border border-[#00b4d8]/55 text-[#00b4d8] flex items-center justify-center shadow-xs hover:bg-[#00b4d8] hover:text-white hover:border-[#00b4d8] hover:-translate-y-0.5 transition-all"
                    >
                      <SocialIcon code={social.code} className="w-[17px] h-[17px]" />
                    </Link>
                  );
                })}
              </div>
              <div className="space-y-1 leading-snug pt-1">
                <p className="text-xs sm:text-sm text-neutral-500 font-sans">
                  {footer.followSubtext}
                </p>
                <button
                  type="button"
                  onClick={() => setCareersModalOpen(true)}
                  className="inline-block text-xs sm:text-sm text-neutral-500 font-sans hover:text-[#00b4d8] transition-colors cursor-pointer text-left"
                >
                  Careers
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-neutral-500 font-sans fade-up fade-delay-2">
            <p>{footer.copyrightText}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {footer.legalLinks.map((lnk, idx) => (
                <React.Fragment key={lnk.label + idx}>
                  {idx > 0 && <span>•</span>}
                  {lnk.href?.startsWith("/") ? (
                    <Link href={lnk.href} className="hover:text-neutral-800 transition-colors">
                      {lnk.label}
                    </Link>
                  ) : (
                    <a href={lnk.href || "#"} className="hover:text-neutral-800 transition-colors">
                      {lnk.label}
                    </a>
                  )}
                </React.Fragment>
              ))}
              <span>•</span>
              <CookiePreferencesTrigger className="hover:text-neutral-800 transition-colors" />
            </div>
          </div>
        </div>
      </footer>

      {landModalOpen && (
        <LandEnquiryModal
          isOpen={landModalOpen}
          onClose={() => setLandModalOpen(false)}
        />
      )}

      {careersModalOpen && (
        <CareersModal
          isOpen={careersModalOpen}
          onClose={() => setCareersModalOpen(false)}
        />
      )}
    </>
  );
}
