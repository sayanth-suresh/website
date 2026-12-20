"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Cookie, MapPin, ShieldCheck, SlidersHorizontal, X } from "lucide-react";

export interface CookiePreferences {
  essential: true;
  functional: boolean;
  maps: boolean;
  updatedAt: string;
}

interface CookieConsentContextValue {
  consent: CookiePreferences | null;
  ready: boolean;
  allowMaps: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (prefs: { functional: boolean; maps: boolean }) => void;
  openSettings: () => void;
}

const CONSENT_COOKIE_NAME = "evion_cookie_consent";
const CONSENT_STORAGE_KEY = "evion_cookie_consent_v1";
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

const DEFAULT_CONSENT: CookiePreferences = {
  essential: true,
  functional: true,
  maps: true,
  updatedAt: "",
};

const CookieConsentContext = createContext<CookieConsentContextValue>({
  consent: DEFAULT_CONSENT,
  ready: false,
  allowMaps: true,
  acceptAll: () => {},
  rejectOptional: () => {},
  savePreferences: () => {},
  openSettings: () => {},
});

function readStoredConsent(): CookiePreferences | null {
  if (typeof document === "undefined") return null;

  try {
    const cookieMatch = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));
    const rawCookie = cookieMatch
      ? decodeURIComponent(cookieMatch.split("=").slice(1).join("="))
      : null;
    const raw = rawCookie || window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    return {
      essential: true,
      functional: typeof parsed.functional === "boolean" ? parsed.functional : true,
      maps: typeof parsed.maps === "boolean" ? parsed.maps : true,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
    };
  } catch {
    return null;
  }
}

