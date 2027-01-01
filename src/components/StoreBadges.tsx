"use client";

import React from "react";
import { AppStoreLinkConfig } from "@/lib/siteContentSchema";

interface StoreBadgesProps {
  stores?: AppStoreLinkConfig[];
  onStoreClick?: (storeName: string) => void;
  className?: string;
  tone?: "gray" | "black";
}

const DEFAULT_STORES: AppStoreLinkConfig[] = [
  {
    store: "Google Play",
    subtitle: "GET IT ON",
    href: "https://play.google.com/store/apps/details?id=com.namp.evion",
    status: "Live",
  },
  {
    store: "App Store",
    subtitle: "DOWNLOAD ON THE",
    href: "https://apps.apple.com/in/app/evion-charging/id6836651522",
    status: "Live",
  },
];

function GooglePlayIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.609 1.814L13.793 12 3.61 22.186A1.854 1.854 0 0 1 3 20.88V3.12c0-.528.225-.996.609-1.306z"
        fill="#00E676"
      />
      <path
        d="M17.18 8.613l-3.387 3.387 3.387 3.387 3.82-2.17a1.69 1.69 0 0 0 0-2.434l-3.82-2.17z"
        fill="#FFD600"
      />
      <path
        d="M13.793 12L3.609 1.814A1.85 1.85 0 0 1 4.887 1.5c.57 0 1.13.167 1.61.44l10.683 6.073-3.387 3.387z"
        fill="#00B0FF"
      />
      <path
        d="M13.793 12l3.387 3.387L6.497 21.46a2.825 2.825 0 0 1-1.61.44 1.85 1.85 0 0 1-1.278-.314L13.793 12z"
        fill="#FF3D00"
      />
    </svg>
  );
}

function AppleStoreIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 fill-white" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.71-.93 2.73 1 .08 2.02-.48 2.63-1.23z" />
    </svg>
  );
}

export default function StoreBadges({
  stores = DEFAULT_STORES,
  onStoreClick,
  className = "",
  tone = "gray",
}: StoreBadgesProps) {
  const badgeClasses =
    tone === "black"
      ? "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b0f14] border border-white/25 transition-colors shadow-md"
      : "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#525252] border border-white/30 transition-colors shadow-md";
  const isCentered = className.includes("justify-center");

  return (
    <div
      className={`flex flex-col gap-2 ${isCentered ? "items-center" : "items-start"
        } ${className}`}
    >
      <div
        className={`flex flex-wrap items-center gap-2.5 ${isCentered ? "justify-center" : "justify-start"
          }`}
      >
        {stores.map((item) => {
          const isApple = item.store.toLowerCase().includes("app");
          const resolvedHref =
            !item.href || !item.href.startsWith("http")
              ? isApple
                ? "https://apps.apple.com/in/app/evion-charging/id6836651522"
                : "https://play.google.com/store/apps/details?id=com.namp.evion"
              : item.href;
          const isLiveLink = Boolean(resolvedHref && resolvedHref.startsWith("http"));
          const eyebrow = isLiveLink
            ? isApple
              ? "DOWNLOAD ON THE"
              : "GET IT ON"
            : "COMING SOON ON";
          const content = (
            <>
              {isApple ? <AppleStoreIcon /> : <GooglePlayIcon />}
              <div className="text-left">
                <div
                  className={`text-[7px] uppercase tracking-wider font-semibold leading-none ${tone === "black" ? "text-neutral-400" : "text-neutral-200"
                    }`}
                >
                  {eyebrow}
                </div>
                <div className="text-[11px] font-bold text-white tracking-tight leading-tight">
                  {item.store}
                </div>
              </div>
            </>
          );

          if (isLiveLink) {
            return (
              <a
                key={item.store}
                href={resolvedHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${badgeClasses} hover:border-[#7ee3ce] cursor-pointer`}
              >
                {content}
              </a>
            );
          }

          if (onStoreClick) {
            return (
              <button
                key={item.store}
                type="button"
                onClick={() => onStoreClick(item.store)}
                className={`${badgeClasses} opacity-90 hover:border-[#7ee3ce] cursor-pointer`}
              >
                {content}
              </button>
            );
          }

          return (
            <div key={item.store} className={`${badgeClasses} opacity-90`}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
