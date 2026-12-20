"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  Zap,
  IndianRupee,
  Activity,
  PhoneCall,
  Utensils,
  ShoppingBag,
  BedDouble,
  ExternalLink,
  User,
} from "lucide-react";
import PaperCutBox from "@/components/PaperCutBox";
import FloatingHeader from "@/components/FloatingHeader";
import SiteFooter from "@/components/SiteFooter";
import { useSiteContent } from "@/components/SiteContentProvider";
import { observeScrollReveals } from "@/lib/scrollReveal";

/* -------------------------------------------------------------------------- */
/* High-Detail Multi-Layer Torn-Paper Horizon Contours & Cutout Silhouettes   */
/* (Zero Box-Model Design — Stacked Cardstock Strata with Pulp Deckle Fringe) */
/* -------------------------------------------------------------------------- */

function seededNoise(i: number, seed: number): number {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function buildDetailedTornWave(
  sweepFn: (t: number) => number,
  seed: number,
  steps = 220
): string {
  const pts: string[] = ["M0,110"];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = +(t * 1024).toFixed(1);
    const micro =
      (seededNoise(i, seed) - 0.5) * 7.5 +
      (seededNoise(i * 2, seed + 19) - 0.5) * 4.5 +
      Math.sin(t * Math.PI * 11 + seed) * 2.5;
    const y = Math.max(8, Math.min(92, sweepFn(t) + micro));
    pts.push(`L${x},${y.toFixed(1)}`);
  }
  pts.push("L1024,110 Z");
  return pts.join(" ");
}

const WAVE_CONTOURS = [
  // 0: Sweeping left-crest hand-torn horizon
  buildDetailedTornWave((t) => 42 - Math.sin(t * Math.PI * 1.35) * 16 + t * 14, 3),
  // 1: Asymmetric right-crest valley tear
  buildDetailedTornWave((t) => 56 - Math.pow(t, 1.4) * 26 + Math.sin(t * 9) * 5, 11),
  // 2: Double-ridge topographic torn sheet
  buildDetailedTornWave((t) => 40 + Math.sin(t * Math.PI * 2.2) * 13 + Math.cos(t * 13) * 3, 27),
  // 3: Steep left-to-right diagonal torn craft sheet
  buildDetailedTornWave((t) => 22 + t * 48 + Math.sin(t * 7) * 4, 41),
  // 4: Reverse steep right-to-left diagonal torn craft sheet
  buildDetailedTornWave((t) => 70 - t * 48 + Math.cos(t * 8) * 4, 59),
  // 5: Backing layer offset wave (distinct tear profile for dual-sheet stacks)
  buildDetailedTornWave((t) => 36 + Math.cos(t * Math.PI * 1.8) * 14 + t * 8, 73),
];

function OrganicPaperHorizon({
  fillColor,
  bgColor = "transparent",
  backingColor,
  variant = 0,
  heightClass = "h-16 sm:h-24 lg:h-28",
  className = "",
}: {
  fillColor: string;
  bgColor?: string;
  backingColor?: string;
  variant?: number;
  heightClass?: string;
  className?: string;
}) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9]/g, "_");
  const shadowFrontId = `horizon-front-${safeId}`;
  const shadowBackId = `horizon-back-${safeId}`;
  const frontPath = WAVE_CONTOURS[variant % WAVE_CONTOURS.length];
  const backPath = WAVE_CONTOURS[(variant + 5) % WAVE_CONTOURS.length];

  return (
    <div
      className={`w-full overflow-hidden leading-none relative pointer-events-none select-none ${className}`}
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1024 110"
        fill="none"
        preserveAspectRatio="none"
        className={`w-full ${heightClass} block`}
      >
        <defs>
          <filter id={shadowBackId} x="-4%" y="-45%" width="108%" height="190%">
            <feDropShadow
              dx="0"
              dy="-4"
              stdDeviation="4"
              floodColor="#06283d"
              floodOpacity="0.22"
            />
          </filter>
          <filter id={shadowFrontId} x="-4%" y="-45%" width="108%" height="190%">
            <feDropShadow
              dx="0"
              dy="-5"
              stdDeviation="4.5"
              floodColor="#06283d"
              floodOpacity="0.28"
            />
          </filter>
        </defs>

        {/* Optional Secondary Torn Cardstock Sheet Peeking Behind Primary Tear */}
        {backingColor && (
          <g transform="translate(0, -13)">
            <path
              d={backPath}
              fill={backingColor}
              filter={`url(#${shadowBackId})`}
            />
            <path
              d={backPath}
              fill="rgba(255, 255, 255, 0.82)"
              transform="translate(0, -1.8)"
            />
            <path d={backPath} fill={backingColor} />
          </g>
        )}

        {/* Ambient Cast Shadow Onto Sheet Behind */}
        <path
          d={frontPath}
          fill={fillColor}
          filter={`url(#${shadowFrontId})`}
        />

        {/* Exposed Fibrous Inner Paper Pulp Edge (Visible Over Dark & Light Sheets) */}
        <path
          d={frontPath}
          fill="rgba(198, 224, 236, 0.78)"
          transform="translate(0, -3.2)"
        />
        <path
          d={frontPath}
          fill="rgba(255, 255, 255, 0.96)"
          transform="translate(0, -2.0)"
        />
        <path
          d={frontPath}
          fill="rgba(255, 255, 255, 0.65)"
          transform="translate(0, -0.9)"
        />

        {/* Primary Foreground Paper Sheet */}
        <path d={frontPath} fill={fillColor} />
      </svg>
    </div>
  );
}

