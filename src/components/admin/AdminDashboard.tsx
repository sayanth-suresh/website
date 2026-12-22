"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Handshake,
  Home,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Menu,
  Phone,
  RotateCcw,
  Save,
  Shield,
  Sliders,
  Users,
  X,
} from "lucide-react";
import { SiteContent } from "@/lib/siteContentSchema";
import type { SubmissionRecord, SubmissionStatus } from "@/lib/contentStore";
import { useSiteContent } from "@/components/SiteContentProvider";
import AdminLeadsPanel from "@/components/admin/AdminLeadsPanel";
import {
  AboutPageEditor,
  FranchisePageEditor,
  HomePageEditor,
  ServicePageEditor,
} from "@/components/admin/AdminPagesEditors";
import {
  AdminSecurityPanel,
  ContactFooterEditor,
  MediaLibraryPanel,
  NavigationThemeChatbotEditor,
} from "@/components/admin/AdminSystemEditors";

type AdminTabId =
  | "leads"
  | "home"
  | "service"
  | "about"
  | "franchise"
  | "contact"
  | "navigation"
  | "media"
  | "security";

interface AdminDashboardProps {
  initialUsername: string;
  initialContent: SiteContent;
  initialSubmissions: SubmissionRecord[];
  initialAssets: string[];
  onLoggedOut: () => void;
}

const NAV_TABS: Array<{
  id: AdminTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  livePath?: string;
}> = [
  { id: "leads", label: "Overview & Leads", icon: Inbox },
  { id: "home", label: "Home Page", icon: Home, livePath: "/" },
  { id: "service", label: "What We Do", icon: Briefcase, livePath: "/service" },
  { id: "about", label: "About Us", icon: Users, livePath: "/about" },
  { id: "franchise", label: "Franchise & ROI", icon: Handshake, livePath: "/franchise" },
  { id: "contact", label: "Contact & Footer", icon: Phone, livePath: "/contact" },
  { id: "navigation", label: "Nav, Theme & Bot", icon: Sliders },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "security", label: "Admin Security", icon: Shield },
];

