"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Zap,
  Wrench,
  Activity,
  Handshake,
  Truck,
  Smartphone,
  MapPin,
  PlugZap,
  Gauge,
  CheckCircle2,
  CreditCard,
} from "lucide-react";
import PaperCutBox from "@/components/PaperCutBox";
import TornPaperEdge from "@/components/TornPaperEdge";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { useSiteContent } from "@/components/SiteContentProvider";
import { observeScrollReveals } from "@/lib/scrollReveal";

/* -------------------------------------------------------------------------- */
/* Authentic Normal Torn-Paper Contours & Freeform Paper Cutouts              */
/* (Distinct Editorial Accordion/Blueprint Layout — Zero Box-Model Design)    */
/* -------------------------------------------------------------------------- */

/* Hand-Cut Rough Torn Disc for Step Numbers (Non-Box) */
const TORN_DISC_CLIP =
  "polygon(48% 2%, 67% 4%, 83% 13%, 94% 28%, 98% 47%, 95% 67%, 85% 83%, 69% 94%, 51% 98%, 31% 95%, 16% 85%, 5% 69%, 2% 50%, 6% 31%, 17% 15%, 33% 5%)";

/* Organic Kirigami Curved Fan Arch for Hero Charger Visual */
const FAN_ARCH_CLIP =
  "M 0.04,0.96 L 0.04,0.44 C 0.04,0.14 0.28,0.02 0.56,0.02 C 0.84,0.02 0.96,0.22 0.96,0.48 L 0.94,0.72 L 0.97,0.95 L 0.78,0.97 L 0.54,0.94 L 0.30,0.97 Z";

/* -------------------------------------------------------------------------- */
/* Content Data (Strictly Grounded in User's Provided Content Brief Images)   */
/* -------------------------------------------------------------------------- */

const SERVICE_ICON_MAP = {
  Zap,
  Wrench,
  Activity,
  Handshake,
  Truck,
  Smartphone,
};

const STEP_ICON_MAP = {
  MapPin,
  PlugZap,
  Gauge,
  CheckCircle2,
};