/* Organic Non-Box Hand-Torn Arch / Brush Silhouette Clip for Photography */
const TORN_ARCH_OUTER =
  "M 0.06,0.48 C 0.03,0.22 0.19,0.03 0.50,0.02 C 0.81,0.01 0.96,0.19 0.95,0.46 L 0.96,0.54 L 0.94,0.60 L 0.97,0.68 L 0.93,0.75 L 0.96,0.83 L 0.92,0.91 L 0.95,0.97 L 0.84,0.98 L 0.72,0.96 L 0.61,0.99 L 0.49,0.96 L 0.37,0.99 L 0.25,0.96 L 0.14,0.98 L 0.04,0.96 L 0.06,0.87 L 0.03,0.78 L 0.06,0.69 L 0.03,0.59 Z";

const TORN_ARCH_INNER =
  "M 0.08,0.48 C 0.05,0.24 0.20,0.05 0.50,0.04 C 0.80,0.03 0.94,0.21 0.93,0.46 L 0.94,0.54 L 0.92,0.60 L 0.95,0.68 L 0.91,0.75 L 0.94,0.83 L 0.90,0.90 L 0.93,0.95 L 0.84,0.96 L 0.72,0.94 L 0.61,0.97 L 0.49,0.94 L 0.37,0.97 L 0.25,0.94 L 0.14,0.96 L 0.06,0.94 L 0.08,0.87 L 0.05,0.78 L 0.08,0.69 L 0.05,0.59 Z";

/* Diagonal Cutout Diamond / Polygonal Shard for Hero Artwork */
const TORN_SHARD_OUTER =
  "M 0.05,0.12 L 0.19,0.08 L 0.34,0.05 L 0.51,0.02 L 0.69,0.05 L 0.86,0.02 L 0.97,0.08 L 0.95,0.25 L 0.98,0.44 L 0.94,0.63 L 0.97,0.81 L 0.88,0.94 L 0.71,0.97 L 0.54,0.94 L 0.36,0.98 L 0.18,0.93 L 0.04,0.88 L 0.02,0.69 L 0.05,0.51 L 0.02,0.31 Z";

const TORN_SHARD_INNER =
  "M 0.07,0.14 L 0.20,0.10 L 0.35,0.07 L 0.51,0.04 L 0.68,0.07 L 0.85,0.04 L 0.95,0.10 L 0.93,0.26 L 0.96,0.44 L 0.92,0.63 L 0.95,0.80 L 0.87,0.92 L 0.71,0.95 L 0.54,0.92 L 0.36,0.96 L 0.19,0.91 L 0.06,0.86 L 0.04,0.69 L 0.07,0.51 L 0.04,0.31 Z";