export default function AdminDashboard({
  initialUsername,
  initialContent,
  initialSubmissions,
  initialAssets,
  onLoggedOut,
}: AdminDashboardProps) {
  const router = useRouter();
  const { setContent: setGlobalContent } = useSiteContent();

  const [username, setUsername] = useState(initialUsername);
  const [activeTab, setActiveTab] = useState<AdminTabId>("leads");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [savedSnapshot, setSavedSnapshot] = useState<SiteContent>(initialContent);
  const [draft, setDraft] = useState<SiteContent>(initialContent);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(initialSubmissions);
  const [assets, setAssets] = useState<string[]>(initialAssets);

  const [saving, setSaving] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const hasUnsaved = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(savedSnapshot),
    [draft, savedSnapshot]
  );

  const newLeadsCount = submissions.filter((s) => s.status === "new").length;
  const activeTabMeta = NAV_TABS.find((t) => t.id === activeTab) || NAV_TABS[0];

  const notify = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (res.status === 401) {
        onLoggedOut();
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to save changes.");
        return;
      }
      setSavedSnapshot(data);
      setDraft(data);
      setGlobalContent(data);
      window.dispatchEvent(new Event("evion-content-updated"));
      router.refresh();
      notify("ok", "All website changes saved live!");
    } catch {
      notify("err", "Network error while saving changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setDraft(savedSnapshot);
    notify("ok", "Unsaved edits discarded.");
  };

  const handleResetDefaults = async () => {
    if (!resetConfirm) {
      setResetConfirm(true);
      setTimeout(() => setResetConfirm(false), 5000);
      return;
    }
    setSaving(true);
    setResetConfirm(false);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify("err", data.error || "Failed to reset content.");
        return;
      }
      setSavedSnapshot(data);
      setDraft(data);
      setGlobalContent(data);
      window.dispatchEvent(new Event("evion-content-updated"));
      router.refresh();
      notify("ok", "Site content reset to factory defaults.");
    } catch {
      notify("err", "Network error resetting content.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateSubmission = async (
    id: string,
    status: SubmissionStatus,
    notes?: string
  ) => {
    try {
      const res = await fetch("/api/admin/submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, notes }),
      });
      if (res.status === 401) {
        onLoggedOut();
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.submission) {
        notify("err", data.error || "Failed to update lead.");
        return;
      }
      setSubmissions((prev) =>
        prev.map((s) => (s.id === id ? data.submission : s))
      );
      notify("ok", "Lead updated.");
    } catch {
      notify("err", "Network error updating lead.");
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/submissions?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.status === 401) {
        onLoggedOut();
        return;
      }
      if (!res.ok) {
        notify("err", "Failed to delete lead.");
        return;
      }
      setSubmissions((prev) => prev.filter((s) => s.id !== id));
      notify("ok", "Lead deleted.");
    } catch {
      notify("err", "Network error deleting lead.");
    }
  };

  const handleAssetUploaded = (url: string) => {
    setAssets((prev) => (prev.includes(url) ? prev : [url, ...prev]));
    notify("ok", `Uploaded ${url}`);
  };

  const handleAssetDeleted = (url: string) => {
    setAssets((prev) => prev.filter((item) => item !== url));
    notify("ok", `Deleted ${url}`);
  };

  const handleLogout = async () => {
    try {
      await fetch("/admin/api", { method: "DELETE" });
    } finally {
      onLoggedOut();
    }
  };

  const handleRevokeAll = async () => {
    try {
      await fetch("/admin/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "revoke_all" }),
      });
    } finally {
      onLoggedOut();
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#06283d] text-white">
      <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between shrink-0">
        <div>
          <div className="font-display font-black text-2xl tracking-tight leading-none text-white">
            EVION <span className="text-[#7ee3ce]">CMS</span>
          </div>
          <div className="text-[11px] font-sans text-white/65 mt-1">
            Signed in as <strong className="text-[#7ee3ce]">{username}</strong>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2.5 space-y-0.5">
        {NAV_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                active
                  ? "bg-[#00b4d8] text-white shadow-md"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </span>
              {tab.id === "leads" && newLeadsCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#7ee3ce] text-[#06283d] text-[10px] font-black shrink-0">
                  {newLeadsCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1.5 shrink-0">
        <Link
          href={activeTabMeta.livePath || "/"}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-[#7ee3ce] transition-colors"
        >
          <span>Open Live Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-red-500/15 hover:bg-red-600 text-xs font-bold text-red-200 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f1f6fa]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 w-64 overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="w-72 max-w-[85vw] h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="lg:pl-64 min-w-0 flex flex-col min-h-screen">
        {/* Sticky Responsive Header Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl bg-[#eef7fa] text-[#06283d] hover:bg-[#00b4d8] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display font-black text-lg sm:text-2xl uppercase tracking-tight text-[#06283d] truncate">
                  {activeTabMeta.label}
                </h1>
                {hasUnsaved && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase shrink-0">
                    Unsaved
                  </span>
                )}
              </div>
              <p className="hidden sm:block text-xs text-neutral-500">
                Changes save immediately to the live EVION website without rebuilds.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {hasUnsaved && (
              <button
                type="button"
                onClick={handleDiscard}
                className="px-3 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-bold text-neutral-600 cursor-pointer"
              >
                Discard
              </button>
            )}
            <button
              type="button"
              onClick={handleResetDefaults}
              disabled={saving}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                resetConfirm
                  ? "bg-red-600 border-red-600 text-white"
                  : "bg-white border-neutral-200 text-neutral-600 hover:border-red-300 hover:text-red-600"
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{resetConfirm ? "Click to Confirm Reset" : "Reset Defaults"}</span>
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#00b4d8] hover:bg-[#0096b7] disabled:opacity-60 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider shadow-sm cursor-pointer transition-colors whitespace-nowrap"
            >
              <Save className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{saving ? "Saving..." : "Save Changes"}</span>
              <span className="sm:hidden">{saving ? "..." : "Save"}</span>
            </button>
          </div>
        </header>

        {/* Toast Feedback */}
        {toast && (
          <div className="px-4 sm:px-6 lg:px-8 pt-4">
            <div
              className={`px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-xs ${
                toast.type === "ok"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast.text}</span>
            </div>
          </div>
        )}

        {/* Active Panel Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto pb-24 lg:pb-12">
          {activeTab === "leads" && (
            <AdminLeadsPanel
              content={draft}
              submissions={submissions}
              onUpdateStatus={handleUpdateSubmission}
              onDelete={handleDeleteSubmission}
              onNavigateTab={(tab) => setActiveTab(tab as AdminTabId)}
            />
          )}

          {activeTab === "home" && (
            <HomePageEditor
              content={draft}
              onChange={setDraft}
              assets={assets}
              onAssetUploaded={handleAssetUploaded}
            />
          )}

          {activeTab === "service" && (
            <ServicePageEditor
              content={draft}
              onChange={setDraft}
              assets={assets}
              onAssetUploaded={handleAssetUploaded}
            />
          )}

          {activeTab === "about" && (
            <AboutPageEditor
              content={draft}
              onChange={setDraft}
              assets={assets}
              onAssetUploaded={handleAssetUploaded}
            />
          )}

          {activeTab === "franchise" && (
            <FranchisePageEditor content={draft} onChange={setDraft} />
          )}

          {activeTab === "contact" && (
            <ContactFooterEditor content={draft} onChange={setDraft} />
          )}

          {activeTab === "navigation" && (
            <NavigationThemeChatbotEditor
              content={draft}
              onChange={setDraft}
              assets={assets}
              onAssetUploaded={handleAssetUploaded}
            />
          )}

          {activeTab === "media" && (
            <MediaLibraryPanel
              assets={assets}
              onAssetUploaded={handleAssetUploaded}
              onAssetDeleted={handleAssetDeleted}
            />
          )}

          {activeTab === "security" && (
            <AdminSecurityPanel
              username={username}
              onCredentialsUpdated={(u) => {
                setUsername(u);
                notify("ok", `Admin credentials updated for ${u}`);
              }}
              onLogout={handleLogout}
              onRevokeAll={handleRevokeAll}
            />
          )}
        </main>
      </div>
    </div>
  );
}
