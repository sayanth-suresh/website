"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_SITE_CONTENT, SiteContent, deepMergeContent } from "@/lib/siteContentSchema";

interface SiteContentContextValue {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  refreshContent: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  setContent: () => {},
  refreshContent: async () => {},
});

export function SiteContentProvider({
  initialContent,
  children,
}: {
  initialContent: SiteContent;
  children: React.ReactNode;
}) {
  const [content, setContent] = useState<SiteContent>(
    deepMergeContent(DEFAULT_SITE_CONTENT, initialContent)
  );
  const [prevUpdatedAt, setPrevUpdatedAt] = useState(initialContent.updatedAt);

  if (initialContent.updatedAt !== prevUpdatedAt) {
    setPrevUpdatedAt(initialContent.updatedAt);
    setContent(deepMergeContent(DEFAULT_SITE_CONTENT, initialContent));
  }

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch("/api/site-content", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as Partial<SiteContent>;
      setContent(deepMergeContent(DEFAULT_SITE_CONTENT, data));
    } catch {
      // Keep existing content if network refresh fails
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.style.setProperty("--evion-primary", content.brand.primaryAccent);
    root.style.setProperty("--evion-navy", content.brand.deepNavy);
    root.style.setProperty("--evion-mint", content.brand.mintAccent);
    root.style.setProperty("--evion-surface", content.brand.lightSurface);
    root.style.setProperty("--evion-sky", content.brand.skyBlue);

    const styleId = "evion-theme-overrides";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    const isCustomized =
      content.brand.primaryAccent.toLowerCase() !== "#00b4d8" ||
      content.brand.deepNavy.toLowerCase() !== "#06283d" ||
      content.brand.mintAccent.toLowerCase() !== "#7ee3ce" ||
      content.brand.lightSurface.toLowerCase() !== "#f1f6fa" ||
      content.brand.skyBlue.toLowerCase() !== "#7ec8e3";

    if (!isCustomized) {
      if (styleEl) styleEl.textContent = "";
      return;
    }

    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    const safeHex = (val: string, fallback: string) =>
      /^#[0-9a-fA-F]{3,8}$/.test(val.trim()) ? val.trim() : fallback;
    const p = safeHex(content.brand.primaryAccent, "#00b4d8");
    const n = safeHex(content.brand.deepNavy, "#06283d");
    const m = safeHex(content.brand.mintAccent, "#7ee3ce");
    const l = safeHex(content.brand.lightSurface, "#f1f6fa");
    const s = safeHex(content.brand.skyBlue, "#7ec8e3");

    styleEl.textContent = `
      body:not(:has([data-admin-studio="true"])) .bg-\\[\\#00b4d8\\] { background-color: ${p} !important; }
      body:not(:has([data-admin-studio="true"])) .text-\\[\\#00b4d8\\] { color: ${p} !important; }
      body:not(:has([data-admin-studio="true"])) .border-\\[\\#00b4d8\\] { border-color: ${p} !important; }
      body:not(:has([data-admin-studio="true"])) .bg-\\[\\#06283d\\] { background-color: ${n} !important; }
      body:not(:has([data-admin-studio="true"])) .text-\\[\\#06283d\\] { color: ${n} !important; }
      body:not(:has([data-admin-studio="true"])) .bg-\\[\\#7ee3ce\\] { background-color: ${m} !important; }
      body:not(:has([data-admin-studio="true"])) .text-\\[\\#7ee3ce\\] { color: ${m} !important; }
      body:not(:has([data-admin-studio="true"])) .bg-\\[\\#f1f6fa\\] { background-color: ${l} !important; }
      body:not(:has([data-admin-studio="true"])) .bg-\\[\\#7ec8e3\\] { background-color: ${s} !important; }
    `;
  }, [content.brand]);

  useEffect(() => {
    const onUpdated = () => {
      void refreshContent();
    };
    window.addEventListener("evion-content-updated", onUpdated);
    return () => window.removeEventListener("evion-content-updated", onUpdated);
  }, [refreshContent]);

  return (
    <SiteContentContext.Provider value={{ content, setContent, refreshContent }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  return useContext(SiteContentContext);
}