function persistConsent(prefs: CookiePreferences): void {
  if (typeof document === "undefined") return;
  const serialized = JSON.stringify(prefs);
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }
  const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
    serialized
  )}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
}

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<CookiePreferences | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draftFunctional, setDraftFunctional] = useState(true);
  const [draftMaps, setDraftMaps] = useState(true);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const existing = readStoredConsent();
      if (existing) {
        setConsent(existing);
        setDraftFunctional(existing.functional);
        setDraftMaps(existing.maps);
        setBannerDismissed(true);
      } else {
        setConsent(null);
        setBannerDismissed(false);
      }
      setReady(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const commit = useCallback((next: { functional: boolean; maps: boolean }) => {
    const prefs: CookiePreferences = {
      essential: true,
      functional: next.functional,
      maps: next.maps,
      updatedAt: new Date().toISOString(),
    };
    persistConsent(prefs);
    setConsent(prefs);
    setDraftFunctional(prefs.functional);
    setDraftMaps(prefs.maps);
    setBannerDismissed(true);
    setSettingsOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    commit({ functional: true, maps: true });
  }, [commit]);

  const rejectOptional = useCallback(() => {
    commit({ functional: false, maps: false });
  }, [commit]);

  const savePreferences = useCallback(
    (prefs: { functional: boolean; maps: boolean }) => {
      commit(prefs);
    },
    [commit]
  );

  const openSettings = useCallback(() => {
    const current = consent || DEFAULT_CONSENT;
    setDraftFunctional(current.functional);
    setDraftMaps(current.maps);
    setSettingsOpen(true);
  }, [consent]);

  // Allow maps until explicitly opted out so SSR/initial render never flashes broken maps;
  // once user rejects maps cookies, respect their preference immediately.
  const allowMaps = consent ? consent.maps : true;

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        ready,
        allowMaps,
        acceptAll,
        rejectOptional,
        savePreferences,
        openSettings,
      }}
    >
      {children}

      {/* Responsive Cookie Banner (Hidden on /admin) */}
      {ready && !isAdminRoute && !bannerDismissed && !settingsOpen && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-[76px] lg:bottom-5 left-3 right-3 sm:left-6 sm:right-6 z-[60] pointer-events-none"
        >
          <div className="max-w-[980px] mx-auto bg-[#06283d] text-white border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(6,40,61,0.45)] p-4 sm:p-6 pointer-events-auto">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00b4d8] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Cookie className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 leading-relaxed">
                  <div className="font-display font-black text-lg sm:text-xl uppercase tracking-wide text-white">
                    Cookies &amp; Privacy Setup
                  </div>
                  <p className="text-white text-sm sm:text-base leading-relaxed">
                    EVION uses essential security cookies, local hub preferences, and interactive
                    Google Maps embeds to power station discovery. Read our{" "}
                    <Link
                      href="/cookies-policy"
                      className="text-[#7ee3ce] font-bold underline hover:text-white transition-colors"
                    >
                      Cookies Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 shrink-0 justify-between sm:justify-end w-full lg:w-auto">
                <button
                  type="button"
                  onClick={openSettings}
                  className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span>Customize</span>
                </button>
                <button
                  type="button"
                  onClick={rejectOptional}
                  className="px-2.5 sm:px-3.5 py-2 rounded-xl border border-white/25 hover:bg-white/10 text-white/90 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#00b4d8] hover:bg-[#7ee3ce] hover:text-[#06283d] text-white font-display font-black text-[11px] sm:text-sm uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer shadow-md"
                >
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span>Accept All</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Preferences Modal */}
      {settingsOpen && !isAdminRoute && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Preferences"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white border border-neutral-200 rounded-3xl shadow-2xl overflow-hidden text-neutral-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#06283d] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Cookie className="w-5 h-5 text-[#7ee3ce]" />
                <h2 className="font-display font-black text-xl uppercase tracking-wide">
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close cookie settings"
                className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <p className="text-sm text-neutral-700 leading-relaxed">
                Choose which optional cookies EVION may use. Changes take effect immediately and can
                be updated anytime from the site footer or{" "}
                <Link
                  href="/cookies-policy"
                  onClick={() => setSettingsOpen(false)}
                  className="text-[#0077b6] font-bold underline"
                >
                  Cookies Policy
                </Link>
                .
              </p>

              {/* Essential */}
              <div className="p-4 rounded-2xl bg-[#f1f6fa] border border-neutral-200 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-sm text-[#06283d]">
                    <ShieldCheck className="w-4 h-4 text-[#00b4d8]" />
                    <span>Essential &amp; Security Cookies</span>
                  </div>
                  <p className="text-xs text-neutral-600">
                    Required for site security, CSRF protection, and saving your cookie choices.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#06283d] text-[#7ee3ce] text-[10px] font-black uppercase shrink-0">
                  Always On
                </span>
              </div>

              {/* Functional */}
              <label className="p-4 rounded-2xl bg-white border border-neutral-200 flex items-start justify-between gap-4 cursor-pointer hover:border-[#00b4d8] transition-colors">
                <div className="space-y-1">
                  <div className="font-bold text-sm text-[#06283d]">
                    Functional Preferences
                  </div>
                  <p className="text-xs text-neutral-600">
                    Remembers selected charging hub cities and interactive calculator inputs.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftFunctional}
                  onChange={(e) => setDraftFunctional(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#00b4d8] cursor-pointer shrink-0"
                />
              </label>

              {/* Maps */}
              <label className="p-4 rounded-2xl bg-white border border-neutral-200 flex items-start justify-between gap-4 cursor-pointer hover:border-[#00b4d8] transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-sm text-[#06283d]">
                    <MapPin className="w-4 h-4 text-[#00b4d8]" />
                    <span>Interactive Google Maps Embeds</span>
                  </div>
                  <p className="text-xs text-neutral-600">
                    Loads interactive station locator and head office maps from Google Maps.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftMaps}
                  onChange={(e) => setDraftMaps(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#00b4d8] cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={rejectOptional}
                className="px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-100 text-xs font-bold text-neutral-700 cursor-pointer"
              >
                Essential Only
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    savePreferences({ functional: draftFunctional, maps: draftMaps })
                  }
                  className="px-4 py-2 rounded-xl bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-4 py-2 rounded-xl bg-[#00b4d8] hover:bg-[#0096b7] text-white font-display font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent(): CookieConsentContextValue {
  return useContext(CookieConsentContext);
}

export function CookiePreferencesTrigger({ className = "" }: { className?: string }) {
  const { openSettings } = useCookieConsent();
  return (
    <button
      type="button"
      onClick={openSettings}
      className={`cursor-pointer ${className}`}
    >
      Cookie Settings
    </button>
  );
}