export default function ServicePage() {
  const { content } = useSiteContent();
  const { service } = content;
  const SERVICES = service.servicesList;
  const STATION_FORMATS = service.stationFormats;
  const FAST_CHARGING_SPECS = service.hardware.fastSpecs;
  const ULTRA_FAST_CHARGING_SPECS = service.hardware.ultraSpecs;
  const CHARGING_STEPS = service.howItWorks.steps;

  const [activeFormat, setActiveFormat] = useState<string>(STATION_FORMATS[0]?.cls || "A");
  const archClipId = useId().replace(/[^a-zA-Z0-9]/g, "_");

  useEffect(() => {
    return observeScrollReveals(0.06);
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* =================================================================== */}
      {/* 1. FLOATING FROSTED GLASS PILL NAVBAR                               */}
      {/* =================================================================== */}
      <FloatingHeader
        items={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/service", active: true },
          { label: "Franchise", href: "/franchise" },
          { label: "About Us", href: "/about" },
          { label: "Contact", href: "/contact" },
        ]}
        ctaLabel="PARTNER WITH US"
        ctaHref="/franchise#apply"
      />

      <main>
      {/* =================================================================== */}
      {/* 2. HERO: CONCENTRIC KIRIGAMI PAPER FAN ARCHES ("What we do")        */}
      {/* =================================================================== */}
      <section className="relative bg-[#06283d] text-white pt-28 sm:pt-32 pb-0 overflow-hidden">
        {/* Radial Layered Kirigami Paper Fan Petals in Background */}
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        >
          <path
            d="M1440,0 L1440,600 L420,600 C540,360 800,120 1240,0 Z"
            fill="#0b3a55"
          />
          <path
            d="M1440,80 L1440,600 L640,600 C740,400 960,210 1320,80 Z"
            fill="#0086a8"
          />
          <path
            d="M1440,180 L1440,600 L860,600 C950,430 1120,290 1440,180 Z"
            fill="#00b4d8"
          />
        </svg>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Open Typography Field (Zero Boxes) */}
            <div className="lg:col-span-7 space-y-6 reveal-left">
              {/* Slanted Hand-Cut Forward Arrow Ribbon Eyebrow */}
              <div
                className="inline-block bg-[#0086a8] text-white font-sans font-black text-[11px] sm:text-xs uppercase tracking-[0.2em] px-6 py-2 shadow-lg"
                style={{
                  clipPath: "polygon(0 0, 96% 0, 100% 50%, 96% 100%, 0 100%, 2% 50%)",
                }}
              >
                {service.heroEyebrow}
              </div>

              <h1 className="font-montserrat font-extrabold tracking-tight text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-white">
                {service.heroTitleMain}{" "}
                <span className="text-white block sm:inline">
                  {service.heroTitleHighlight}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 text-justify">
                {service.heroDescription}
              </p>

              {/* Open Unboxed Quick Jump Anchors */}
              <div className="pt-5 flex flex-col gap-2.5 border-t border-white/20 max-w-xl">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                  <a
                    href="#standard-station"
                    className="text-xs font-sans font-bold uppercase tracking-wider text-white hover:text-[#7ee3ce] transition-colors"
                  >
                    ↓ Fast Charging and Ultra Fast Charging
                  </a>
                  <a
                    href="#how-it-works"
                    className="text-xs font-sans font-bold uppercase tracking-wider text-white/80 hover:text-[#7ee3ce] transition-colors"
                  >
                    ↓ How Charging Works
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                  <a
                    href="#services-list"
                    className="text-xs font-sans font-bold uppercase tracking-wider text-white/80 hover:text-[#7ee3ce] transition-colors"
                  >
                    ↓ 6 Core Services
                  </a>
                  <a
                    href="#station-formats"
                    className="text-xs font-sans font-bold uppercase tracking-wider text-white/80 hover:text-[#7ee3ce] transition-colors"
                  >
                    ↓ {STATION_FORMATS.length} Station Formats
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Kirigami Arch Photo Mask + Charger Silhouette Diorama */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end reveal-tilt-right fade-delay-1">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] h-[380px] sm:h-[430px]">
                <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
                  <defs>
                    <clipPath id={archClipId} clipPathUnits="objectBoundingBox">
                      <path d={FAN_ARCH_CLIP} />
                    </clipPath>
                  </defs>
                </svg>

                {/* Mint Offset Kirigami Fan Shadow Behind */}
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 bg-[#7ee3ce]/90 pointer-events-none"
                  style={{ clipPath: `url(#${archClipId})` }}
                />

                {/* Clipped Lifestyle Photo Backdrop */}
                <div
                  className="relative w-full h-full bg-[#00b4d8] overflow-hidden filter drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
                  style={{ clipPath: `url(#${archClipId})` }}
                >
                  <Image
                    src={service.heroBackdropImageUrl}
                    alt="EVION Public DC Fast Charging Station"
                    fill
                    sizes="(max-width: 768px) 380px, 440px"
                    className="object-cover object-center opacity-85"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06283d]/70 via-transparent to-transparent" />
                </div>

                {/* Overlapping Free-Cut 120kW Charger Silhouette Peeking Over Foreground */}
                <div className="absolute -bottom-6 -left-6 sm:-left-10 w-36 sm:w-44 h-48 sm:h-56 pointer-events-none z-20 animate-float-gentle">
                  <Image
                    src={service.heroChargerImageUrl}
                    alt="EVION 30-120 kW DC Fast Charger"
                    fill
                    sizes="180px"
                    className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Normal Authentic Torn Paper Edge Transition into Folded Accordion Services Sheet */}
        <div className="w-full leading-none -mb-6 sm:-mb-9 pointer-events-none relative z-10">
          <TornPaperEdge fillColor="#7ee3ce" heightClass="h-10 sm:h-14" />
        </div>
        <div className="w-full leading-none -mb-[1px] pointer-events-none relative z-20">
          <TornPaperEdge fillColor="#ffffff" flipX={true} heightClass="h-10 sm:h-16" />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. CORE SERVICES: ORIGAMI ACCORDION PLEAT FOLDS + SCALLOP MEDALLIONS*/}
      {/*    (Zero Boxes, Zero Card Borders — Pure Folded Paper Sheet)        */}
      {/* =================================================================== */}
      <section
        id="services-list"
        className="relative py-16 sm:py-24 overflow-hidden"
        style={{
          background:
            "repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 240px, #f7fbfd 240px, #f2f8fb 280px, #eaf4f8 300px, #f7fbfd 320px, #ffffff 560px)",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Open Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b-2 border-neutral-300/75 reveal-left">
            <div>
              <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
                {service.servicesEyebrow}
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-neutral-800 mt-1">
                {service.servicesHeading}
              </h2>
            </div>
            <p className="text-sm sm:text-base font-sans text-neutral-500 max-w-sm mx-auto md:mx-0">
              {service.servicesSubtitle}
            </p>
          </div>

          {/* 6 Open Unboxed Editorial Streams with Double-Circle Sticker Icon Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-12 sm:gap-y-16 pt-12 sm:pt-16">
            {SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICON_MAP[svc.icon] || Zap;
              return (
                <div
                  key={svc.num}
                  className={`group flex items-start gap-6 sm:gap-8 ${
                    idx % 2 === 0 ? "reveal-left" : "reveal-right"
                  } ${idx % 2 === 1 ? "md:translate-y-6" : ""}`}
                >
                  {/* Layered Double-Circle Outlined Sticker Badge (EVION Brand Palette) */}
                  <div className="relative shrink-0 w-[74px] h-[72px] sm:w-[84px] sm:h-[82px] mt-0.5">
                    <div className="absolute bottom-0 right-0 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full border-[2.5px] border-[#052436] bg-[#052436]" />
                    <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full border-[2.5px] border-[#052436] bg-[#00b4d8] flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                      <Icon
                        className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                        strokeWidth={2.4}
                        fill={svc.solidIcon ? "currentColor" : "none"}
                      />
                    </div>
                  </div>

                  {/* Open Flowing Copy Directly on Folded Paper Sheet */}
                  <div className="flex-1 space-y-2 border-b border-dashed border-neutral-300/85 pb-8">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-neutral-800 leading-tight">
                        {svc.title}
                      </h3>
                      <span className="font-display font-black text-2xl sm:text-3xl text-neutral-300 select-none shrink-0 leading-none">
                        {svc.num}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {svc.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Normal Authentic Torn Paper Edge Transition into Site Classes */}
      <div className="w-full bg-white leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#eef7fa" flipX={true} heightClass="h-10 sm:h-14" />
      </div>

      {/* =================================================================== */}
      {/* 4. STATION FORMATS (4 SITE CLASSES — PENNANTS & OPEN TIMELINE LANES)*/}
      {/* =================================================================== */}
      <section
        id="station-formats"
        className="bg-[#eef7fa] py-16 sm:py-24 relative overflow-hidden"
      >
        {/* Subtle Paper-Cut Skyline Silhouette Across Top Background */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-24 sm:h-36 opacity-[0.07] pointer-events-none text-[#06283d]"
          aria-hidden="true"
        >
          <path
            d="M0,160 L0,110 L90,110 L90,65 L210,65 L210,110 L310,110 L310,80 L450,80 L450,115 L560,115 L560,38 L700,38 L700,115 L840,115 L840,55 L980,55 L980,105 L1120,105 L1120,45 L1290,45 L1290,110 L1440,110 L1440,160 Z"
            fill="currentColor"
          />
        </svg>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 reveal-zoom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
                {service.formatsEyebrow}
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-neutral-800 mt-1">
                {service.formatsHeading}
              </h2>
            </div>

            {/* Interactive Cut-Paper Filter Pennants (Not Boxes!) */}
            <div className="flex flex-wrap items-center gap-3">
              {STATION_FORMATS.map((fmt) => {
                const active = activeFormat === fmt.cls;
                return (
                  <button
                    key={fmt.cls}
                    type="button"
                    onClick={() => setActiveFormat(fmt.cls)}
                    className={`pl-5 pr-6 py-2 font-display font-black text-sm uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${active ? "scale-105 shadow-lg" : "opacity-65 hover:opacity-100"
                      }`}
                    style={{
                      backgroundColor: active ? fmt.pennantColor : "#ffffff",
                      color: active ? fmt.pennantText : "#06283d",
                      clipPath: "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%, 6% 50%)",
                    }}
                  >
                    {fmt.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Unboxed Editorial Rows (Divided ONLY by Hairline Ink Rules) */}
          <div className="divide-y divide-neutral-300/80 border-y-2 border-neutral-300/80">
            {STATION_FORMATS.map((fmt) => {
              const isSelected = activeFormat === fmt.cls;
              return (
                <div
                  key={fmt.cls}
                  onMouseEnter={() => setActiveFormat(fmt.cls)}
                  onClick={() => setActiveFormat(fmt.cls)}
                  className={`py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center transition-all duration-300 cursor-pointer ${isSelected ? "pl-3 sm:pl-5" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Format Name in Hand-Cut Paper Arrow Pennant */}
                  <div className="lg:col-span-4 flex items-center">
                    <h3
                      className="inline-flex items-center justify-center pl-5 pr-9 py-2.5 font-display font-black text-xl sm:text-2xl uppercase tracking-tight shadow-md transition-transform whitespace-nowrap"
                      style={{
                        backgroundColor: fmt.pennantColor,
                        color: fmt.pennantText,
                        clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)",
                      }}
                    >
                      {fmt.name}
                    </h3>
                  </div>

                  {/* Where */}
                  <div className="lg:col-span-4">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#0086a8] block">
                      Where
                    </span>
                    <p className="text-sm sm:text-base font-normal text-neutral-700 mt-0.5">
                      {fmt.where}
                    </p>
                  </div>

                  {/* What it offers */}
                  <div className="lg:col-span-4">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-neutral-400 block">
                      What it offers
                    </span>
                    <p className="text-sm sm:text-base font-normal text-neutral-700 mt-0.5">
                      {fmt.offers}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Normal Authentic Torn Paper Edge Transition into Blueprint Section */}
      <div className="w-full bg-[#eef7fa] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#06283d" heightClass="h-10 sm:h-16" />
      </div>

      {/* =================================================================== */}
      {/* 5. STANDARD STATION SPEC (EXPLODED OPEN BLUEPRINT — NO SPEC BOX!)   */}
      {/* =================================================================== */}
      <section
        id="standard-station"
        className="bg-[#06283d] text-white py-16 sm:py-24 relative overflow-hidden"
      >
        {/* Subtle Diagonal Engineering Paper Fold Lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            background:
              "linear-gradient(125deg, transparent 38%, rgba(126,227,206,0.18) 40%, rgba(255,255,255,0.25) 40.5%, transparent 43%)",
          }}
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Balanced Two-Tier Blueprint Flanking Free-Floating Charger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left Side: Fast Charging */}
            <div className="lg:col-span-4 order-2 lg:order-1 reveal-left">
              <div className="flex flex-col items-start lg:items-end mb-5">
                {service.hardware.fastSpecTag && (
                  <span className="text-[11px] font-sans font-bold uppercase tracking-[0.22em] text-[#7ee3ce] mb-2">
                    {service.hardware.fastSpecTag}
                  </span>
                )}
                <span
                  className="inline-block bg-[#7ee3ce] text-[#06283d] font-display font-black text-xl sm:text-2xl uppercase tracking-wider px-5 py-1.5 shadow-md"
                  style={{
                    clipPath: "polygon(0 0, 95% 0, 100% 100%, 0 100%)",
                  }}
                >
                  {service.hardware.fastTitle}
                </span>
              </div>

              <div className="divide-y divide-dashed divide-[#7ee3ce]/25 border-y border-dashed border-[#7ee3ce]/25">
                {FAST_CHARGING_SPECS.map((spec, idx) => (
                  <div
                    key={spec}
                    className="py-3 flex items-center justify-between lg:justify-end gap-3.5 group"
                  >
                    <p className="font-montserrat font-bold text-sm sm:text-base text-white leading-snug lg:text-right group-hover:text-[#7ee3ce] transition-colors">
                      {spec}
                    </p>
                    <span className="font-sans text-[11px] font-black text-[#7ee3ce]/85 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Free-Floating Charger Cutout */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center justify-center relative py-2 reveal-zoom">
              {/* Soft Paper-Cut Radial Halo Behind Charger (Circular Cutout) */}
              <div
                className="w-60 h-60 sm:w-72 sm:h-72 bg-[#00b4d8]/25 absolute pointer-events-none"
                style={{ clipPath: TORN_DISC_CLIP }}
              />
              <div className="relative w-52 sm:w-64 h-72 sm:h-[340px] z-10 animate-float-gentle">
                <Image
                  src={service.hardware.chargerImageUrl}
                  alt="EVION Fast & Ultra Fast DC Charger Station"
                  fill
                  sizes="280px"
                  className="object-contain drop-shadow-[0_26px_45px_rgba(0,0,0,0.55)]"
                />
              </div>
              <span className="mt-3 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#7ee3ce]">
                {service.hardware.seriesCaption}
              </span>
            </div>

            {/* Right Side: Ultra Fast Charging */}
            <div className="lg:col-span-4 order-3 reveal-right fade-delay-1">
              <div className="flex flex-col items-start mb-5">
                {service.hardware.ultraSpecTag && (
                  <span className="text-[11px] font-sans font-bold uppercase tracking-[0.22em] text-[#00b4d8] mb-2">
                    {service.hardware.ultraSpecTag}
                  </span>
                )}
                <span
                  className="inline-block bg-[#00b4d8] text-white font-display font-black text-xl sm:text-2xl uppercase tracking-wider px-5 py-1.5 shadow-md"
                  style={{
                    clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
                  }}
                >
                  {service.hardware.ultraTitle}
                </span>
              </div>

              <div className="divide-y divide-dashed divide-[#7ee3ce]/25 border-y border-dashed border-[#7ee3ce]/25">
                {ULTRA_FAST_CHARGING_SPECS.map((spec, idx) => (
                  <div
                    key={spec}
                    className="py-3 flex items-center gap-3.5 group"
                  >
                    <span className="font-sans text-[11px] font-black text-[#00b4d8] shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="font-montserrat font-bold text-sm sm:text-base text-white leading-snug group-hover:text-[#7ee3ce] transition-colors">
                      {spec}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Normal Authentic Torn Paper Edge Transition into Light Mint Sheet */}
      <div className="w-full bg-[#06283d] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#7ee3ce" flipX={true} heightClass="h-10 sm:h-16" />
      </div>

      {/* =================================================================== */}
      {/* 6. HOW CHARGING WORKS (4 STEPS) & ACCEPTED CONNECTORS               */}
      {/*    (Ascending Diagonal Step-Path + Torn Discs — Zero Boxes!)        */}
      {/* =================================================================== */}
      <section
        id="how-it-works"
        className="bg-[#7ee3ce] text-[#06283d] py-16 sm:py-24 relative overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-2xl mx-auto md:mx-0 mb-14 sm:mb-16 reveal-left">
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#06283d]/75 block">
              {service.howItWorks.eyebrow}
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#06283d] mt-1">
              {service.howItWorks.heading}
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#06283d]/80 mt-2">
              {service.howItWorks.subtitle}
            </p>
          </div>

          {/* 4-Step Diagonal Stepped Trajectory (No Boxes!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative">
            {CHARGING_STEPS.map((s, idx) => {
              const Icon = STEP_ICON_MAP[s.icon] || MapPin;
              const stepReveal =
                idx === 0
                  ? "reveal-tilt"
                  : idx === 1
                    ? "reveal-zoom fade-delay-1"
                    : idx === 2
                      ? "reveal-tilt-right fade-delay-2"
                      : "reveal-zoom fade-delay-3";
              return (
                <div
                  key={s.step}
                  className={`flex flex-col items-start ${stepReveal} ${idx === 1
                    ? "lg:mt-8"
                    : idx === 2
                      ? "lg:mt-16"
                      : idx === 3
                        ? "lg:mt-24"
                        : ""
                    }`}
                >
                  {/* Rough Torn Circular Disc (Zero Rectangular Card) */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="drop-shadow-[0_10px_18px_rgba(6,40,61,0.20)]">
                      <div
                        className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
                        style={{
                          backgroundColor: s.discBg,
                          color: s.discInk,
                          clipPath: TORN_DISC_CLIP,
                        }}
                      >
                        <span className="font-display font-black text-3xl sm:text-4xl leading-none">
                          {s.step}
                        </span>
                      </div>
                    </div>
                    <Icon className="w-6 h-6 text-[#06283d]" />
                  </div>

                  {/* Open Step Copy */}
                  <div className="border-t-2 border-[#06283d]/25 pt-4 w-full">
                    <p className="font-montserrat font-extrabold text-xl sm:text-2xl leading-snug text-[#06283d]">
                      {s.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Perforated Open Strip: Accepted Connectors & Payment Methods */}
          <div className="mt-16 sm:mt-24 pt-8 border-t-2 border-dashed border-[#06283d]/30 flex flex-col md:flex-row md:items-center justify-between gap-6 reveal-left">
            <div>
              <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#06283d]/70 block">
                {service.howItWorks.paymentsEyebrow}
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d] mt-1">
                {service.howItWorks.paymentsHeading}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {/* EV Fast Connector */}
              <div className="inline-flex items-center gap-2 bg-white text-[#06283d] px-4 py-2.5 shadow-md font-sans font-extrabold text-xs sm:text-sm">
                <PlugZap className="w-4 h-4 text-[#00b4d8]" />
                <span>CCS2</span>
              </div>

              {/* Clean Tight UPI Badge */}
              <div
                className="inline-flex items-center bg-white px-4 py-2 shadow-md"
                aria-label="UPI"
              >
                <svg
                  viewBox="0 0 92 28"
                  className="h-5 sm:h-6 w-auto"
                  role="img"
                  aria-label="UPI"
                >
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
              </div>

              {/* Google Pay (GPay) */}
              <div className="inline-flex items-center gap-1.5 bg-white text-neutral-800 px-4 py-2.5 shadow-md font-sans font-extrabold text-xs sm:text-sm">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span>GPay</span>
              </div>

              {/* PhonePe */}
              <div className="inline-flex items-center gap-1.5 bg-white text-[#5f259f] px-4 py-2.5 shadow-md font-sans font-extrabold text-xs sm:text-sm">
                <span className="w-4 h-4 rounded-full bg-[#5f259f] text-white text-[10px] font-black flex items-center justify-center leading-none">
                  ₹
                </span>
                <span>PhonePe</span>
              </div>

              {/* Debit / Credit Cards */}
              <div className="inline-flex items-center gap-1.5 bg-white text-[#06283d] px-4 py-2.5 shadow-md font-sans font-extrabold text-xs sm:text-sm">
                <CreditCard className="w-4 h-4 text-[#00b4d8]" />
                <span>Cards</span>
              </div>
            </div>
          </div>

          {/* Open Call-to-Action Links */}
          <div className="mt-14 pt-8 border-t border-[#06283d]/15 flex flex-col sm:flex-row items-center justify-between gap-6 reveal-zoom">
            <Link
              href="/franchise"
              className="group inline-flex items-center gap-3 font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d] hover:text-white transition-colors"
            >
              <span className="border-b-4 border-[#06283d] group-hover:border-white pb-1 transition-colors">
                Partner &amp; Own a Station
              </span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>

            <Link href="/contact">
              <PaperCutBox
                as="span"
                fillColor="#06283d"
                className="px-7 py-3 text-white font-sans font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] cursor-pointer hover:brightness-110"
              >
                Talk to Our Team
              </PaperCutBox>
            </Link>
          </div>
        </div>
      </section>

      {/* Torn Paper Edge Transition into White Footer */}
      <div className="w-full bg-[#7ee3ce] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#ffffff" heightClass="h-10 sm:h-14" />
      </div>
      </main>

      {/* =================================================================== */}
      {/* 7. FOOTER                                                           */}
      {/* =================================================================== */}
      <SiteFooter />
    </div>
  );
}
