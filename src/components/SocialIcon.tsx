"use client";

import React, { useId } from "react";

export type SocialCode = "IG" | "FB" | "IN" | "X" | "YT";

export function withFacebookSocial<T extends { code: string }>(socials: T[]): T[] {
  if (socials.some((s) => s.code === "FB")) return socials;
  return [
    ...socials,
    {
      code: "FB",
      name: "Facebook",
      href: "https://www.facebook.com/people/Evion-charging/61597765143467/",
      status: "Evion Charging",
    } as unknown as T,
  ];
}

interface SocialIconProps {
  code: SocialCode;
  className?: string;
}

/**
 * Clean monochrome white cutout brand icons matching the circular badge style
 * for Instagram, LinkedIn, X, and YouTube.
 */
export default function SocialIcon({ code, className = "w-5 h-5" }: SocialIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "_");
  const igMaskId = `ig-mask-${uid}`;
  const fbMaskId = `fb-mask-${uid}`;
  const inMaskId = `in-mask-${uid}`;
  const ytMaskId = `yt-mask-${uid}`;

  if (code === "IG") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <mask id={igMaskId}>
            <rect width="24" height="24" fill="black" />
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="white" />
            <circle cx="12" cy="12" r="4.1" fill="none" stroke="black" strokeWidth="2.1" />
            <circle cx="17.1" cy="6.9" r="1.35" fill="black" />
          </mask>
        </defs>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5.5"
          fill="currentColor"
          mask={`url(#${igMaskId})`}
        />
      </svg>
    );
  }

  if (code === "FB") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <mask id={fbMaskId}>
            <rect width="24" height="24" fill="black" />
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="white" />
            <path
              fill="black"
              d="M15.4 13.5l.45-2.9h-2.78V8.72c0-.79.39-1.57 1.64-1.57h1.27V4.68s-1.15-.2-2.25-.2c-2.3 0-3.8 1.39-3.8 3.91v2.21H7.38v2.9h2.55v8h3.14v-8h2.33Z"
            />
          </mask>
        </defs>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5.5"
          fill="currentColor"
          mask={`url(#${fbMaskId})`}
        />
      </svg>
    );
  }

  if (code === "IN") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <mask id={inMaskId}>
            <rect width="24" height="24" fill="black" />
            <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="white" />
            <path
              fill="black"
              d="M8.35 10.35v6.9H6.05v-6.9h2.3Zm.15-2.4a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0ZM18.15 13.3v3.95h-2.3v-3.65c0-.9-.32-1.52-1.15-1.52-.62 0-1 .42-1.16.83-.06.14-.08.35-.08.55v3.79h-2.3s.03-6.15 0-6.9h2.3v.98c.31-.47.86-1.14 2.08-1.14 1.51 0 2.61.98 2.61 3.11Z"
            />
          </mask>
        </defs>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="2"
          fill="currentColor"
          mask={`url(#${inMaskId})`}
        />
      </svg>
    );
  }

  if (code === "X") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="currentColor"
          d="M17.73 4.2h2.65l-5.79 6.62 6.81 9h-5.34l-4.18-5.46-4.78 5.46H4.45l6.19-7.07L4.1 4.2h5.48l3.78 4.99 4.37-4.99Zm-.93 14.03h1.47L8.77 5.71H7.2l9.6 12.52Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <mask id={ytMaskId}>
          <rect width="24" height="24" fill="black" />
          <path
            fill="white"
            d="M21.1 7.65a2.45 2.45 0 0 0-1.72-1.73C17.85 5.5 12 5.5 12 5.5s-5.85 0-7.38.42A2.45 2.45 0 0 0 2.9 7.65C2.5 9.19 2.5 12 2.5 12s0 2.81.4 4.35a2.45 2.45 0 0 0 1.72 1.73c1.53.42 7.38.42 7.38.42s5.85 0 7.38-.42a2.45 2.45 0 0 0 1.72-1.73c.4-1.54.4-4.35.4-4.35s0-2.81-.4-4.35Z"
          />
          <polygon points="10.2,9.25 15.1,12 10.2,14.75" fill="black" />
        </mask>
      </defs>
      <rect width="24" height="24" fill="currentColor" mask={`url(#${ytMaskId})`} />
    </svg>
  );
}
