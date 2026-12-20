"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#f1f6fa] flex items-center justify-center p-6 text-neutral-800">
      <div className="max-w-md w-full bg-white border border-neutral-200 rounded-3xl p-8 text-center space-y-5 shadow-xl">
        <span className="inline-block px-3 py-1 rounded-full bg-[#06283d] text-[#7ee3ce] font-sans font-black text-[11px] uppercase tracking-widest">
          EVION System Notice
        </span>
        <h1 className="font-display font-black text-3xl uppercase tracking-tight text-[#06283d]">
          Something went wrong
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          We hit a temporary issue loading this view. Please retry or return to the EVION homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00b4d8] hover:bg-[#0096b7] text-white font-display font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#06283d] hover:bg-neutral-800 text-white font-display font-black text-xs uppercase tracking-wider transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