function TornSilhouetteCutout({
  children,
  variant = "arch",
  className = "",
  matColorClass = "bg-white",
}: {
  children: React.ReactNode;
  variant?: "arch" | "shard";
  className?: string;
  matColorClass?: string;
}) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9]/g, "_");
  const outerId = `sil-outer-${safeId}`;
  const innerId = `sil-inner-${safeId}`;
  const outerPath = variant === "arch" ? TORN_ARCH_OUTER : TORN_SHARD_OUTER;
  const innerPath = variant === "arch" ? TORN_ARCH_INNER : TORN_SHARD_INNER;

  return (
    <div
      className={`relative select-none filter drop-shadow-[0_24px_38px_rgba(6,40,61,0.28)] ${className}`}
    >
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={outerId} clipPathUnits="objectBoundingBox">
            <path d={outerPath} />
          </clipPath>
          <clipPath id={innerId} clipPathUnits="objectBoundingBox">
            <path d={innerPath} />
          </clipPath>
        </defs>
      </svg>
      <div
        className={`w-full h-full relative ${matColorClass}`}
        style={{ clipPath: `url(#${outerId})` }}
      >
        <div
          className="w-full h-full relative overflow-hidden bg-[#525252]"
          style={{ clipPath: `url(#${innerId})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Content Data (Strictly Grounded in User's Provided Content Brief Images)   */
/* -------------------------------------------------------------------------- */

const PROMISE_ICON_MAP = {
  MapPin,
  Zap,
  IndianRupee,
  Activity,
  PhoneCall,
};

export default function AboutPage() {
  const { content } = useSiteContent();
  const { about } = content;
  const AT_A_GLANCE_COUNTERS = about.atAGlance.counters.map((c, idx) => ({
    ...c,
    anim: idx % 2 === 0 ? "reveal-tilt" : "reveal-tilt-right",
  }));
  const STAND_FOR_PROMISES = about.standFor.promises;

  const [linkedInNotice, setLinkedInNotice] = useState(false);
  // Start at 1 so SSR, crawlers, and above-the-fold loads never display "0+"
  const [counterProgress, setCounterProgress] = useState(1);
  const counterSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return observeScrollReveals(0.06);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const node = counterSectionRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let started = false;

    const runCountAnimation = () => {
      if (started) return;
      started = true;
      const duration = 2000;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 2);
        setCounterProgress(eased);
        if (elapsed < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runCountAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      runCountAnimation();
    } else {
      observer.observe(node);
    }

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleLinkedInClick = () => {
    setLinkedInNotice(true);
    setTimeout(() => setLinkedInNotice(false), 3500);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* =================================================================== */}
      {/* 1. FLOATING FROSTED GLASS PILL NAVBAR                               */}
      {/* =================================================================== */}
      <FloatingHeader
        items={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/service" },
          { label: "Franchise", href: "/franchise" },
          { label: "About Us", href: "/about", active: true },
          { label: "Contact", href: "/contact" },
        ]}
        ctaLabel="PARTNER WITH US"
        ctaHref="/franchise#apply"
      />

      <main>
        {/* =================================================================== */}
        {/* 2. HERO: LAYERED PAPER DIORAMA HORIZON ("Who we are")               */}
        {/* =================================================================== */}
        <section className="relative bg-[#00b4d8] text-white pt-28 sm:pt-32 pb-0 overflow-hidden">
          {/* Stacked Background Paper Cut Waves & Kerala Cultural Texture */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute inset-0 opacity-25">
              <Image
                src="/images/kerala-cultural-overlay.png"
                alt="Kerala Corridor Motif"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            {/* Sculptural Layered Paper Ridge Silhouette Rising Behind Hero */}
            <svg
              viewBox="0 0 1440 420"
              preserveAspectRatio="none"
              className="absolute bottom-0 inset-x-0 w-full h-[55%] opacity-35"
              aria-hidden="true"
            >
              <path
                d="M0,420 L0,210 C220,110 460,290 740,170 C1020,50 1240,190 1440,120 L1440,420 Z"
                fill="#06283d"
              />
              <path
                d="M0,420 L0,290 C280,220 560,340 860,240 C1120,150 1280,260 1440,210 L1440,420 Z"
                fill="#0086a8"
              />
            </svg>
          </div>

          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 pb-10 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Open Typography Field (Zero Boxes) */}
              <div className="lg:col-span-7 space-y-6 reveal-left">
                {/* Hand-Cut Notched Paper Tape Eyebrow */}
                <div
                  className="inline-block bg-[#06283d]/80 text-white font-sans font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] px-5 py-2 shadow-md"
                  style={{
                    clipPath: "polygon(0 0, 96% 0, 100% 50%, 96% 100%, 0 100%, 2% 50%)",
                  }}
                >
                  {about.heroEyebrow}
                </div>

                <h1 className="font-montserrat font-extrabold tracking-tight text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-white drop-shadow-sm">
                  {about.heroTitleMain}{" "}
                  <span className="text-white block sm:inline">
                    {about.heroTitleHighlight}
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-white font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0 text-justify">
                  {about.heroDescription}
                </p>

                {/* Open Ruled Trajectory Marker (No Box) */}
                <div className="pt-2 flex flex-wrap items-start gap-6 sm:gap-9 border-t border-white/25 max-w-2xl">
                  <div className="pt-4">
                    <span className="font-display font-black text-2xl sm:text-3xl text-white block leading-none">
                      {about.heroStat1Value}
                    </span>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-white block mt-1">
                      {about.heroStat1Label}
                    </span>
                  </div>
                  <div className="pt-4">
                    <span className="font-display font-black text-2xl sm:text-3xl text-white block leading-none">
                      {about.heroStat3Value || "500 STATIONS"}
                    </span>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-white/85 block mt-1">
                      {about.heroStat3Label || "INDIA, YEAR 5 TARGET"}
                    </span>
                  </div>
                  <div className="pt-4">
                    <span className="font-display font-black text-2xl sm:text-3xl text-white block leading-none">
                      {about.heroStat2Value}
                    </span>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-white/85 block mt-1">
                      {about.heroStat2Label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Non-Rectangular Torn Paper Shard Diorama */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end reveal-tilt-right fade-delay-1">
                <div className="relative w-full max-w-[380px] sm:max-w-[430px]">
                  {/* Mint Decorative Offset Torn Layer Behind */}
                  <div
                    className="absolute -inset-3 translate-x-3 translate-y-4 bg-[#7ee3ce]/85 -rotate-2 pointer-events-none"
                    style={{
                      clipPath:
                        "polygon(4% 10%, 88% 2%, 98% 28%, 92% 94%, 14% 98%, 2% 66%)",
                    }}
                  />
                  <TornSilhouetteCutout
                    variant="shard"
                    className="w-full aspect-[4/5]"
                    matColorClass="bg-white"
                  >
                    <Image
                      src={about.heroImageUrl}
                      alt="EVION Fast-Charging Hub in Kerala"
                      fill
                      sizes="(max-width: 768px) 380px, 440px"
                      className="object-cover object-center"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06283d]/45 via-transparent to-transparent pointer-events-none" />
                  </TornSilhouetteCutout>

                  {/* Slanted Paper Bookmark Tag Peeking Over Cutout */}
                  <div
                    className="absolute -bottom-3 -left-3 sm:-left-6 bg-white text-[#06283d] px-6 py-2.5 shadow-xl -rotate-2 z-20"
                    style={{
                      clipPath: "polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)",
                    }}
                  >
                    <span className="font-display font-black text-sm sm:text-base uppercase tracking-wider block">
                      {about.heroBookmarkTag}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Layered Diagonal Torn Paper Horizon Transition into Cream Story Sheet */}
          <OrganicPaperHorizon
            fillColor="#7ee3ce"
            variant={2}
            heightClass="h-12 sm:h-16"
            className="-mb-7 sm:-mb-10 z-10"
          />
          <OrganicPaperHorizon
            fillColor="#ffffff"
            variant={0}
            heightClass="h-14 sm:h-20 lg:h-24"
            className="z-20 -mb-[1px]"
          />
        </section>

        {/* =================================================================== */}
        {/* 3. OUR STORY & FOUNDER SPOTLIGHT (Zero-Box Editorial Scrapbook)     */}
        {/* =================================================================== */}
        <section className="bg-white relative py-14 sm:py-20 lg:py-24 overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left: Organic Torn-Arch Silhouette for Founder Portrait (No Box!) */}
              <div className="lg:col-span-5 flex flex-col items-center lg:items-start reveal-tilt">
                <div className="relative w-full max-w-[330px] sm:max-w-[370px]">
                  {/* Secondary Pale Cyan Torn Arch Offset Behind */}
                  <div
                    className="absolute inset-0 -translate-x-4 translate-y-4 bg-[#d9f2f9] pointer-events-none"
                    style={{
                      clipPath:
                        "ellipse(47% 49% at 50% 51%)",
                    }}
                  />
                  <TornSilhouetteCutout
                    variant="arch"
                    className="w-full aspect-[3/4]"
                    matColorClass="bg-[#f1f6fa]"
                  >
                    <div className="w-full h-full bg-[#e6eff5] border-2 border-dashed border-[#00b4d8]/45 flex flex-col items-center justify-center gap-3 text-[#06283d]/60">
                      <div className="w-16 h-16 rounded-full bg-white/80 border border-[#00b4d8]/35 flex items-center justify-center shadow-xs">
                        <User className="w-7 h-7 text-[#00b4d8]" />
                      </div>
                      <span className="text-xs font-sans font-bold uppercase tracking-[0.18em]">
                        Founder Photo
                      </span>
                    </div>
                  </TornSilhouetteCutout>

                  {/* Slanted Paper Strip Nameplate Cutting Across Base */}
                  <div
                    className="relative -mt-8 mx-auto w-[92%] bg-[#06283d] text-white px-6 py-4 shadow-xl -rotate-1 z-20"
                    style={{
                      clipPath: "polygon(2% 0, 100% 3%, 98% 100%, 0 96%)",
                    }}
                  >
                    <div className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight leading-none text-white">
                      {about.founder.name}
                    </div>
                    <div className="text-xs font-sans uppercase tracking-widest text-[#7ee3ce] mt-1">
                      {about.founder.role}
                    </div>
                  </div>
                </div>

                {/* Photo & LinkedIn Metadata Directly on Paper (No Box) */}
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-sans text-neutral-500 pl-2">
                  {about.founder.photoNote && (
                    <>
                      <span>{about.founder.photoNote}</span>
                      <span>•</span>
                    </>
                  )}
                  {about.founder.linkedinHref ? (
                    <a
                      href={about.founder.linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#00b4d8] font-bold hover:underline"
                    >
                      <span>{about.founder.linkedinNote}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handleLinkedInClick}
                      className="inline-flex items-center gap-1 text-[#00b4d8] font-bold hover:underline cursor-pointer"
                    >
                      <span>{about.founder.linkedinNote}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {linkedInNotice && (
                  <p className="mt-2 pl-2 text-[11px] font-sans text-[#0086a8]">
                    Official LinkedIn profile link coming soon.
                  </p>
                )}
              </div>

              {/* Right: Our Story + Founder Line Open Editorial Flow */}
              <div className="lg:col-span-7 space-y-8 reveal-right fade-delay-1">
                <div className="space-y-4">
                  <span className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-[#00b4d8] block">
                    {about.founder.storyEyebrow}
                  </span>
                  <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-neutral-800">
                    {about.founder.storyHeadingMain}{" "}
                    <span className="text-[#00b4d8]">{about.founder.storyHeadingHighlight}</span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                  {about.founder.storyParagraph}
                </p>

                {/* Sculptural Open Pull Quote (Zero Box Borders — Paper Slash Accent Only) */}
                <div className="pt-4 relative pl-6 sm:pl-8 border-l-4 border-[#7ee3ce]">
                  <span
                    className="font-display font-black text-6xl text-[#00b4d8]/25 leading-none absolute -top-2 left-3 select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="font-montserrat font-extrabold text-xl sm:text-2xl lg:text-[1.65rem] text-neutral-800 leading-snug tracking-tight">
                    {about.founder.quote}
                  </blockquote>
                  <cite className="block not-italic text-xs font-sans font-bold uppercase tracking-widest text-neutral-500 mt-3">
                    {about.founder.quoteCite}
                  </cite>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Torn Horizon into Company Facts Paper Strip (Double-Sheet Tear) */}
        <OrganicPaperHorizon
          fillColor="#f1f6fa"
          bgColor="#ffffff"
          backingColor="#7ee3ce"
          variant={1}
          heightClass="h-16 sm:h-24"
          className="-mb-[1px]"
        />

        {/* =================================================================== */}
        {/* 4. COMPANY FACTS STRIP (Open Perforated Ledger — Zero Boxes)        */}
        {/* =================================================================== */}
        <section className="bg-[#f1f6fa] py-14 sm:py-20 relative overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 reveal-zoom">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b-2 border-neutral-300/80">
              <div>
                <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
                  {about.atAGlance.eyebrow}
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-neutral-800 mt-1">
                  {about.atAGlance.heading}
                </h2>
              </div>
              <p className="text-sm sm:text-base font-sans text-neutral-500">
                {about.atAGlance.subtitle}
              </p>
            </div>

            {/* Open 2x2 Mobile / 4-Column Desktop Animated Papercut Counter Grid (Zero Background Boxes) */}
            <div
              ref={counterSectionRef}
              className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-10 pt-8 sm:pt-12 items-stretch"
            >
              {AT_A_GLANCE_COUNTERS.map((item, idx) => {
                const currentValue = Math.max(
                  1,
                  Math.round(item.target * counterProgress)
                );
                return (
                  <div
                    key={item.label}
                    className={`px-2 sm:px-4 py-3 sm:py-4 flex flex-col items-center justify-center text-center gap-2.5 sm:gap-3.5 ${item.anim} fade-delay-${Math.min(4, idx + 1)}`}
                  >
                    <div className="font-display font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-none tabular-nums select-none text-[#06283d]">
                      {currentValue}
                      <span className="text-[#00b4d8]">{item.suffix}</span>
                    </div>

                    <div className="text-[11px] sm:text-sm font-sans font-bold uppercase tracking-wider text-neutral-600 leading-snug">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 5. MISSION, VISION & BRAND LINE (Diagonal Stacked Paper Planes)     */}
        {/* =================================================================== */}
        <section className="relative bg-[#f1f6fa] overflow-hidden">
          {/* Diagonal Paper Layer 1: Mission on Deep Cyan Paper Sheet */}
          <OrganicPaperHorizon
            fillColor="#00b4d8"
            bgColor="#f1f6fa"
            backingColor="#7ee3ce"
            variant={3}
            heightClass="h-16 sm:h-24 lg:h-28"
            className="-mb-[1px]"
          />
          <div className="bg-[#00b4d8] text-white py-14 sm:py-20 relative overflow-hidden">
            {/* Paper Fold Diagonal Crease Light */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                background:
                  "linear-gradient(122deg, transparent 44%, rgba(0,0,0,0.16) 46.5%, rgba(255,255,255,0.45) 47.5%, transparent 50%)",
              }}
            />
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 reveal-left">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                  <span className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-[#06283d] block mb-2">
                    {about.missionVision.eyebrow}
                  </span>
                  <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.88] text-white">
                    Our
                    <br />
                    Mission
                  </h2>
                </div>
                <div className="lg:col-span-8 lg:pt-4">
                  <p className="font-montserrat font-extrabold text-xl sm:text-3xl lg:text-[2.1rem] leading-snug text-white drop-shadow-xs max-w-4xl mx-auto text-left">
                    {about.missionVision.missionText}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Diagonal Paper Layer 2: Vision on Mint Paper Sheet */}
          <OrganicPaperHorizon
            fillColor="#7ee3ce"
            bgColor="#00b4d8"
            backingColor="#ffffff"
            variant={4}
            heightClass="h-16 sm:h-24 lg:h-28"
            className="-mb-[1px]"
          />
          <div className="bg-[#7ee3ce] text-[#06283d] py-14 sm:py-20 relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 reveal-right">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-9 order-2 lg:order-1">
                  <p className="font-montserrat font-extrabold text-xl sm:text-3xl lg:text-[2.1rem] leading-snug tracking-tight text-[#06283d] text-left max-w-4xl">
                    {about.missionVision.visionText}
                  </p>
                </div>
                <div className="lg:col-span-3 lg:text-right order-1 lg:order-2">
                  <span className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-[#06283d]/70 block mb-2">
                    {about.missionVision.visionEyebrow}
                  </span>
                  <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.88] text-[#06283d]">
                    Our
                    <br />
                    Vision
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Diagonal Paper Layer 3: Sculptural Brand Line Ridge */}
          <OrganicPaperHorizon
            fillColor="#06283d"
            bgColor="#7ee3ce"
            backingColor="#00b4d8"
            variant={0}
            heightClass="h-16 sm:h-24"
            className="-mb-[1px]"
          />
          <div className="bg-[#06283d] text-white py-14 sm:py-20 relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-8 text-center relative z-10 reveal-zoom">
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#7ee3ce] block mb-4">
                {about.missionVision.brandLineEyebrow}
              </span>
              <p className="font-montserrat font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-none">
                {about.missionVision.brandLineMain}{" "}
                <span className="text-[#7ee3ce]">{about.missionVision.brandLineHighlight}</span>
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 6. WHAT WE STAND FOR — 5 CASCADING TORN-PAPER WAVE STRATA           */}
        {/*    (Zero Cards, Zero Boxes — Pure Stacked Colored Paper Sheets)     */}
        {/* =================================================================== */}
        <section className="relative overflow-hidden bg-white">
          <OrganicPaperHorizon
            fillColor="#ffffff"
            bgColor="#06283d"
            backingColor="#7ee3ce"
            variant={2}
            heightClass="h-16 sm:h-24 lg:h-28"
            className="-mb-[1px]"
          />

          {/* Intro Heading Directly on White Sheet */}
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-8 sm:pb-12 reveal-left">
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
              {about.standFor.eyebrow}
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-neutral-800 mt-1">
              {about.standFor.heading}
            </h2>
            <div className="w-16 h-1.5 bg-[#00b4d8] mt-3 reveal-line" />
          </div>

          {/* 5 Layered Torn-Paper Strata Stacked Seamlessly */}
          <div>
            {STAND_FOR_PROMISES.map((item, idx) => {
              const Icon = PROMISE_ICON_MAP[item.icon] || MapPin;
              return (
                <div key={item.num} className="relative">
                  {idx > 0 && (
                    <OrganicPaperHorizon
                      fillColor={item.bgColor}
                      bgColor={item.prevBg}
                      backingColor={idx === 1 ? "#d9f2f9" : idx === 3 ? "#ffffff" : undefined}
                      variant={item.waveVariant}
                      heightClass="h-14 sm:h-20 lg:h-24"
                      className="-mb-[1px]"
                    />
                  )}
                  <div
                    style={{ backgroundColor: item.bgColor }}
                    className="py-10 sm:py-14 lg:py-16 relative overflow-hidden"
                  >
                    {/* Huge Cutout Watermark Numeral Anchored Directly in Paper Layer */}
                    <span
                      className={`font-display font-black text-[7rem] sm:text-[10rem] lg:text-[13rem] leading-none select-none pointer-events-none absolute top-1/2 -translate-y-1/2 ${item.alignRight
                        ? "left-4 sm:left-10"
                        : "right-4 sm:right-10"
                        } ${item.textDark ? "text-neutral-600/[0.08]" : "text-white/[0.12]"}`}
                      aria-hidden="true"
                    >
                      {item.num}
                    </span>

                    <div
                      className={`max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 ${item.alignRight ? "reveal-right" : "reveal-left"
                        }`}
                    >
                      <div
                        className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 ${item.alignRight
                          ? "md:flex-row-reverse md:text-right"
                          : "text-left"
                          }`}
                      >
                        {/* Unboxed Cutout Icon & Index */}
                        <div
                          className={`flex items-center gap-4 shrink-0 ${item.alignRight ? "md:flex-row-reverse" : ""
                            }`}
                        >
                          <span
                            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
                            style={{ color: item.accentColor }}
                          >
                            {item.num}
                          </span>
                          <span
                            className={`w-10 h-[2px] ${item.textDark ? "bg-neutral-400/60" : "bg-white/50"
                              }`}
                          />
                          <Icon
                            className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                            style={{ color: item.accentColor }}
                          />
                        </div>

                        {/* Open Typographic Promise Statement */}
                        <div className="flex-1 max-w-2xl w-full">
                          <h3
                            className={`font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-none ${item.alignRight ? "md:text-right" : "text-left"
                              } ${item.textDark ? "text-neutral-800" : "text-white"}`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`text-sm sm:text-base font-medium mt-2.5 leading-relaxed text-left ${item.alignRight ? "md:text-right" : ""
                              } ${item.textDark ? "text-neutral-600" : "text-white/95"}`}
                          >
                            {item.line}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 7. BANNER LINE: "Charge while you..." (3 Diagonal Paper Ribbons)    */}
        {/* =================================================================== */}
        <section className="relative bg-[#06283d] text-white overflow-hidden">
          <OrganicPaperHorizon
            fillColor="#06283d"
            bgColor="#00b4d8"
            backingColor="#7ee3ce"
            variant={1}
            heightClass="h-16 sm:h-24 lg:h-28"
            className="-mb-[1px]"
          />

          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-24 relative z-10 reveal-zoom">
            <span className="text-xs font-sans font-bold uppercase tracking-[0.22em] text-[#7ee3ce] block mb-8 text-center">
              {about.ribbons.eyebrow}
            </span>

            {/* Three Overlapping Slanted Paper-Cut Ribbons (No Rectangular Cards) */}
            <div className="space-y-4 sm:space-y-6 max-w-5xl mx-auto">
              <div
                className="bg-[#00b4d8] text-white px-7 sm:px-12 py-5 sm:py-7 shadow-xl -rotate-1 flex items-center justify-between gap-4"
                style={{
                  clipPath: "polygon(0 4%, 99% 0, 97% 100%, 2% 95%)",
                }}
              >
                <span className="font-montserrat font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight">
                  {about.ribbons.line1}
                </span>
                <Utensils className="w-7 h-7 sm:w-10 sm:h-10 text-[#7ee3ce] shrink-0" />
              </div>

              <div
                className="bg-[#7ee3ce] text-[#06283d] px-7 sm:px-12 py-5 sm:py-7 shadow-xl rotate-1 flex items-center justify-between gap-4"
                style={{
                  clipPath: "polygon(2% 0, 100% 5%, 98% 96%, 0 100%)",
                }}
              >
                <ShoppingBag className="w-7 h-7 sm:w-10 sm:h-10 text-[#06283d] shrink-0" />
                <span className="font-montserrat font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight text-right">
                  {about.ribbons.line2}
                </span>
              </div>

              <div
                className="bg-white text-[#06283d] px-7 sm:px-12 py-5 sm:py-7 shadow-xl -rotate-1 flex items-center justify-between gap-4"
                style={{
                  clipPath: "polygon(0 3%, 98% 0, 100% 96%, 1% 100%)",
                }}
              >
                <span className="font-montserrat font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight">
                  {about.ribbons.line3}
                </span>
                <BedDouble className="w-7 h-7 sm:w-10 sm:h-10 text-[#00b4d8] shrink-0" />
              </div>
            </div>

            {/* Open Call-to-Action Strip (Zero Container Box) */}
            <div className="pt-14 sm:pt-16 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
              <Link
                href="/franchise"
                className="group inline-flex items-center gap-3 font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white hover:text-[#7ee3ce] transition-colors"
              >
                <span className="border-b-4 border-[#00b4d8] group-hover:border-[#7ee3ce] pb-1 transition-colors">
                  Explore Franchise Models
                </span>
                <ArrowRight className="w-6 h-6 text-[#7ee3ce] group-hover:translate-x-2 transition-transform" />
              </Link>

              <Link href="/contact">
                <PaperCutBox
                  as="span"
                  fillColor="#00b4d8"
                  className="px-7 py-3 text-white font-sans font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] cursor-pointer hover:brightness-105"
                >
                  Talk to Our Team
                </PaperCutBox>
              </Link>
            </div>
          </div>

          {/* Multi-Layer Torn Paper Edge Transition into Footer */}
          <OrganicPaperHorizon
            fillColor="#ffffff"
            bgColor="#06283d"
            backingColor="#00b4d8"
            variant={3}
            heightClass="h-16 sm:h-24"
            className="-mb-[1px]"
          />
        </section>
      </main>

      {/* =================================================================== */}
      {/* 8. FOOTER                                                           */}
      {/* =================================================================== */}
      <SiteFooter />
    </div>
  );
}
