"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Zap,
  ShieldCheck,
  Building2,
  ChevronRight,
} from "lucide-react";
import TornPaperEdge, { TORN_TOP_LINE_PATH, getTornTopClipPath } from "@/components/TornPaperEdge";
import PaperCutBox from "@/components/PaperCutBox";
import TornPaperCard from "@/components/TornPaperCard";
import FloatingHeader from "@/components/FloatingHeader";
import { useSiteContent } from "@/components/SiteContentProvider";
import StoreBadges from "@/components/StoreBadges";
import SiteFooter from "@/components/SiteFooter";
import { useCookieConsent } from "@/components/CookieConsent";
import { observeScrollReveals } from "@/lib/scrollReveal";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContentSchema";

interface ChargeZoneHomeProps {
  onOpenFranchiseModal: () => void;
}

export default function ChargeZoneHome({ onOpenFranchiseModal }: ChargeZoneHomeProps) {
  const { content } = useSiteContent();
  const { allowMaps, savePreferences, consent } = useCookieConsent();
  const { home, brand, contact } = content;
  const defaultModesById = new Map(
    DEFAULT_SITE_CONTENT.home.waysToCharge.modes.map((m) => [m.id, m])
  );
  const enrichedChargeModes = home.waysToCharge.modes.map((m) => {
    const fallback = defaultModesById.get(m.id);
    return {
      ...m,
      comingSoon: m.comingSoon ?? fallback?.comingSoon ?? m.id !== "app",
    };
  });
  const defaultStationsById = new Map(
    DEFAULT_SITE_CONTENT.home.findEvion.stations.map((s) => [s.id, s])
  );
  const GRID_STATIONS = home.findEvion.stations.map((st) => {
    const fallback = defaultStationsById.get(st.id);
    return {
      ...st,
      status: st.status ?? fallback?.status ?? ("UPCOMING" as const),
      openingMonth: st.openingMonth || fallback?.openingMonth || "Q2 2027",
    };
  });
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const [mapWidthBucket, setMapWidthBucket] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const lastMapWidthRef = useRef(0);
  const [activeChargeMode, setActiveChargeMode] = useState<"app" | "auto" | "rfid" | "upi">("app");
  const chargeModeRefs = useRef<Record<"app" | "auto" | "rfid" | "upi", HTMLDivElement | null>>({
    app: null,
    auto: null,
    rfid: null,
    upi: null,
  });

  const activeStation = GRID_STATIONS[activeStationIdx] || GRID_STATIONS[0];
  const appMode = enrichedChargeModes.find((m) => m.id === "app") || enrichedChargeModes[0];
  const autoMode = enrichedChargeModes.find((m) => m.id === "auto") || enrichedChargeModes[1];
  const rfidMode = enrichedChargeModes.find((m) => m.id === "rfid") || enrichedChargeModes[2];
  const upiMode = enrichedChargeModes.find((m) => m.id === "upi") || enrichedChargeModes[3];

  const statesTopClip = getTornTopClipPath(52);

  // Scroll & Entrance Animation Observer
  useEffect(() => {
    return observeScrollReveals(0.08);
  }, []);

  // Mobile scroll-linked spotlight for 01 / 02 / 03 / 04 in Plug In. Tap. Or Go.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mobileObserver = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth >= 768) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const mode = entry.target.getAttribute("data-charge-mode") as
              | "app"
              | "auto"
              | "rfid"
              | "upi"
              | null;
            if (mode) setActiveChargeMode(mode);
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: "-20% 0px -25% 0px",
      }
    );

    (["app", "auto", "rfid", "upi"] as const).forEach((m) => {
      const node = chargeModeRefs.current[m];
      if (node) mobileObserver.observe(node);
    });

    return () => mobileObserver.disconnect();
  }, []);

  // Re-initialize Google Maps embed cleanly when viewport switches between desktop and mobile
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver((entries) => {
      const width = Math.round(entries[0]?.contentRect.width || 0);
      if (!width) return;
      if (lastMapWidthRef.current === 0) {
        lastMapWidthRef.current = width;
        return;
      }
      if (Math.abs(width - lastMapWidthRef.current) > 24) {
        lastMapWidthRef.current = width;
        clearTimeout(timer);
        timer = setTimeout(() => {
          setMapWidthBucket((n) => n + 1);
        }, 200);
      }
    });

    ro.observe(el);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  // Reusable Hero Media Collage with Authentic Paper Cut Border & Deckle Edge
  const heroMediaCollage = (
    <div className="relative flex flex-col items-center lg:items-end w-full pt-0 lg:pt-16">
      {/* Primary Cutout Media Card with Hand-Torn Deckle Matte Aligned to Right on Desktop */}
      <div className="relative w-full max-w-[330px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[420px] xl:max-w-[450px] group lg:mr-24 xl:mr-36">
        {/* Hand-Torn Paper Cut Photographic Print Card with Authentic Deckle Matte */}
        <TornPaperCard className="w-full aspect-[316/468]">
          <Image
            src={home.heroImageUrl}
            alt="EVION Highway Superhub Fast Charging with MG ZS EV in Kerala"
            fill
            sizes="(max-width: 768px) 100vw, 450px"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </TornPaperCard>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. TOP NAVBAR (Floating Frosted Glass Pill matching Reference)            */}
      {/* ========================================================================= */}
      <FloatingHeader
        items={[
          { label: "Home", href: "/", active: true },
          { label: "What We Do", href: "/service" },
          { label: "Franchise", href: "/franchise" },
          { label: "About Us", href: "/about" },
          { label: "Contact", href: "/contact" },
        ]}
        ctaLabel="PARTNER WITH US"
        onCtaClick={onOpenFranchiseModal}
      />

      {/* ========================================================================= */}
      {/* 2. HERO SECTION (Exact Reference: Red Block, Torn Edge, Sky Blue Wash)    */}
      {/* ========================================================================= */}
      <section className="relative z-20 w-full overflow-x-clip bg-[#00b4d8]" style={{ backgroundColor: brand.primaryAccent }}>
        {/* Subtle Diagonal Paper Crease across Hero Canvas */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-20"
          style={{
            background: "linear-gradient(125deg, transparent 40%, rgba(0,0,0,0.15) 42.5%, rgba(255,255,255,0.3) 43.5%, transparent 45%)",
          }}
        />

        {/* Authentic Kerala Cultural Heritage Line Art Motif Overlay */}
        <div className="absolute top-0 inset-x-0 h-[380px] sm:h-[460px] md:h-[520px] lg:h-[580px] xl:h-[640px] pointer-events-none z-0 overflow-hidden opacity-30 sm:opacity-35 select-none">
          <Image
            src="/images/kerala-cultural-overlay.png"
            alt="Kerala Cultural Heritage Line Art and Map Motif"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Upper Turquoise Canvas: Bold Headline + Mobile Overhanging Poster Stack + Desktop Media Collage */}
        <div className="max-w-[1480px] xl:max-w-[1520px] mx-auto px-4 sm:px-8 pt-24 sm:pt-28 lg:pt-28 pb-0 lg:pb-14 relative z-30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Bold Headline Typography + Mobile Poster CTA Block */}
            <div className="lg:col-span-6 text-white relative">
              <div className="relative block lg:inline-block ml-2 sm:ml-8 md:ml-12 lg:ml-14 xl:ml-16 mt-8 sm:mt-14 md:mt-16 lg:mt-20 xl:mt-24">
                <h1 className="font-montserrat font-extrabold tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[3.25rem] leading-[1.08] sm:leading-[1.05] select-none relative z-0 pb-3 sm:pb-4 lg:pb-4">
                  <span className="block text-white animate-hero-line animate-hero-line-1">
                    {home.heroLine1}
                  </span>
                  <span className="block text-white mt-1.5 sm:mt-2 lg:mt-2.5 animate-hero-line animate-hero-line-2">
                    {home.heroLine2}
                  </span>
                  <span className="block text-white drop-shadow-sm whitespace-nowrap mt-2 sm:mt-2.5 lg:mt-3.5 animate-hero-line animate-hero-line-3">
                    {home.heroLine3}
                  </span>
                </h1>

                {home.heroSubtitle && (
                  <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed max-w-lg pb-4 sm:pb-5 lg:pb-6 animate-hero-line animate-hero-line-3">
                    {home.heroSubtitle}
                  </p>
                )}

                {/* Mobile Only: Reference Poster Stacked PaperCut Strips + White APPLY Button + Links */}
                <div className="lg:hidden mt-3 space-y-5 relative z-10">
                  {/* Two Stacked Gray Paper-Cut Strips (Matching Desktop PaperCutBox #525252) */}
                  <div className="flex flex-col items-start gap-2.5">
                    <PaperCutBox
                      as="span"
                      fillColor="#525252"
                      className="px-5 py-2.5 text-white font-sans font-bold text-xl sm:text-2xl uppercase tracking-[0.14em] -rotate-[0.6deg] animate-reveal-ltr animate-reveal-ltr-delay-1"
                    >
                      {home.heroCutout1}
                    </PaperCutBox>
                    <PaperCutBox
                      as="span"
                      fillColor="#525252"
                      className="px-5 py-2.5 text-white font-sans font-bold text-xl sm:text-2xl uppercase tracking-[0.14em] rotate-[0.4deg] animate-reveal-ltr animate-reveal-ltr-delay-2"
                    >
                      {home.heroCutout2}
                    </PaperCutBox>
                  </div>

                  {/* White Paper-Cut APPLY Button + Stacked White Arrow Links */}
                  <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5 fade-up fade-delay-2">
                    <Link href="/franchise#apply" className="inline-flex shrink-0">
                      <PaperCutBox
                        as="span"
                        fillColor="#ffffff"
                        deckleColor="rgba(6, 40, 61, 0.18)"
                        className="px-7 py-3.5 text-[#00b4d8] hover:text-[#0086a8] font-sans font-extrabold text-xs sm:text-sm tracking-[0.14em] uppercase active:scale-95 transition-all cursor-pointer"
                      >
                        {home.heroApplyMobileLabel}
                      </PaperCutBox>
                    </Link>

                    <div className="flex flex-col gap-1.5 text-xs sm:text-sm font-sans font-bold uppercase tracking-wider text-white">
                      <a href="#network" className="inline-flex items-center gap-1.5 hover:text-[#7ee3ce] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>{home.heroLink1Label}</span>
                      </a>
                      <Link href="/franchise#calculator" className="inline-flex items-center gap-1.5 hover:text-[#7ee3ce] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>{home.heroLink2Label}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (Desktop): Hero Media Collage Overhanging the Paper Cut matching OSU Reference */}
            <div className="hidden lg:flex lg:col-span-6 relative flex-col items-center lg:items-end w-full pt-8 lg:pt-16 xl:pt-24 -mb-[420px] lg:-mb-[450px] xl:-mb-[480px] z-40 pr-0 lg:pr-0 xl:pr-2 reveal-tilt-right fade-delay-2">
              {heroMediaCollage}
            </div>
          </div>
        </div>

        {/* Mobile Only: Full-Bleed Borderless Station Photo Seamless With Hero & Torn Transition */}
        <div className="lg:hidden relative w-full mt-6 overflow-hidden bg-[#00b4d8]">
          <div className="relative w-full aspect-[3/4] sm:aspect-auto sm:h-[580px] md:h-[640px]">
            <Image
              src={
                home.heroImageUrl === DEFAULT_SITE_CONTENT.home.heroImageUrl
                  ? "/images/hero-station-charger-family-mobile.jpg"
                  : home.heroImageUrl
              }
              alt="EVION Highway Superhub Fast Charging with MG ZS EV in Kerala"
              fill
              quality={95}
              sizes="100vw"
              className="object-cover object-[50%_55%] sm:object-[50%_62%]"
              priority
            />
            {/* Light Seamless Top Sky Blend into #00b4d8 Hero Background */}
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#00b4d8] to-transparent pointer-events-none" />
            {/* Bottom Torn Paper Edge Directly into Why EVION (#f1f6fa) */}
            <div className="absolute inset-x-0 bottom-0 leading-none -mb-[1px] pointer-events-none z-10">
              <TornPaperEdge fillColor="#f1f6fa" flipX heightClass="h-11" />
            </div>
          </div>
        </div>

        {/* Desktop Only: Authentic Torn Paper Cutting Edge in the Middle */}
        <div className="hidden lg:block w-full bg-[#00b4d8] leading-none -mb-[1px] pointer-events-none relative z-10 -mt-2.5">
          <TornPaperEdge fillColor="#f1f6fa" heightClass="h-16" className="z-10" />
        </div>

        {/* Desktop Only Lower White Paper Area: HOW WILL YOU CHARGE + Action Buttons */}
        <div className="hidden lg:block w-full bg-[#f1f6fa] relative z-20 pt-1 pb-24 xl:pb-28 px-8">
          <div className="max-w-[1480px] xl:max-w-[1520px] mx-auto">
            <div className="grid grid-cols-12 gap-10 items-start">
              {/* Desktop Only Left Column: High-Contrast Black Block Tags & Action Buttons */}
              <div className="col-span-6 space-y-3.5 -mt-2 ml-14 xl:ml-16">
                {/* High-Contrast Grey Block Tags with Paper Cut Background Box */}
                <div className="flex flex-wrap gap-2.5">
                  <PaperCutBox
                    as="span"
                    fillColor="#525252"
                    className="px-3.5 py-1.5 text-white font-poster text-2xl uppercase tracking-tight animate-reveal-ltr animate-reveal-ltr-delay-1"
                  >
                    {home.heroCutout1}
                  </PaperCutBox>
                  <PaperCutBox
                    as="span"
                    fillColor="#525252"
                    className="px-3.5 py-1.5 text-white font-poster text-2xl uppercase tracking-tight animate-reveal-ltr animate-reveal-ltr-delay-2"
                  >
                    {home.heroCutout2}
                  </PaperCutBox>
                </div>

                {/* Action Buttons & Quick Nav Links */}
                <div className="pt-2 flex flex-wrap items-center gap-6 fade-up fade-delay-2">
                  <Link href="/franchise#apply" className="inline-flex">
                    <PaperCutBox
                      as="span"
                      fillColor={brand.primaryAccent}
                      className="px-8 py-3.5 text-white font-sans font-extrabold text-sm uppercase tracking-[0.14em] hover:-translate-y-0.5 hover:brightness-105 active:scale-95 cursor-pointer shadow-xl"
                    >
                      {home.heroApplyDesktopLabel}
                    </PaperCutBox>
                  </Link>

                  <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider text-[#00b4d8]">
                    <a href="#network" className="hover:underline hover:text-[#0077b6] flex items-center gap-1">
                      <span>&gt; {home.heroLink1Label}</span>
                    </a>
                    <Link href="/franchise#calculator" className="hover:underline hover:text-[#0077b6] flex items-center gap-1">
                      <span>&gt; {home.heroLink2Label}</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Desktop Spacer (6 columns) */}
              <div className="col-span-6 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION: WHY EVION? (India Gate Artwork Full-Bleed Background)          */}
      {/* ========================================================================= */}
      <section id="why-evion" className="relative z-10 pt-8 sm:pt-12 lg:pt-28 pb-0 lg:pb-16 overflow-hidden bg-[#f1f6fa]">
        {/* Desktop Full-Bleed Background Image (Left 58% Clear for India Gate) */}
        <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
          <div className="relative w-full h-full lg:translate-x-12 xl:translate-x-20">
            <Image
              src={home.whyEvion.imageUrl}
              alt="India Gate Landmark Watercolor Background - EVION Infrastructure"
              fill
              sizes="100vw"
              className="object-cover object-bottom"
            />
          </div>
          {/* Soft Left Edge Blend so desktop rightward shift melts smoothly into #f1f6fa */}
          <div className="hidden lg:block absolute inset-y-0 left-0 lg:w-36 xl:w-44 bg-gradient-to-r from-[#f1f6fa] via-[#f1f6fa] via-50% to-transparent pointer-events-none" />
          {/* Directional protective watercolor wash: clear on left (58%+) to showcase India Gate, soft on far right so text never mixes */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent via-58% to-white/90 lg:to-white/95" />
          {/* Upper Section Fade: Smooth gradient fade from upper paper surface into India Gate artwork */}
          <div className="absolute inset-x-0 top-0 h-36 sm:h-48 md:h-60 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/80 to-transparent pointer-events-none" />
          {/* Lower Section Fade: Seamless watercolor mist blend into What We Do section */}
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-32 md:h-36 bg-gradient-to-t from-[#f1f6fa] via-[#f1f6fa]/85 via-45% to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Section Header: Grey Styling */}
          <div className="mb-8 sm:mb-12 reveal-left">
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-neutral-600">
              {home.whyEvion.heading}
            </h2>
            <div className="w-16 sm:w-20 h-1.5 bg-neutral-400 mt-2 reveal-line" />
          </div>

          {/* 2-Column Arrangement: Left 58% clear for India Gate, Right 42% dedicated for editorial text */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center lg:min-h-[520px]">
            {/* Left Column Spacer: Keeps the entire left 50%-58% clear for India Gate */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7" />

            {/* Right Column: Moved far to the right edge */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center lg:items-end">
              <div className="w-full max-w-lg xl:max-w-xl mx-auto space-y-8 sm:space-y-10 reveal-right fade-delay-1">
                {/* Lead Editorial Paragraph in Grey */}
                <div className="space-y-3">
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal text-justify">
                    {home.whyEvion.paragraph}
                  </p>
                </div>

                {/* Prominent Action Links with Arrows */}
                <div className="flex flex-col space-y-2 sm:space-y-2.5">
                  {[home.whyEvion.link1Label, home.whyEvion.link2Label]
                    .filter((label): label is string => Boolean(label))
                    .map((label) => (
                      <Link
                        key={label}
                        href="/franchise"
                        className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-[2rem] leading-tight uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                      >
                        <span>{label}</span>
                        <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all shrink-0" />
                      </Link>
                    ))}
                  {(home.whyEvion.link3Label || home.whyEvion.link4Label) && (
                    <Link
                      href="/franchise"
                      className="group flex flex-col items-start font-display font-black text-2xl sm:text-3xl md:text-[2rem] uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors leading-tight"
                    >
                      {home.whyEvion.link3Label && (
                        <span>{home.whyEvion.link3Label}</span>
                      )}
                      {home.whyEvion.link4Label && (
                        <span className="inline-flex items-center mt-0.5">
                          <span>{home.whyEvion.link4Label}</span>
                          <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all shrink-0" />
                        </span>
                      )}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Only: India Gate Artwork Placed Below Text so It Is Fully Visible */}
        <div className="lg:hidden relative w-full h-72 sm:h-96 -mt-2 sm:mt-0 overflow-hidden pointer-events-none">
          <Image
            src={home.whyEvion.imageUrl}
            alt="India Gate Landmark Watercolor Background - EVION Infrastructure"
            fill
            sizes="100vw"
            className="object-cover object-[28%_72%]"
          />
          <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f1f6fa] via-[#f1f6fa]/75 to-transparent" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3B. SECTION: WHAT WE DO (Taj Mahal Artwork Full-Bleed Background)         */}
      {/* ========================================================================= */}
      <section id="what-we-do" className="relative z-10 pt-2 sm:pt-6 lg:pt-32 pb-0 lg:pb-20 overflow-hidden bg-[#f1f6fa] scroll-mt-20">
        {/* Desktop Full-Bleed Background Image (Right 58% Clear for Taj Mahal) */}
        <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
          <Image
            src={home.whatWeDo.imageUrl}
            alt="Taj Mahal Landmark Watercolor Background - EVION Services & Turnkey Network"
            fill
            sizes="100vw"
            className="object-cover object-bottom"
          />
          {/* Directional protective watercolor wash: clear on right (55%+) to showcase Taj Mahal, soft on left so text stays crisp */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent via-55% to-white/90 lg:to-white/95" />
          {/* Upper Section Fade: Exact matching #f1f6fa mist blend from Why EVION into Taj Mahal sky */}
          <div className="absolute inset-x-0 top-0 h-24 sm:h-32 md:h-36 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/85 via-45% to-transparent pointer-events-none" />
          {/* Lower Section Fade: Soft blend into white stats mosaic section */}
          <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Section Header: Aligned Upper-Right above Taj Mahal */}
          <div className="mb-4 sm:mb-8 lg:mb-10 flex flex-col items-end text-right reveal-right">
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-neutral-600">
              {home.whatWeDo.heading}
            </h2>
            <div className="w-16 sm:w-20 h-1.5 bg-neutral-400 mt-2 reveal-line origin-right" />
          </div>

          {/* 2-Column Arrangement: Left 42% editorial content, Right 58% clear for Taj Mahal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center lg:min-h-[520px]">
            {/* Left Column: Curated Services Summary, Key Capabilities & Station Formats */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center lg:items-start">
              <div className="w-full max-w-lg xl:max-w-xl mx-auto space-y-8 sm:space-y-10 reveal-left fade-delay-1">
                {/* Lead Editorial Intro */}
                <div className="space-y-3">
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal text-justify">
                    {home.whatWeDo.paragraph}
                  </p>
                </div>

                {/* Two Prominent Action Links with Arrows (Matching Why EVION) */}
                <div className="flex flex-col space-y-2 sm:space-y-2.5">
                  <Link
                    href="/franchise"
                    className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-4xl leading-tight uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                  >
                    <span>
                      {home.whatWeDo.link1Label}
                    </span>
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all" />
                  </Link>

                  <Link
                    href="/franchise"
                    className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-4xl leading-tight uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                  >
                    <span>
                      {home.whatWeDo.link2Label}
                    </span>
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column Spacer: Keeps the entire right 50%-58% clear for Taj Mahal */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7" />
          </div>
        </div>

        {/* Mobile Only: Taj Mahal Artwork Placed Below Text so It Is Fully Visible */}
        <div className="lg:hidden relative w-full h-72 sm:h-96 -mt-2 sm:mt-0 overflow-hidden pointer-events-none">
          <Image
            src={home.whatWeDo.imageUrl}
            alt="Taj Mahal Landmark Watercolor Background - EVION Services & Turnkey Network"
            fill
            sizes="100vw"
            className="object-cover object-[78%_72%]"
          />
          <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/75 to-transparent" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SECTION: EVION PROMISES MOSAIC (Exact Reference Layout)                 */}
      {/* ========================================================================= */}
      <section className="pt-8 sm:pt-12 lg:pt-16 pb-0 bg-white relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-10 sm:pb-16">
          {/* Section Heading */}
          <div className="mb-8 sm:mb-12 reveal-left">
            <span className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-[#0096c7] block mb-1.5">
              OUR FIVE COMMITMENTS
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-neutral-700 leading-[0.95]">
              {home.mosaic.heading || "EVION Promises"}
            </h2>
            <div className="w-16 sm:w-20 h-1.5 bg-[#00b4d8] mt-3 reveal-line" />
          </div>

          {/* Asymmetric 6-Card Mosaic Grid (Full Paper Cut Design) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {/* ----------------------------------------------------------------- */}
            {/* LEFT CLUSTER: Top Wide Turquoise Card + Bottom [Photo + White Card] */}
            {/* ----------------------------------------------------------------- */}
            <div className="flex flex-col gap-5 sm:gap-6 justify-between">
              {/* Box 1: Solid Vibrant Turquoise Paper Cutout with Thick White Deckle Matte */}
              <TornPaperCard
                variant={1}
                borderPadding="p-2.5 sm:p-3.5"
                outerBgClassName="bg-white"
                innerBgClassName="bg-[#00b4d8]"
                shadowClassName="drop-shadow-[0_18px_36px_rgba(0,0,0,0.22)]"
                className="relative z-20 min-h-[220px] sm:min-h-[260px] reveal-zoom"
              >
                <div className="relative flex-1 flex flex-col justify-center items-center text-center p-8 sm:p-12 text-white">
                  <Image
                    src={home.mosaic.card1ImageUrl}
                    alt={home.mosaic.card1Title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover mix-blend-multiply opacity-25"
                  />
                  <div className="relative z-10 max-w-md mx-auto space-y-3">
                    <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-[0.95] text-white">
                      {home.mosaic.card1Title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold tracking-normal text-white">
                      {home.mosaic.card1Subtitle}
                    </p>
                  </div>
                </div>
              </TornPaperCard>

              {/* Bottom Row: Photo Tile (col-span-5) + White Framed Card (col-span-7) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 flex-1 items-stretch">
                {/* Box 2: Portrait Photo Tile with Hand-Torn Paper Border */}
                <TornPaperCard
                  variant={2}
                  borderPadding="p-2 sm:p-2.5"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)]"
                  className="sm:col-span-5 min-h-[240px] sm:min-h-[270px] group reveal-tilt fade-delay-1"
                >
                  <Image
                    src={home.mosaic.photo1Url}
                    alt={home.mosaic.photo1Alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </TornPaperCard>

                {/* Box 3: Two-Layer Turquoise + White Torn Paper Cutout */}
                <TornPaperCard
                  variant={3}
                  borderPadding="p-2 sm:p-2.5"
                  outerBgClassName="bg-[#00b4d8]"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,180,216,0.22)]"
                  className="sm:col-span-7 min-h-[240px] sm:min-h-[270px] reveal-right fade-delay-2"
                >
                  <div className="flex-1 flex flex-col justify-center items-center text-center p-6 sm:p-8">
                    <div className="max-w-xs mx-auto space-y-3">
                      <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-neutral-600">
                        {home.mosaic.card2Title}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold tracking-normal text-neutral-500">
                        {home.mosaic.card2Subtitle}
                      </p>
                    </div>
                  </div>
                </TornPaperCard>
              </div>
            </div>

            {/* ----------------------------------------------------------------- */}
            {/* RIGHT CLUSTER: Top [Tall Photo + White Card] + Bottom Wide Black Card */}
            {/* ----------------------------------------------------------------- */}
            <div className="flex flex-col gap-5 sm:gap-6 justify-between">
              {/* Top Row: Tall Vertical Portrait Photo (col-span-5) + White Framed Card (col-span-7) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 flex-1 items-stretch">
                {/* Box 4: Tall Vertical Portrait Photo with Hand-Torn Paper Border */}
                <TornPaperCard
                  variant={4}
                  borderPadding="p-2 sm:p-2.5"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)]"
                  className="sm:col-span-5 min-h-[260px] sm:min-h-[300px] group reveal-left fade-delay-1"
                >
                  <Image
                    src={home.mosaic.photo2Url}
                    alt={home.mosaic.photo2Alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </TornPaperCard>

                {/* Box 5: Two-Layer Turquoise + White Torn Paper Cutout */}
                <TornPaperCard
                  variant={1}
                  borderPadding="p-2 sm:p-2.5"
                  outerBgClassName="bg-[#00b4d8]"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,180,216,0.22)]"
                  className="sm:col-span-7 sm:self-end min-h-[240px] sm:min-h-[270px] reveal-tilt-right fade-delay-2"
                >
                  <div className="flex-1 flex flex-col justify-center items-center text-center p-6 sm:p-8">
                    <div className="max-w-xs mx-auto space-y-3">
                      <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-neutral-600">
                        {home.mosaic.card3Title}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold tracking-normal text-neutral-500">
                        {home.mosaic.card3Subtitle}
                      </p>
                    </div>
                  </div>
                </TornPaperCard>
              </div>

              {/* Box 6: Wide Gray Paper Cutout with White Deckle Matte */}
              <TornPaperCard
                variant={2}
                borderPadding="p-2 sm:p-2.5"
                outerBgClassName="bg-white"
                innerBgClassName="bg-[#525252]"
                shadowClassName="drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
                className="min-h-[200px] sm:min-h-[220px] reveal-zoom fade-delay-3"
              >
                <div className="relative flex-1 flex flex-col justify-center items-center text-center p-8 sm:p-12 text-white">
                  <Image
                    src={home.mosaic.card4ImageUrl}
                    alt={home.mosaic.card4Title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover grayscale opacity-25"
                  />
                  <div className="relative z-10 max-w-md mx-auto space-y-3">
                    <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-white">
                      {home.mosaic.card4Title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold tracking-normal text-neutral-100">
                      {home.mosaic.card4Subtitle}
                    </p>
                  </div>
                </div>
              </TornPaperCard>
            </div>
          </div>

          {/* Card 5 (Full-Width 5th Promise Strip matching About Page) */}
          <TornPaperCard
            variant={3}
            borderPadding="p-2 sm:p-2.5"
            outerBgClassName="bg-[#00b4d8]"
            innerBgClassName="bg-[#06283d]"
            shadowClassName="drop-shadow-[0_14px_28px_rgba(6,40,61,0.20)]"
            className="mt-5 sm:mt-6 reveal-zoom fade-delay-2"
          >
            <div className="relative flex-1 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 sm:gap-8 px-6 sm:px-12 py-7 sm:py-9 text-center sm:text-left text-white">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white/15 border border-white/50 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-white">
                  {home.mosaic.card5Title || "Easy to find"}
                </h3>
              </div>
              <p className="text-sm sm:text-base font-semibold tracking-normal text-white">
                {home.mosaic.card5Subtitle || "Every station on Google Maps and in the EVION app."}
              </p>
            </div>
          </TornPaperCard>
        </div>

        {/* Authentic Torn Paper Cutting Edge Transition into Sky Blue Stories Section */}
        <div className="w-full relative z-20 -mb-[1px] bg-white leading-none pointer-events-none">
          <TornPaperEdge fillColor="#7ec8e3" heightClass="h-12 sm:h-16 lg:h-20" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SECTION: LIFE ON THE GRID (Torn-Open Paper Reveal over Google Maps)    */}
      {/* ========================================================================= */}
      <section id="stories" className="pt-4 sm:pt-6 pb-0 bg-[#7ec8e3] relative overflow-x-clip">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Centered Header (Exact Reference Typography & Accent Bar) */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 reveal-zoom">
            <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
              {home.findEvion.heading}
            </h2>
            {/* Small Horizontal Accent Bar Directly Under Header Text (Exact Reference Style) */}
            <div className="w-14 sm:w-16 h-1 sm:h-1.5 bg-white mx-auto mt-3 sm:mt-5 shadow-sm reveal-line origin-center" />
          </div>

          {/* Open Paper-Cut Hub Selector & Unboxed Telemetry Header Bar */}
          <div className="space-y-5 pb-6 sm:pb-8 fade-up fade-delay-1">
            {/* Horizontal Swipe Strip on Mobile, Centered Wrap on Desktop */}
            <div className="flex flex-nowrap md:flex-wrap items-center md:justify-center gap-2.5 sm:gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              {GRID_STATIONS.map((station, idx) => {
                const isActive = idx === activeStationIdx;
                return (
                  <button
                    key={station.id}
                    type="button"
                    title={`${station.name} • ${station.status} (${station.openingMonth})`}
                    onClick={() => setActiveStationIdx(idx)}
                    className={`shrink-0 pl-5 pr-6 py-2 font-display font-black text-sm uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${isActive
                      ? "bg-[#00b4d8] text-white md:scale-105 shadow-lg"
                      : "bg-white text-[#06283d] opacity-65 hover:opacity-100"
                      }`}
                    style={{
                      clipPath: "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%, 6% 50%)",
                    }}
                  >
                    {station.city}
                  </button>
                );
              })}
            </div>

            {/* Open Typographic Hub Readout Strip (Zero Boxes — Hairline Rules Only) */}
            <div className="border-t border-white/40 pt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-white leading-none">
                    {activeStation.name}
                  </h3>
                  <span
                    className={`inline-flex items-center px-3.5 py-1 font-sans font-extrabold text-[11px] uppercase tracking-[0.14em] shadow-xs ${activeStation.status === "LIVE"
                      ? "bg-emerald-600 text-white"
                      : "bg-[#06283d] text-[#7ee3ce]"
                      }`}
                    style={{
                      clipPath: "polygon(0 0, 94% 0, 100% 50%, 94% 100%, 0 100%, 4% 50%)",
                    }}
                  >
                    {activeStation.status === "LIVE" ? "LIVE" : "UPCOMING"}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#06283d] font-semibold flex items-center gap-2 pt-0.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{activeStation.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 shrink-0">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(activeStation.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display font-black text-sm uppercase tracking-wider text-white border-b-2 border-white hover:text-[#06283d] hover:border-[#06283d] pb-0.5 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <PaperCutBox
                  as="button"
                  onClick={onOpenFranchiseModal}
                  fillColor="#06283d"
                  className="px-5 py-2.5 text-[#7ee3ce] font-sans font-extrabold text-xs uppercase tracking-[0.14em] cursor-pointer hover:brightness-110"
                >
                  {home.findEvion.partnerButtonLabel}
                </PaperCutBox>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Torn-Open Paper Window Revealing Live Google Maps Underneath */}
        <div className="w-full relative">
          {/* Upper Sky-Blue Torn Paper Overhang Casting Shadow onto Google Map */}
          <div className="w-full leading-none -mb-6 sm:-mb-9 pointer-events-none relative z-20">
            <TornPaperEdge fillColor="#7ec8e3" flipY={true} heightClass="h-10 sm:h-14" />
          </div>

          {/* Interactive Live Google Map (Modern Responsive Vector Embed) */}
          <div
            ref={mapContainerRef}
            className="w-full h-[360px] sm:h-[460px] lg:h-[680px] bg-[#e6eff5] relative z-10 overflow-hidden"
          >
            {allowMaps ? (
              <iframe
                key={`${activeStation.id}-${mapWidthBucket}`}
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15000!2d${activeStation.lng}!3d${activeStation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(activeStation.mapQuery)}!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`}
                title={`Google Map - ${activeStation.name}`}
                width="100%"
                height="100%"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: "100%", height: "100%", border: 0 }}
                className="w-full h-full block"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3 bg-[#e6eff5] text-[#06283d]">
                <MapPin className="w-8 h-8 text-[#00b4d8]" />
                <div className="font-display font-black text-2xl uppercase">
                  Interactive Station Map Paused
                </div>
                <p className="text-sm sm:text-base text-neutral-600 max-w-md">
                  Google Maps embeds are disabled by your current cookie preferences. Enable map
                  cookies to view {activeStation.name} on the map.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    savePreferences({
                      functional: consent?.functional ?? true,
                      maps: true,
                    })
                  }
                  className="px-5 py-2.5 bg-[#00b4d8] hover:bg-[#06283d] text-white font-display font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Allow Google Maps Embeds
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. SECTION: BECOME A FRANCHISEE (Direct Torn Paper Overlap — Zero Gap)    */}
      {/* ========================================================================= */}
      <section
        id="states-network"
        className="relative w-full overflow-hidden bg-white -mt-9 sm:-mt-10 z-30"
        style={{ clipPath: statesTopClip }}
      >
        {/* Authentic Multi-Layer White Paper Fiber Pulp / Deckle Fringe (Exact TornPaperEdge Contour) */}
        <svg
          viewBox="0 0 1024 62"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute top-0 inset-x-0 w-full h-[52px] pointer-events-none z-30"
          style={{ filter: "drop-shadow(0 -2.5px 2.5px rgba(0, 0, 0, 0.14))" }}
        >
          <path
            d={TORN_TOP_LINE_PATH}
            stroke="rgba(255, 255, 255, 0.55)"
            strokeWidth="4.5"
            transform="translate(0, 0.8)"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={TORN_TOP_LINE_PATH}
            stroke="rgba(255, 255, 255, 0.95)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Full-Bleed Artwork Banner Image in Website Color Scheme */}
        <div className="relative w-full min-h-[500px] sm:min-h-[560px] md:min-h-[620px] lg:min-h-[700px] flex items-center overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 -top-10 sm:-top-14 lg:-top-16 pointer-events-none">
            <Image
              src={home.mindsSection.bannerImageUrl}
              alt="The State's Network - Become a Franchisee"
              fill
              sizes="100vw"
              className="object-cover object-right md:object-center"
            />
          </div>

          {/* Mobile Smooth Slanted Papercut White Sheet (Matches Desktop Split) */}
          <svg
            viewBox="0 0 400 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="md:hidden absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* Subtle Ice-Blue Backing Smooth Curve */}
            <path
              d="M0,0 L400,0 L400,537 C275,567 135,622 0,647 Z"
              fill="rgba(186, 230, 253, 0.75)"
            />
            {/* Top Pure White Smooth Papercut Curve with Soft Elevation Shadow */}
            <path
              d="M0,0 L400,0 L400,520 C275,550 135,605 0,630 Z"
              fill="#ffffff"
              style={{ filter: "drop-shadow(0 10px 18px rgba(6, 40, 61, 0.14))" }}
            />
          </svg>

          {/* Content Container Aligned to the Left & Founder Portrait Grounded on the Right (Light Blue Area) */}
          <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 md:pt-20 pb-0 relative z-10">
            <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 lg:gap-12">
              {/* Left Column: Heading & Button */}
              <div className="max-w-xl lg:max-w-xl mx-auto lg:mx-0 pb-4 lg:pb-24 space-y-6 sm:space-y-8 w-full reveal-left fade-delay-1">
                <div>
                  {home.mindsSection.eyebrow && (
                    <span className="text-xs sm:text-sm font-sans font-black tracking-widest text-neutral-700 uppercase block mb-3">
                      {home.mindsSection.eyebrow}
                    </span>
                  )}
                  <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.9] text-neutral-700">
                    {home.mindsSection.titleLine1}
                    <br />
                    {home.mindsSection.titleLine2}
                    <br />
                    {home.mindsSection.titleLine3}
                  </h2>
                  {(home.mindsSection.subtitle ||
                    DEFAULT_SITE_CONTENT.home.mindsSection.subtitle) && (
                      <p className="mt-4 font-sans font-extrabold text-xs sm:text-sm uppercase tracking-[0.16em] text-[#0077b6]">
                        {home.mindsSection.subtitle ||
                          DEFAULT_SITE_CONTENT.home.mindsSection.subtitle}
                      </p>
                    )}
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-neutral-600 font-normal leading-relaxed max-w-lg mx-auto lg:mx-0 text-left">
                    {home.mindsSection.paragraph}
                  </p>
                  {(home.mindsSection.quote ||
                    DEFAULT_SITE_CONTENT.home.mindsSection.quote) && (
                      <blockquote className="mt-4 pl-4 border-l-4 border-[#00b4d8] text-sm sm:text-base italic font-semibold text-[#06283d] max-w-lg">
                        &ldquo;
                        {home.mindsSection.quote ||
                          DEFAULT_SITE_CONTENT.home.mindsSection.quote}
                        &rdquo;
                      </blockquote>
                    )}
                </div>

                <div>
                  <button
                    onClick={onOpenFranchiseModal}
                    className="inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 bg-[#00b4d8] hover:bg-[#0096b7] text-white font-sans font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] transition-all shadow-xl hover:shadow-2xl cursor-pointer"
                  >
                    <span>{home.mindsSection.ctaLabel}</span>
                    <ArrowRight className="w-5 h-5 text-white shrink-0" />
                  </button>
                </div>
              </div>

              {/* Right Column: Founder Portrait Seamlessly Blended & Grounded in Sky-Blue Zone */}
              <div className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px] xl:max-w-[460px] shrink-0 self-center lg:self-end pb-12 sm:pb-14 lg:pb-20 flex flex-col items-center reveal-zoom fade-delay-2 group">
                <div
                  className="relative w-full aspect-[3/4] overflow-hidden"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(ellipse 76% 90% at 50% 62%, #000000 54%, rgba(0,0,0,0.85) 70%, transparent 98%)",
                    maskImage:
                      "radial-gradient(ellipse 76% 90% at 50% 62%, #000000 54%, rgba(0,0,0,0.85) 70%, transparent 98%)",
                  }}
                >
                  <Image
                    src={home.mindsSection.founderImageUrl}
                    alt={home.mindsSection.founderCaption || "Sayanth Suresh, Founder & Managing Director"}
                    fill
                    sizes="(max-width: 768px) 340px, 460px"
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <p className="mt-2 px-4 py-2 bg-[#06283d]/90 text-white text-xs sm:text-sm font-sans font-bold tracking-wide text-center shadow-md">
                  {home.mindsSection.founderCaption || "Sayanth Suresh, Founder & Managing Director"}
                </p>
              </div>
            </div>
          </div>

          {/* Authentic Torn Paper Cutting Edge directly at the bottom of the banner artwork (no straight line) */}
          <div className="absolute bottom-0 left-0 right-0 z-20 leading-none pointer-events-none -mb-[1px]">
            <TornPaperEdge fillColor="#ffffff" heightClass="h-8 sm:h-12 lg:h-16" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. SECTION: WE ARE ALL CHARGING FORWARD (Collegiate Poster Finale)       */}
      {/* ========================================================================= */}
      <section className="w-full">
        {/* Upper White Strip with Subtle Dry-Brush Scrambles */}
        <div className="bg-white py-6 px-4 sm:px-8 relative overflow-hidden -mt-[1px]">
          {/* Subtle Painterly Chalk / Brush Scrambles in Upper Left (Echoing Reference Poster) */}
          <div className="absolute top-1 left-4 sm:left-12 pointer-events-none opacity-45">
            <svg viewBox="0 0 200 60" fill="none" stroke="currentColor" className="w-40 sm:w-56 h-12 text-[#7ec8e3]">
              <path d="M5,18 C30,8 55,28 85,14 S130,26 155,10 S185,22 198,12" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 3 10 3" />
              <path d="M18,30 C42,16 68,36 98,22 S142,32 168,18 S190,30 199,22" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 2 8 3" />
              <path d="M30,42 C52,30 80,48 110,32 S155,42 180,28" strokeWidth="1" strokeLinecap="round" strokeDasharray="3 2 6 2" />
            </svg>
          </div>

          <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left relative z-10 reveal-zoom">
            <div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-neutral-700">
                {home.callBanner.heading}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto sm:mx-0 font-medium mt-0.5 text-justify">
                {home.callBanner.description}
              </p>
            </div>
            <button
              onClick={onOpenFranchiseModal}
              className="px-8 py-3 bg-[#525252] hover:bg-neutral-600 text-white font-sans font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] whitespace-nowrap shadow-md cursor-pointer transition-colors"
            >
              {home.callBanner.buttonLabel}
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10B. SECTION: BECOME A FRANCHISE (Connects to /franchise Page)            */}
      {/* ========================================================================= */}
      <section id="become-franchise" className="w-full">
        {/* Authentic Torn Paper Cutting Edge Transition into Deep Navy Franchise Section */}
        <div className="w-full bg-white leading-none -mb-[1px] pointer-events-none">
          <TornPaperEdge fillColor="#06283d" heightClass="h-10 sm:h-14" />
        </div>

        <div className="bg-[#06283d] py-14 sm:py-20 px-4 sm:px-8 text-white">
          <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8 reveal-left">
            <div className="max-w-2xl mx-auto md:mx-0 space-y-3">
              <span className="text-xs font-sans font-black uppercase tracking-[0.22em] text-[#7ee3ce] block">
                {home.becomeFranchise.eyebrow}
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
                {home.becomeFranchise.heading}
              </h2>
              <p className="text-sm sm:text-base text-white/80 font-medium leading-relaxed">
                {home.becomeFranchise.description}
              </p>
            </div>

            <div className="shrink-0">
              <Link href="/franchise" className="inline-flex">
                <PaperCutBox
                  as="div"
                  fillColor={brand.primaryAccent}
                  className="px-8 py-4 text-white font-sans font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span>{home.becomeFranchise.buttonLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </PaperCutBox>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10C. SECTION: PLUG IN. TAP. OR GO. (Ways to Charge)                       */}
      {/* ========================================================================= */}
      <section id="ways-to-charge" className="w-full">
        {/* Authentic Torn Paper Cutting Edge Transition into Turquoise Ways to Charge Section */}
        <div className="w-full bg-[#06283d] leading-none -mb-[1px] pointer-events-none">
          <TornPaperEdge fillColor="#00b4d8" heightClass="h-10 sm:h-16" />
        </div>

        {/* Lower Section: Balanced 4-Column Showcase */}
        <div className="bg-[#00b4d8] py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden text-white">
          {/* Subtle Paper Crease Fold Accent */}
          <div
            className="absolute top-0 left-[22%] w-80 h-full pointer-events-none opacity-20"
            style={{
              background: "linear-gradient(115deg, transparent 48%, rgba(0,0,0,0.3) 49.5%, rgba(255,255,255,0.55) 50.5%, transparent 52%)",
            }}
          />

          <div className="max-w-[1360px] mx-auto relative z-10">
            {/* Section Header + Interactive Cut-Paper Mode Selector */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14 reveal-left">
              <div className="max-w-2xl">
                <span className="text-xs font-sans font-black uppercase tracking-[0.22em] text-[#06283d] block mb-2">
                  {home.waysToCharge.eyebrow}
                </span>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.94] text-white">
                  {home.waysToCharge.heading}
                </h2>
                <div className="w-16 h-1.5 bg-white mt-3 shadow-xs" />
              </div>

              {/* Cut-Paper Arrow Mode Selector */}
              <div className="flex flex-wrap items-center gap-2.5">
                {enrichedChargeModes.map((mode) => {
                  const isActive = activeChargeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setActiveChargeMode(mode.id);
                        if (typeof window !== "undefined" && window.innerWidth < 768) {
                          chargeModeRefs.current[mode.id]?.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                        }
                      }}
                      className={`inline-flex items-center gap-2 pl-4 pr-6 py-2 font-display font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${isActive
                        ? "bg-[#06283d] text-[#7ee3ce] shadow-lg scale-105"
                        : "bg-white/20 text-white hover:bg-white/30"
                        }`}
                      style={{
                        clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 6% 50%)",
                      }}
                    >
                      <span>{mode.tabLabel.replace(/^\d+\s+/, "")}</span>
                      {mode.comingSoon && (
                        <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9px] font-sans font-bold uppercase tracking-wider">
                          Soon
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Open 4-Column Unboxed Poster Layout with Watermark Numerals & Interactive Spotlight */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 md:gap-8 xl:gap-6 items-start border-t border-white/30 pt-10 sm:pt-14">
              {/* Column 1: MOBILE APP (Reveals individually on scroll in mobile) */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.app = el;
                }}
                data-charge-mode="app"
                className="reveal-left"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("app")}
                  onClick={() => setActiveChargeMode("app")}
                  className={`relative flex flex-col items-center text-center xl:pr-6 xl:border-r xl:border-white/25 group cursor-pointer transition-all duration-500 ${activeChargeMode === "app" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "app" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    01
                  </span>

                  {/* Tilted EVION Smartphone App Mockup Floating Directly */}
                  <div className="h-52 sm:h-56 w-full flex items-center justify-center mb-6 relative z-10">
                    <div
                      className={`absolute inset-4 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${activeChargeMode === "app"
                        ? "bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.42),transparent_70%)] opacity-100"
                        : "bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22),transparent_70%)] opacity-70"
                        }`}
                    />
                    <div className="relative w-36 sm:w-40 h-52 sm:h-56">
                      <Image
                        src={appMode?.imageUrl || "/images/evion-mobile-app-transparent.png"}
                        alt="EVION Mobile App on Google Play"
                        fill
                        sizes="(max-width: 640px) 144px, 160px"
                        className={`object-contain drop-shadow-[0_22px_32px_rgba(6,40,61,0.48)] transition-all duration-500 ${activeChargeMode === "app" ? "-translate-y-2 scale-105" : "group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                          }`}
                      />
                    </div>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 mb-2.5 rounded-full bg-white text-[#06283d] font-sans font-extrabold text-[10px] uppercase tracking-[0.16em] shadow-xs">
                    Available on Launch Day
                  </span>

                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    {appMode?.title || "MOBILE APP"}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed mt-2 max-w-xs mx-auto text-center">
                    {appMode?.description || "Select The Charger Connect Your Vehicle. Click Start Charging."}
                  </p>

                  {/* Store Badges */}
                  <StoreBadges
                    stores={contact.appStores}
                    tone="black"
                    className="justify-center pt-5"
                  />
                </div>
              </div>

              {/* Column 2: JUST - PLUG & CHARGE (Reveals individually on scroll in mobile) */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.auto = el;
                }}
                data-charge-mode="auto"
                className="reveal-zoom fade-delay-1"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("auto")}
                  onClick={() => setActiveChargeMode("auto")}
                  className={`relative flex flex-col items-center text-center pt-8 border-t border-white/25 md:pt-0 md:border-t-0 xl:pr-6 xl:border-r xl:border-white/25 group cursor-pointer transition-all duration-500 ${activeChargeMode === "auto" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "auto" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    02
                  </span>

                  {/* Minimalist Auto Charge Stage Floating Directly */}
                  <div className="h-52 sm:h-56 w-full flex flex-col items-center justify-center mb-6 relative z-10">
                    {/* Soft Breathing Halo Ring */}
                    <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.34),transparent_70%)] border border-white/40 animate-autocharge-breath pointer-events-none absolute" />

                    {/* Sleek Skewed AUTO CHARGE Emblem with Periodic Light Sheen */}
                    <div
                      className={`relative z-10 transition-transform duration-500 ${activeChargeMode === "auto" ? "scale-105" : "group-hover:scale-[1.03]"
                        }`}
                    >
                      <span className="block text-right text-[10px] font-display font-black italic tracking-widest text-[#06283d] mb-1 pr-1">
                        EVION
                      </span>
                      <div className="relative -skew-x-12 px-6 py-3 bg-[#525252] border-2 border-white shadow-[0_14px_30px_rgba(6,40,61,0.38)] overflow-hidden">
                        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-autocharge-sheen pointer-events-none" />
                        <span className="relative z-10 font-display font-black italic text-2xl sm:text-3xl tracking-wide text-[#7ee3ce] uppercase flex items-center gap-2 whitespace-nowrap">
                          <Zap className="w-5 h-5 text-[#7ee3ce] fill-[#7ee3ce] shrink-0" />
                          <span>AUTO CHARGE</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 mb-2.5 rounded-full bg-[#06283d] text-[#7ee3ce] font-sans font-extrabold text-[10px] uppercase tracking-[0.16em] shadow-xs">
                    {autoMode?.comingSoon ? "Coming Soon" : "Launch Day Ready"}
                  </span>

                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    {autoMode?.title || "JUST - PLUG & CHARGE"}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed mt-2 max-w-xs mx-auto text-center">
                    {autoMode?.description || "Avoid The Hassle Just Start Charging!"}
                  </p>

                  <div className="pt-5 text-[11px] font-sans font-black uppercase tracking-wider text-[#06283d]">
                    {autoMode?.comingSoon ? (
                      <>
                        Coming soon <span className="text-white">• Phase 2 Rollout</span>
                      </>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-2">
                        <span>Plug In</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                        <span>Auto Auth</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                        <span className="text-white">Charge</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 3: RFID CARD (Reveals individually on scroll in mobile) */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.rfid = el;
                }}
                data-charge-mode="rfid"
                className="reveal-right fade-delay-2"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("rfid")}
                  onClick={() => setActiveChargeMode("rfid")}
                  className={`relative flex flex-col items-center text-center pt-8 border-t border-white/25 xl:pt-0 xl:border-t-0 xl:pr-6 xl:border-r xl:border-white/25 group cursor-pointer transition-all duration-500 ${activeChargeMode === "rfid" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "rfid" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    03
                  </span>

                  {/* Official EVION Dual RFID Smart Cards Floating Over Soft NFC Ring */}
                  <div className="h-52 sm:h-56 w-full flex items-center justify-center mb-6 relative z-10">
                    <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.30),transparent_70%)] border border-white/30 animate-autocharge-breath pointer-events-none absolute" />
                    <Image
                      src={rfidMode?.imageUrl || "/images/evion-rfid-card-transparent.png"}
                      alt="Official EVION Dual RFID Smart Cards"
                      width={1024}
                      height={652}
                      className={`w-48 sm:w-56 h-auto object-contain drop-shadow-[0_20px_30px_rgba(6,40,61,0.42)] transition-all duration-500 relative z-10 ${activeChargeMode === "rfid" ? "rotate-0 scale-105" : "-rotate-6 group-hover:rotate-0 group-hover:scale-105"
                        }`}
                    />
                  </div>

                  <span className="inline-flex items-center px-3 py-1 mb-2.5 rounded-full bg-[#06283d] text-[#7ee3ce] font-sans font-extrabold text-[10px] uppercase tracking-[0.16em] shadow-xs">
                    {rfidMode?.comingSoon ? "Coming Soon" : "Launch Day Ready"}
                  </span>

                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    {rfidMode?.title || "RFID CARD"}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed mt-2 max-w-xs mx-auto text-center">
                    {rfidMode?.description || "Connect Your Vehicle. Tap Your RFID Card To Start."}
                  </p>

                  <div className="pt-5 text-[11px] font-sans font-black uppercase tracking-wider text-[#06283d]">
                    {rfidMode?.comingSoon ? (
                      <>
                        Coming soon <span className="text-white">• Fleet Cards</span>
                      </>
                    ) : (
                      <>
                        {rfidMode?.footerTag || "Tap & Go"}{" "}
                        <span className="text-white">{rfidMode?.footerHighlight || "• Fleet Ready"}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 4: UPI SCAN & PAY */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.upi = el;
                }}
                data-charge-mode="upi"
                className="reveal-right fade-delay-3"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("upi")}
                  onClick={() => setActiveChargeMode("upi")}
                  className={`relative flex flex-col items-center text-center pt-8 border-t border-white/25 xl:pt-0 xl:border-t-0 group cursor-pointer transition-all duration-500 ${activeChargeMode === "upi" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "upi" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    04
                  </span>

                  {/* Sleek Floating UPI Scan & Pay Emblem */}
                  <div className="h-52 sm:h-56 w-full flex flex-col items-center justify-center mb-6 relative z-10">
                    <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.34),transparent_70%)] border border-white/35 animate-autocharge-breath pointer-events-none absolute" />
                    <div
                      className={`relative z-10 flex flex-col items-center gap-2.5 transition-all duration-500 ${activeChargeMode === "upi" ? "scale-105" : "group-hover:scale-[1.03]"
                        }`}
                    >
                      <div className="bg-white rounded-2xl px-6 py-4 shadow-[0_20px_34px_rgba(6,40,61,0.36)] border border-white/60 flex flex-col items-center gap-2">
                        <svg viewBox="0 0 92 28" className="h-8 w-auto" role="img" aria-label="UPI">
                          <text
                            x="2"
                            y="22"
                            fill="#06283d"
                            fontFamily="'Montserrat', 'Plus Jakarta Sans', sans-serif"
                            fontWeight="900"
                            fontStyle="italic"
                            fontSize="24"
                            letterSpacing="-1"
                          >
                            UPI
                          </text>
                          <polygon points="56,4 70,14 56,24 61,14" fill="#f37920" />
                          <polygon points="67,4 81,14 67,24 72,14" fill="#098140" />
                        </svg>
                        <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#06283d]/75">
                          GPay • PhonePe • Paytm
                        </div>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 mb-2.5 rounded-full bg-[#06283d] text-[#7ee3ce] font-sans font-extrabold text-[10px] uppercase tracking-[0.16em] shadow-xs">
                    {upiMode?.comingSoon ? "Coming Soon" : "Launch Day Ready"}
                  </span>

                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    {upiMode?.title || "UPI QR"}
                  </h3>
                  <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed mt-2 max-w-xs mx-auto text-center">
                    {upiMode?.description || "Scan The Charger QR. Pay Instantly Using Any UPI App."}
                  </p>

                  <div className="pt-5 text-[11px] font-sans font-black uppercase tracking-wider text-[#06283d]">
                    {upiMode?.comingSoon ? (
                      <>
                        Coming soon <span className="text-white">• UPI Scan &amp; Pay</span>
                      </>
                    ) : (
                      <>
                        {upiMode?.footerTag || "Scan & Pay"}{" "}
                        <span className="text-white">{upiMode?.footerHighlight || "• Instant Start"}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 11. FOOTER (Clean White Background with Upper Torn Paper Cut Edge)         */}
      {/* ========================================================================= */}
      {/* Authentic Torn Paper Cutting Edge Transition into White Footer */}
      <div className="w-full bg-[#00b4d8] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#ffffff" heightClass="h-10 sm:h-14 lg:h-16" />
      </div>

      <SiteFooter id="contact" />
    </div>
  );
}
