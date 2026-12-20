"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#06283d] text-white flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-white text-neutral-800 rounded-3xl p-8 text-center space-y-4 shadow-2xl">
          <h1 className="text-2xl font-black uppercase text-[#06283d]">
            EVION Network Unavailable
          </h1>
          <p className="text-sm text-neutral-600">
            An unexpected error occurred. Refresh the page to continue.
          </p>
          <button
            type="button"
            onClick={reset}
            className="px-6 py-2.5 rounded-xl bg-[#00b4d8] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
