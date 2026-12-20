"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Phone } from "lucide-react";

export default function CallbackBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setSubmitted(true);
    }
  };

  return (
    <section ref={sectionRef} className="bg-[#121212] pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
      <div
        className={`max-w-[1360px] mx-auto bg-[#1c1c1e] rounded-3xl sm:rounded-[36px] p-8 sm:p-14 lg:p-16 border border-neutral-800 text-white transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${isInView
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-12 sm:translate-y-16 scale-[0.98]"
          }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-14">
          {/* Left Text */}
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Wish to know more about EVION ?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-400 font-light leading-relaxed">
              The best things about an EVION can&apos;t be put in words, or captured in images. We&apos;ll take up all your questions, just drop us your number. We&apos;ll call you.
            </p>
          </div>

          {/* Right: Phone Input Form (Exact Ather Style) */}
          <div className="shrink-0 w-full lg:w-auto">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-neutral-400">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    suppressHydrationWarning
                    className="w-full sm:w-64 pl-12 pr-4 py-3 bg-[#2c2c2e] border border-neutral-700 rounded-full text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  suppressHydrationWarning
                  className="px-6 py-3 rounded-full bg-white text-black hover:bg-neutral-200 font-bold text-xs sm:text-sm whitespace-nowrap transition-transform hover:scale-105 active:scale-95"
                >
                  Get a callback
                </button>
              </form>
            ) : (
              <div className="flex items-center space-x-2 text-[#00b4d8] font-semibold text-sm bg-[#242426] px-5 py-3 rounded-full border border-[#00b4d8]/40">
                <CheckCircle2 className="w-5 h-5 text-[#00b4d8]" />
                <span>Thank you! Our Kerala specialist will call you shortly.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

