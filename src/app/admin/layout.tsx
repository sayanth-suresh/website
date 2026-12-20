import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "EVION Admin Studio",
  description: "Protected administration portal for EVION.",
  referrer: "no-referrer",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-snippet": 0,
      "max-image-preview": "none",
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div data-admin-studio="true" className="min-h-screen bg-[#f1f6fa] text-neutral-800">
      {children}
    </div>
  );
}
