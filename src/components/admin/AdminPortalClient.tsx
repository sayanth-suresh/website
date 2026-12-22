"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_SITE_CONTENT, SiteContent } from "@/lib/siteContentSchema";
import type { SubmissionRecord } from "@/lib/contentStore";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

interface AdminPortalClientProps {
  authenticated: boolean;
  username?: string;
  initialContent?: SiteContent;
  initialSubmissions?: SubmissionRecord[];
  initialAssets?: string[];
}

export default function AdminPortalClient({
  authenticated: initialAuth,
  username: initialUser,
  initialContent,
  initialSubmissions,
  initialAssets,
}: AdminPortalClientProps) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(initialAuth);
  const [username, setUsername] = useState(initialUser || "admin");
  const [content, setContent] = useState<SiteContent>(
    initialContent || DEFAULT_SITE_CONTENT
  );
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(
    initialSubmissions || []
  );
  const [assets, setAssets] = useState<string[]>(initialAssets || []);
  const [loadingWorkspace, setLoadingWorkspace] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#f1f6fa] flex items-center justify-center">
        <div className="text-xs font-sans font-bold uppercase tracking-widest text-[#06283d]/60">
          Loading EVION Admin...
        </div>
      </div>
    );
  }

  const handleLoginSuccess = async (loggedUser: string) => {
    setUsername(loggedUser);
    setLoadingWorkspace(true);
    try {
      const [contentRes, subsRes, mediaRes] = await Promise.all([
        fetch("/api/admin/content", { cache: "no-store" }),
        fetch("/api/admin/submissions", { cache: "no-store" }),
        fetch("/api/admin/upload", { cache: "no-store" }),
      ]);
      if (contentRes.ok) {
        setContent(await contentRes.json());
      }
      if (subsRes.ok) {
        const sData = await subsRes.json();
        setSubmissions(Array.isArray(sData.submissions) ? sData.submissions : []);
      }
      if (mediaRes.ok) {
        const mData = await mediaRes.json();
        setAssets([...(mData.uploads || []), ...(mData.images || [])]);
      }
      setAuthenticated(true);
      router.refresh();
    } finally {
      setLoadingWorkspace(false);
    }
  };

  if (!authenticated) {
    if (loadingWorkspace) {
      return (
        <div className="min-h-screen bg-[#06283d] flex items-center justify-center text-white font-display font-black text-xl uppercase tracking-widest">
          Loading Admin Studio...
        </div>
      );
    }
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  return (
    <AdminDashboard
      initialUsername={username}
      initialContent={content}
      initialSubmissions={submissions}
      initialAssets={assets}
      onLoggedOut={() => {
        setAuthenticated(false);
        router.refresh();
      }}
    />
  );
}
