"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Smartphone,
  Send,
  CheckCircle2,
  Share2,
} from "lucide-react";
import TornPaperCard from "@/components/TornPaperCard";
import TornPaperEdge from "@/components/TornPaperEdge";
import PaperCutBox from "@/components/PaperCutBox";
import FloatingHeader from "@/components/FloatingHeader";
import SocialIcon, { SocialCode, withFacebookSocial } from "@/components/SocialIcon";
import StoreBadges from "@/components/StoreBadges";
import SiteFooter from "@/components/SiteFooter";
import { useSiteContent } from "@/components/SiteContentProvider";
import { useCookieConsent } from "@/components/CookieConsent";
import { observeScrollReveals } from "@/lib/scrollReveal";

export default function ContactPage() {
  const { content } = useSiteContent();
  const { allowMaps, savePreferences, consent } = useCookieConsent();
  const c = content.contact;
  const CONTACT_DETAILS = {
    phoneDisplay: c.phoneDisplay,
    phoneHref: c.phoneHref,
    whatsappDisplay: c.whatsappDisplay,
    whatsappHref: c.whatsappHref,
    emailDisplay: c.emailDisplay,
    emailHref: c.emailHref,
    officeCompany: c.officeCompany,
    officeAddress: c.officeAddress,
    officeNote: c.officeNote,
    mapEmbedUrl: c.mapEmbedUrl,
    mapLinkUrl: c.mapLinkUrl,
    supportAvailability: {
      title: c.supportTitle,
      detail: c.supportDetail,
    },
    socials: c.socials,
    appStores: c.appStores,
  };

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Franchise & Investment");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  useEffect(() => {
    return observeScrollReveals(0.08);
  }, []);

  const handlePlaceholderClick = (label: string) => {
    setPendingNotice(`${label} link coming soon.`);
    setTimeout(() => setPendingNotice(null), 3500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          phone: phone.trim(),
          summary: `${topic}: ${message.trim().slice(0, 90)}`,
          details: { topic, message: message.trim() },
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(data.error || "Could not send your message. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* 1. Floating Frosted Glass Pill Header */}
      <FloatingHeader
        items={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/service" },
          { label: "Franchise", href: "/franchise" },
          { label: "About Us", href: "/about" },
          { label: "Contact", href: "/contact", active: true },
        ]}
        ctaLabel="PARTNER WITH US"
        ctaHref="/franchise#apply"
      />

      {/* 2. Hero Band */}
      <section className="relative bg-[#00b4d8] text-white pt-28 sm:pt-32 pb-8 sm:pb-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3 reveal-left">
              <div
                className="inline-block bg-[#06283d]/80 text-white font-sans font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] px-5 py-2 shadow-md"
                style={{
                  clipPath: "polygon(0 0, 96% 0, 100% 50%, 96% 100%, 0 100%, 2% 50%)",
                }}
              >
                {c.heroEyebrow}
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95]">
                {c.heroTitleMain}{" "}
                <span className="text-white block sm:inline">
                  {c.heroTitleHighlight}
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 divide-x divide-white/25 border-y border-white/25 py-3 reveal-right fade-delay-1">
              <div className="pr-4">
                <div className="font-display font-black text-xl sm:text-2xl text-white">
                  {c.kpi1Value}
                </div>
                <div className="text-[11px] text-white/85 mt-0.5">
                  {c.kpi1Label}
                </div>
              </div>
              <div className="pl-4">
                <div className="font-display font-black text-xl sm:text-2xl text-white">
                  {c.kpi2Value}
                </div>
                <div className="text-[11px] text-white/85 mt-0.5">
                  {c.kpi2Label}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Torn Paper Edge Transition */}
      <div className="w-full bg-[#00b4d8] leading-none -mt-[1px] -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#f1f6fa" heightClass="h-8 sm:h-12" />
      </div>

      {/* Main Content Canvas */}
      <main className="bg-[#f1f6fa]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12 sm:space-y-16">
          {pendingNotice && (
            <div className="p-3 bg-white border-l-4 border-[#00b4d8] text-xs font-sans font-semibold text-neutral-700 shadow-xs">
              {pendingNotice}
            </div>
          )}

          {/* 3. Direct Contact Channels & Head Office Info (Unboxed Editorial Grid) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Phone, WhatsApp, Email, Address & Hours */}
            <div className="lg:col-span-6 space-y-8 reveal-left">
              <div>
                <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#00b4d8]">
                  {c.channelsEyebrow}
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-neutral-700 mt-1">
                  {c.channelsHeading}
                </h2>
                <p className="text-sm sm:text-base text-neutral-500 mt-1">
                  {c.channelsSubtext}
                </p>
              </div>

              <div className="divide-y divide-neutral-300/75 border-y border-neutral-300/75">
                {/* Phone */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400 block">
                        Phone / Helpline
                      </span>
                      <a
                        href={CONTACT_DETAILS.phoneHref}
                        className="text-sm sm:text-base font-bold text-neutral-800 hover:text-[#00b4d8] transition-colors"
                      >
                        {CONTACT_DETAILS.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400 block">
                        WhatsApp Support
                      </span>
                      <a
                        href={CONTACT_DETAILS.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-neutral-800 hover:text-emerald-600 transition-colors"
                      >
                        <span>{CONTACT_DETAILS.whatsappDisplay}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400 block">
                        Email
                      </span>
                      <a
                        href={CONTACT_DETAILS.emailHref}
                        className="text-sm sm:text-base font-bold text-neutral-800 hover:text-[#00b4d8] transition-colors"
                      >
                        {CONTACT_DETAILS.emailDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Head Office Address */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400 block">
                        Head Office Address
                      </span>
                      <p className="text-sm sm:text-base font-bold text-neutral-800">
                        {CONTACT_DETAILS.officeCompany}
                      </p>
                      <p className="text-sm sm:text-base text-neutral-600 mt-0.5">
                        {CONTACT_DETAILS.officeAddress}
                      </p>
                    </div>
                  </div>
                  {CONTACT_DETAILS.officeNote && (
                    <span className="text-[10px] font-sans text-neutral-400 shrink-0 mt-1">
                      {CONTACT_DETAILS.officeNote}
                    </span>
                  )}
                </div>

                {/* 24x7 Customer Support */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400 block">
                        Customer Support
                      </span>
                      <p className="text-sm sm:text-base font-bold text-neutral-800">
                        {CONTACT_DETAILS.supportAvailability.title}
                      </p>
                      <p className="text-sm sm:text-base text-neutral-600 mt-0.5">
                        {CONTACT_DETAILS.supportAvailability.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links & EVION App Store Links (Unboxed Horizontal Strips) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                {/* Social Links */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
                      <Share2 className="w-3.5 h-3.5 text-[#00b4d8]" />
                      Social Links
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {withFacebookSocial(CONTACT_DETAILS.socials).map((s) =>
                      s.href.startsWith("http") ? (
                        <a
                          key={s.code}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.name}
                          title={s.name}
                          className="w-10 h-10 rounded-full bg-white border border-[#00b4d8]/55 text-[#00b4d8] flex items-center justify-center shadow-xs hover:bg-[#00b4d8] hover:text-white hover:border-[#00b4d8] hover:-translate-y-0.5 transition-all"
                        >
                          <SocialIcon code={s.code as SocialCode} className="w-[18px] h-[18px]" />
                        </a>
                      ) : (
                        <button
                          key={s.code}
                          type="button"
                          onClick={() => handlePlaceholderClick(s.name)}
                          aria-label={s.name}
                          title={`${s.name} (${s.status})`}
                          className="w-10 h-10 rounded-full bg-white border border-[#00b4d8]/55 text-[#00b4d8] flex items-center justify-center shadow-xs hover:bg-[#00b4d8] hover:text-white hover:border-[#00b4d8] hover:-translate-y-0.5 transition-all cursor-pointer"
                        >
                          <SocialIcon code={s.code as SocialCode} className="w-[18px] h-[18px]" />
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* App Store Links */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
                      <Smartphone className="w-3.5 h-3.5 text-[#00b4d8]" />
                      EVION App
                    </span>
                  </div>
                  <StoreBadges
                    stores={CONTACT_DETAILS.appStores}
                    tone="black"
                    onStoreClick={(storeName) => handlePlaceholderClick(`EVION ${storeName}`)}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Head Office Map + Quick Message Papercut Card */}
            <div className="lg:col-span-6 space-y-6 reveal-right fade-delay-1">
              {/* Head Office Map in Torn Paper Card */}
              <TornPaperCard
                variant={2}
                borderPadding="p-2"
                outerBgClassName="bg-white"
                innerBgClassName="bg-neutral-100"
                shadowClassName="drop-shadow-[0_12px_24px_rgba(0,0,0,0.10)]"
              >
                <div className="relative">
                  {allowMaps ? (
                    <iframe
                      src={CONTACT_DETAILS.mapEmbedUrl}
                      title="EVION Head Office Map"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-64 sm:h-72 border-0"
                    />
                  ) : (
                    <div className="w-full h-64 sm:h-72 flex flex-col items-center justify-center p-6 text-center space-y-3 bg-[#e6eff5] text-[#06283d]">
                      <MapPin className="w-7 h-7 text-[#00b4d8]" />
                      <div className="font-display font-black text-lg uppercase">
                        Head Office Map Paused
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          savePreferences({
                            functional: consent?.functional ?? true,
                            maps: true,
                          })
                        }
                        className="px-4 py-2 bg-[#00b4d8] hover:bg-[#06283d] text-white font-display font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        Allow Google Maps Embeds
                      </button>
                    </div>
                  )}
                  <div className="bg-white px-4 py-2.5 border-t border-neutral-200 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-neutral-700 truncate">
                      {CONTACT_DETAILS.officeAddress}
                    </span>
                    <a
                      href={CONTACT_DETAILS.mapLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display font-black uppercase text-[#0077b6] hover:text-[#00b4d8] shrink-0"
                    >
                      <span>Open Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </TornPaperCard>

              {/* Compact Quick Message Box */}
              <TornPaperCard
                variant={1}
                borderPadding="p-2"
                outerBgClassName="bg-[#00b4d8]"
                innerBgClassName="bg-white"
                shadowClassName="drop-shadow-[0_12px_26px_rgba(0,180,216,0.16)]"
              >
                <div className="p-5 sm:p-6">
                  {submitted ? (
                    <div className="py-6 text-center space-y-3">
                      <div className="w-11 h-11 bg-[#00b4d8] text-white flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-black text-xl uppercase text-neutral-800">
                        Message Received
                      </h3>
                      <p className="text-sm sm:text-base text-neutral-600 max-w-sm mx-auto text-justify">
                        Thank you, <strong>{name || "there"}</strong>. Our team will respond to your message about <strong>{topic}</strong> shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage("");
                        }}
                        className="text-xs font-bold text-[#00b4d8] hover:underline cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                        <h3 className="font-display font-black text-lg uppercase text-neutral-800">
                          Send a Quick Message
                        </h3>
                        <span className="text-[10px] font-sans text-neutral-400">
                          Response within 24 hrs
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Full Name *"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                        />
                        <input
                          type="tel"
                          required
                          placeholder="Phone / WhatsApp *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                        />
                      </div>

                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                      >
                        <option value="Franchise & Investment">Franchise &amp; Investment (FICO / FICO-JV / COCO)</option>
                        <option value="Host a Charger">Host a Charger at My Property</option>
                        <option value="Fleet & Corporate Charging">Fleet &amp; Corporate Charging</option>
                        <option value="Driver / App Support">Driver / App Support</option>
                      </select>

                      <textarea
                        rows={3}
                        required
                        placeholder="How can we help you? *"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                      />

                      {errorMsg && (
                        <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-3 py-2">
                          {errorMsg}
                        </p>
                      )}

                      <PaperCutBox
                        as="button"
                        fillColor="#00b4d8"
                        className={`w-full py-2.5 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider hover:brightness-105 ${
                          submitting ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>{submitting ? "SENDING..." : "SEND MESSAGE"}</span>
                          <Send className="w-3.5 h-3.5" />
                        </span>
                      </PaperCutBox>
                    </form>
                  )}
                </div>
              </TornPaperCard>
            </div>
          </section>
        </div>
      </main>

      {/* Torn Paper Edge Transition into White Footer */}
      <div className="w-full bg-[#f1f6fa] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#ffffff" heightClass="h-10 sm:h-14" />
      </div>

      <SiteFooter />
    </div>
  );
}
