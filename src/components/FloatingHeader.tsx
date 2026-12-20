"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  Bot,
  Briefcase,
  Calculator,
  ClipboardList,
  Handshake,
  Home,
  Layers,
  Phone,
  Users,
} from "lucide-react";
import { useSiteContent } from "@/components/SiteContentProvider";

const EvionChatbot = dynamic(() => import("@/components/EvionChatbot"), {
  ssr: false,
});

export interface FloatingNavItem {
  label: string;
  href: string;
  active?: boolean;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Persist previous dock position across Next.js App Router route transitions
let prevMobileDockKey: string | null = null;
let prevMobileDockIndex: number | null = null;

interface FloatingHeaderProps {
  items: FloatingNavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export default function FloatingHeader({
  items,
}: FloatingHeaderProps) {
  const { content } = useSiteContent();
  const resolvedItems = items.map((item) => {
    const matched = content.navigation.items.find((nav) => nav.href === item.href);
    return matched ? { ...item, label: matched.label } : item;
  });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const raf = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 36);
    });

    const onScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      setScrolled(currentY > 36);

      if (currentY <= 40) {
        setHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 6) return;

      if (delta > 0 && currentY > 80) {
        setHidden(true);
      } else if (delta < 0) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isItemActive = (item: FloatingNavItem) => {
    if (activeAnchor && item.href.startsWith("#")) {
      return activeAnchor === item.href;
    }
    return Boolean(item.active);
  };

  const dockKey = resolvedItems.map((i) => i.href).join("|");
  const rawActiveIndex = resolvedItems.findIndex((item) => isItemActive(item));
  const activeIndex = rawActiveIndex >= 0 ? rawActiveIndex : 0;

  const [displayIndex, setDisplayIndex] = useState(activeIndex);
  const [animateSlider, setAnimateSlider] = useState(false);
  const hasMountedRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    let raf1 = 0;
    let raf2 = 0;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      const shouldSlideFromPrev =
        prevMobileDockKey === dockKey &&
        prevMobileDockIndex !== null &&
        prevMobileDockIndex !== activeIndex;

      if (shouldSlideFromPrev && prevMobileDockIndex !== null) {
        setAnimateSlider(false);
        setDisplayIndex(prevMobileDockIndex);
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setAnimateSlider(true);
            setDisplayIndex(activeIndex);
          });
        });
      } else {
        setAnimateSlider(false);
        setDisplayIndex(activeIndex);
        raf1 = requestAnimationFrame(() => {
          setAnimateSlider(true);
        });
      }

      prevMobileDockKey = dockKey;
      prevMobileDockIndex = activeIndex;
    } else {
      setAnimateSlider(true);
      setDisplayIndex(activeIndex);
      prevMobileDockKey = dockKey;
      prevMobileDockIndex = activeIndex;
    }

    return () => {
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [activeIndex, dockKey]);

  const renderMobileIcon = (item: FloatingNavItem, active: boolean) => {
    const stroke = active ? 2.2 : 1.9;
    if (item.href === "/") {
      return (
        <Home
          className="w-[18px] h-[18px]"
          strokeWidth={stroke}
          fill={active ? "currentColor" : "none"}
        />
      );
    }
    if (item.href === "/service") {
      return (
        <Briefcase
          className="w-[18px] h-[18px]"
          strokeWidth={stroke}
          fill={active ? "currentColor" : "none"}
        />
      );
    }
    if (item.href === "/about") {
      return <Users className="w-[18px] h-[18px]" strokeWidth={stroke} />;
    }
    if (item.href === "/franchise") {
      return <Handshake className="w-[18px] h-[18px]" strokeWidth={stroke} />;
    }
    if (item.href === "/contact") {
      return (
        <Phone
          className="w-[18px] h-[18px]"
          strokeWidth={stroke}
          fill={active ? "currentColor" : "none"}
        />
      );
    }
    if (item.href === "#models") {
      return <Layers className="w-[18px] h-[18px]" strokeWidth={stroke} />;
    }
    if (item.href === "#calculator") {
      return <Calculator className="w-[18px] h-[18px]" strokeWidth={stroke} />;
    }
    return <ClipboardList className="w-[18px] h-[18px]" strokeWidth={stroke} />;
  };

  const getMobileShortLabel = (item: FloatingNavItem) => {
    if (item.href === "#calculator") return "ROI Calc";
    if (item.href === "#steps") return "Steps";
    return item.label;
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-transparent pointer-events-none transition-transform duration-300 ease-in-out ${
          hidden && !chatOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4 relative">
          {/* Left: EVION Brand Logo */}
          <Link href="/" className="flex items-center group relative z-10 pointer-events-auto">
            <Image
              src={scrolled ? content.brand.logoDarkUrl : content.brand.logoWhiteUrl}
              alt="EVION"
              width={150}
              height={26}
              className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          {/* Center: Frosted Glass Pill Capsule (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#dbe4ee]/85 backdrop-blur-md p-1.5 shadow-[0_8px_24px_rgba(6,40,61,0.14)] border border-white/60 lg:absolute lg:left-1/2 lg:-translate-x-1/2 pointer-events-auto"
          >
            {resolvedItems.map((item) => {
              const active = isItemActive(item);
              const classes = `rounded-full px-4 lg:px-5 py-1.5 text-xs sm:text-sm whitespace-nowrap transition-all duration-200 ${
                active
                  ? "bg-white text-[#0066cc] font-bold shadow-xs"
                  : "text-[#0c2340] hover:text-[#0066cc] hover:bg-white/50 font-semibold"
              }`;

              if (item.href.startsWith("#")) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveAnchor(item.href)}
                    className={classes}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.label} href={item.href} className={classes}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Chatbot Trigger (Replaces Partner With Us button in Navbar) */}
          <div className="flex items-center gap-2.5 sm:gap-3 relative z-10 pointer-events-auto">
            <button
              type="button"
              onClick={() => setChatOpen((prev) => !prev)}
              aria-label="Open EVION Chatbot"
              aria-expanded={chatOpen}
              className={`relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full font-sans font-extrabold text-xs tracking-[0.12em] uppercase transition-all cursor-pointer shadow-md hover:scale-[1.03] active:scale-95 ${
                scrolled || chatOpen
                  ? "bg-[#00b4d8] hover:bg-[#0096b7] text-white"
                  : "bg-white hover:bg-[#f1f6fa] text-[#0c2340]"
              }`}
            >
              <Bot className="w-4 h-4 shrink-0" strokeWidth={2.3} />
              <span>{content.navigation.chatbotButtonLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* EVION Interactive Chatbot Drawer */}
      <EvionChatbot isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Mobile & Tablet Floating Bottom Pill Navbar (Frosted Glassmorphism with Sliding Pill) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className={`lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.25rem)] ${
          resolvedItems.length <= 4 ? "max-w-[296px]" : "max-w-[348px]"
        } rounded-full bg-neutral-600/75 backdrop-blur-2xl backdrop-saturate-150 border border-white/25 px-1 py-0.5 shadow-[0_12px_36px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(255,255,255,0.08)] overflow-hidden`}
      >
        {/* Subtle Specular Glass Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/15 via-white/[0.03] to-neutral-700/20"
        />

        <div
          className="relative grid w-full items-center"
          style={{ gridTemplateColumns: `repeat(${resolvedItems.length}, minmax(0, 1fr))` }}
        >
          {/* Smooth Sliding Frosted Active Capsule */}
          <div
            aria-hidden="true"
            style={{
              width: `${100 / Math.max(resolvedItems.length, 1)}%`,
              transform: `translateX(${displayIndex * 100}%)`,
            }}
            className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-white/25 border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_2px_8px_rgba(0,0,0,0.16)] ${
              animateSlider
                ? "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                : ""
            }`}
          />

          {resolvedItems.map((item, idx) => {
            const active = idx === displayIndex;
            const shortLabel = getMobileShortLabel(item);
            const pillClasses = `relative z-10 h-[44px] w-full min-w-0 rounded-full flex flex-col items-center justify-center gap-0.5 px-0.5 transition-all duration-300 ease-out active:scale-95 ${
              active ? "text-white scale-[1.04]" : "text-white/80 hover:text-white scale-100"
            }`;
            const content = (
              <>
                <span className="transition-transform duration-300 ease-out drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                  {renderMobileIcon(item, active)}
                </span>
                <span
                  className={`text-[9.5px] leading-none tracking-tight whitespace-nowrap transition-all duration-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] ${
                    active ? "font-bold text-white" : "font-medium text-white/85"
                  }`}
                >
                  {shortLabel}
                </span>
              </>
            );

            if (item.href.startsWith("#")) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  onClick={() => setActiveAnchor(item.href)}
                  className={pillClasses}
                >
                  {content}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className={pillClasses}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
