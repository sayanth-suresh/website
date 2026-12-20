"use client";

import React, { useState } from "react";
import { Check, Copy, LogOut, Plus, ShieldCheck, Trash2, Upload } from "lucide-react";
import { ChatbotRuleConfig, SiteContent } from "@/lib/siteContentSchema";
import {
  ColorField,
  ImagePickerField,
  SectionCard,
  StringListEditor,
  TextField,
  TextareaField,
} from "@/components/admin/AdminFormControls";

interface SystemEditorsProps {
  content: SiteContent;
  onChange: (next: SiteContent) => void;
  assets: string[];
  onAssetUploaded: (url: string) => void;
}

export function ContactFooterEditor({
  content,
  onChange,
}: Omit<SystemEditorsProps, "assets" | "onAssetUploaded">) {
  const { contact, footer } = content;

  const updateContact = (patch: Partial<SiteContent["contact"]>) =>
    onChange({ ...content, contact: { ...contact, ...patch } });
  const updateFooter = (patch: Partial<SiteContent["footer"]>) =>
    onChange({ ...content, footer: { ...footer, ...patch } });

  return (
    <div className="space-y-6">
      <SectionCard title="Contact Page Hero & KPIs">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Hero Eyebrow"
            value={contact.heroEyebrow}
            onChange={(v) => updateContact({ heroEyebrow: v })}
          />
          <TextField
            label="Hero Headline"
            value={contact.heroTitleMain}
            onChange={(v) => updateContact({ heroTitleMain: v })}
          />
          <TextField
            label="Hero Highlight"
            value={contact.heroTitleHighlight}
            onChange={(v) => updateContact({ heroTitleHighlight: v })}
          />
          <div className="grid grid-cols-2 gap-3">
            <TextField
              label="KPI 1 Value"
              value={contact.kpi1Value}
              onChange={(v) => updateContact({ kpi1Value: v })}
            />
            <TextField
              label="KPI 1 Label"
              value={contact.kpi1Label}
              onChange={(v) => updateContact({ kpi1Label: v })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <TextField
              label="KPI 2 Value"
              value={contact.kpi2Value}
              onChange={(v) => updateContact({ kpi2Value: v })}
            />
            <TextField
              label="KPI 2 Label"
              value={contact.kpi2Label}
              onChange={(v) => updateContact({ kpi2Label: v })}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Phone, WhatsApp, Email & Head Office (Site-Wide)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Phone Display"
            value={contact.phoneDisplay}
            onChange={(v) => updateContact({ phoneDisplay: v })}
          />
          <TextField
            label="Phone Link (tel:...)"
            value={contact.phoneHref}
            onChange={(v) => updateContact({ phoneHref: v })}
          />
          <TextField
            label="WhatsApp Display"
            value={contact.whatsappDisplay}
            onChange={(v) => updateContact({ whatsappDisplay: v })}
          />
          <TextField
            label="WhatsApp URL"
            value={contact.whatsappHref}
            onChange={(v) => updateContact({ whatsappHref: v })}
          />
          <TextField
            label="Email Display"
            value={contact.emailDisplay}
            onChange={(v) => updateContact({ emailDisplay: v })}
          />
          <TextField
            label="Email Link (mailto:...)"
            value={contact.emailHref}
            onChange={(v) => updateContact({ emailHref: v })}
          />
          <TextField
            label="Office Company Name"
            value={contact.officeCompany}
            onChange={(v) => updateContact({ officeCompany: v })}
          />
          <TextField
            label="Office Note"
            value={contact.officeNote}
            onChange={(v) => updateContact({ officeNote: v })}
          />
          <TextField
            label="Head Office Address"
            value={contact.officeAddress}
            onChange={(v) => updateContact({ officeAddress: v })}
          />
          <TextField
            label="Support Title"
            value={contact.supportTitle}
            onChange={(v) => updateContact({ supportTitle: v })}
          />
          <TextField
            label="Support Detail"
            value={contact.supportDetail}
            onChange={(v) => updateContact({ supportDetail: v })}
          />
          <TextField
            label="Google Maps Embed URL"
            value={contact.mapEmbedUrl}
            onChange={(v) => updateContact({ mapEmbedUrl: v })}
          />
          <TextField
            label="Google Maps External Link"
            value={contact.mapLinkUrl}
            onChange={(v) => updateContact({ mapLinkUrl: v })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Social Media Links & App Store Links">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contact.socials.map((soc, idx) => (
            <div key={soc.code} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
              <div className="font-bold text-xs uppercase text-[#06283d]">{soc.name} ({soc.code})</div>
              <TextField
                label="Profile URL"
                value={soc.href}
                placeholder="https://instagram.com/evioncharging"
                onChange={(v) => {
                  const next = [...contact.socials];
                  next[idx] = { ...soc, href: v };
                  updateContact({ socials: next });
                }}
              />
              <TextField
                label="Status Tooltip"
                value={soc.status}
                onChange={(v) => {
                  const next = [...contact.socials];
                  next[idx] = { ...soc, status: v };
                  updateContact({ socials: next });
                }}
              />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {contact.appStores.map((app, idx) => (
            <div key={app.store} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
              <div className="font-bold text-xs uppercase text-[#06283d]">{app.store}</div>
              <TextField
                label="Store URL"
                value={app.href}
                onChange={(v) => {
                  const next = [...contact.appStores];
                  next[idx] = { ...app, href: v };
                  updateContact({ appStores: next });
                }}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Global Home Footer">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextareaField
            label="Company Summary"
            value={footer.companySummary}
            onChange={(v) => updateFooter({ companySummary: v })}
          />
          <TextField
            label="Land Option Button Label"
            value={footer.landCtaLabel}
            onChange={(v) => updateFooter({ landCtaLabel: v })}
          />
          <TextField
            label="Column 2 Title"
            value={footer.networkTitle}
            onChange={(v) => updateFooter({ networkTitle: v })}
          />
          <TextField
            label="Column 3 Title"
            value={footer.franchiseTitle}
            onChange={(v) => updateFooter({ franchiseTitle: v })}
          />
          <TextField
            label="Follow Title"
            value={footer.followTitle}
            onChange={(v) => updateFooter({ followTitle: v })}
          />
          <TextField
            label="Follow Subtext"
            value={footer.followSubtext}
            onChange={(v) => updateFooter({ followSubtext: v })}
          />
          <TextField
            label="Copyright Line"
            value={footer.copyrightText}
            onChange={(v) => updateFooter({ copyrightText: v })}
          />
        </div>
      </SectionCard>
    </div>
  );
}

export function NavigationThemeChatbotEditor({
  content,
  onChange,
  assets,
  onAssetUploaded,
}: SystemEditorsProps) {
  const { brand, navigation, chatbot } = content;

  const addRule = () => {
    const nextRule: ChatbotRuleConfig = {
      id: `rule_${Date.now()}`,
      keywords: "keyword1,keyword2",
      reply: "Enter assistant response here...",
      linkLabel: "Learn More",
      linkHref: "/franchise",
    };
    onChange({
      ...content,
      chatbot: { ...chatbot, rules: [...chatbot.rules, nextRule] },
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard title="Brand SEO, Logos & Theme Palette">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Website Title (SEO)"
            value={brand.siteTitle}
            onChange={(v) => onChange({ ...content, brand: { ...brand, siteTitle: v } })}
          />
          <TextareaField
            label="Meta Description (SEO)"
            rows={2}
            value={brand.siteDescription}
            onChange={(v) => onChange({ ...content, brand: { ...brand, siteDescription: v } })}
          />
          <ImagePickerField
            label="Dark Logo (Scrolled / Footer)"
            value={brand.logoDarkUrl}
            onChange={(v) => onChange({ ...content, brand: { ...brand, logoDarkUrl: v } })}
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
          <ImagePickerField
            label="White Logo (Top Hero)"
            value={brand.logoWhiteUrl}
            onChange={(v) => onChange({ ...content, brand: { ...brand, logoWhiteUrl: v } })}
            availableAssets={assets}
            onUploaded={onAssetUploaded}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
          <ColorField
            label="Primary Accent"
            value={brand.primaryAccent}
            onChange={(v) => onChange({ ...content, brand: { ...brand, primaryAccent: v } })}
          />
          <ColorField
            label="Deep Navy"
            value={brand.deepNavy}
            onChange={(v) => onChange({ ...content, brand: { ...brand, deepNavy: v } })}
          />
          <ColorField
            label="Mint Highlight"
            value={brand.mintAccent}
            onChange={(v) => onChange({ ...content, brand: { ...brand, mintAccent: v } })}
          />
          <ColorField
            label="Light Surface"
            value={brand.lightSurface}
            onChange={(v) => onChange({ ...content, brand: { ...brand, lightSurface: v } })}
          />
          <ColorField
            label="Sky Map Band"
            value={brand.skyBlue}
            onChange={(v) => onChange({ ...content, brand: { ...brand, skyBlue: v } })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Navbar Links & ASK EVION Trigger">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {navigation.items.map((item, idx) => (
            <div key={item.href} className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
              <div className="text-[11px] font-mono text-neutral-400">{item.href}</div>
              <TextField
                label="Display Label"
                value={item.label}
                onChange={(v) => {
                  const next = [...navigation.items];
                  next[idx] = { ...item, label: v };
                  onChange({ ...content, navigation: { ...navigation, items: next } });
                }}
              />
            </div>
          ))}
          <div className="p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-2">
            <div className="text-[11px] font-mono text-[#0086a8]">Chatbot Button</div>
            <TextField
              label="Navbar CTA Label"
              value={navigation.chatbotButtonLabel}
              onChange={(v) =>
                onChange({
                  ...content,
                  navigation: { ...navigation, chatbotButtonLabel: v },
                })
              }
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="EVION Chatbot Knowledge & Prompts"
        action={
          <button
            type="button"
            onClick={addRule}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Q&amp;A Rule</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label="Chatbot Name"
            value={chatbot.botName}
            onChange={(v) => onChange({ ...content, chatbot: { ...chatbot, botName: v } })}
          />
          <TextField
            label="Chatbot Subtitle"
            value={chatbot.botSubtitle}
            onChange={(v) => onChange({ ...content, chatbot: { ...chatbot, botSubtitle: v } })}
          />
          <TextareaField
            label="Welcome Message"
            value={chatbot.welcomeMessage}
            onChange={(v) =>
              onChange({ ...content, chatbot: { ...chatbot, welcomeMessage: v } })
            }
          />
          <TextareaField
            label="Default Fallback Reply"
            value={chatbot.fallbackReply}
            onChange={(v) =>
              onChange({ ...content, chatbot: { ...chatbot, fallbackReply: v } })
            }
          />
        </div>

        <StringListEditor
          label="Quick Prompt Chips"
          items={chatbot.quickPrompts}
          onChange={(next) =>
            onChange({ ...content, chatbot: { ...chatbot, quickPrompts: next } })
          }
          addLabel="Add Prompt"
        />

        <div className="space-y-3 pt-2">
          {chatbot.rules.map((rule, idx) => (
            <div key={rule.id} className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#06283d]">
                  Intent Rule #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...content,
                      chatbot: {
                        ...chatbot,
                        rules: chatbot.rules.filter((_, i) => i !== idx),
                      },
                    })
                  }
                  className="p-1.5 text-neutral-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <TextField
                label="Match Keywords (comma separated)"
                value={rule.keywords}
                onChange={(v) => {
                  const next = [...chatbot.rules];
                  next[idx] = { ...rule, keywords: v };
                  onChange({ ...content, chatbot: { ...chatbot, rules: next } });
                }}
              />
              <TextareaField
                label="Reply Text"
                rows={2}
                value={rule.reply}
                onChange={(v) => {
                  const next = [...chatbot.rules];
                  next[idx] = { ...rule, reply: v };
                  onChange({ ...content, chatbot: { ...chatbot, rules: next } });
                }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField
                  label="Link Button Label"
                  value={rule.linkLabel || ""}
                  onChange={(v) => {
                    const next = [...chatbot.rules];
                    next[idx] = { ...rule, linkLabel: v };
                    onChange({ ...content, chatbot: { ...chatbot, rules: next } });
                  }}
                />
                <TextField
                  label="Link Href"
                  value={rule.linkHref || ""}
                  onChange={(v) => {
                    const next = [...chatbot.rules];
                    next[idx] = { ...rule, linkHref: v };
                    onChange({ ...content, chatbot: { ...chatbot, rules: next } });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

export function MediaLibraryPanel({
  assets,
  onAssetUploaded,
  onAssetDeleted,
}: {
  assets: string[];
  onAssetUploaded: (url: string) => void;
  onAssetDeleted: (url: string) => void;
}) {
  const [filter, setFilter] = useState("");
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const visible = assets.filter((a) =>
    a.toLowerCase().includes(filter.trim().toLowerCase())
  );

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setErr(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setErr(data.error || "Failed to upload image.");
        return;
      }
      onAssetUploaded(data.url);
    } catch {
      setErr("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const copyPath = (url: string) => {
    void navigator.clipboard?.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleDeleteAsset = async (url: string) => {
    if (!url.startsWith("/uploads/")) return;
    setErr(null);
    try {
      const res = await fetch(`/api/admin/upload?file=${encodeURIComponent(url)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErr(data.error || "Could not delete file.");
        return;
      }
      onAssetDeleted(url);
    } catch {
      setErr("Network error while deleting file.");
    }
  };

  return (
    <SectionCard
      title={`Media Library (${visible.length} Assets)`}
      subtitle="Upload new site photos or copy existing image paths for any section."
      action={
        <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00b4d8] hover:bg-[#0096b7] text-white text-xs font-bold cursor-pointer transition-colors">
          <Upload className="w-3.5 h-3.5" />
          <span>{uploading ? "Uploading..." : "Upload Image"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={(e) => handleUpload(e.target.files?.[0])}
          />
        </label>
      }
    >
      {err && <p className="text-xs font-semibold text-red-600">{err}</p>}
      <input
        type="text"
        placeholder="Filter image filename..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm focus:bg-white focus:outline-none focus:border-[#00b4d8]"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {visible.map((url) => (
          <div
            key={url}
            className="rounded-xl border border-neutral-200 bg-[#f8fbfd] overflow-hidden flex flex-col"
          >
            <div className="aspect-video bg-neutral-200 overflow-hidden">
              <img src={url} alt={url} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="p-2 flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono text-neutral-600 truncate" title={url}>
                {url}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => copyPath(url)}
                  className="p-1.5 rounded-lg bg-white border border-neutral-200 hover:border-[#00b4d8] text-neutral-600 cursor-pointer"
                  title="Copy URL"
                >
                  {copiedUrl === url ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                {url.startsWith("/uploads/") && (
                  <button
                    type="button"
                    onClick={() => void handleDeleteAsset(url)}
                    className="p-1.5 rounded-lg bg-white border border-neutral-200 hover:border-red-300 text-neutral-400 hover:text-red-600 cursor-pointer"
                    title="Delete uploaded file"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function AdminSecurityPanel({
  username,
  onCredentialsUpdated,
  onLogout,
  onRevokeAll,
}: {
  username: string;
  onCredentialsUpdated: (newUser: string) => void;
  onLogout: () => void;
  onRevokeAll: () => void;
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [nextUsername, setNextUsername] = useState(username);
  const [nextPassword, setNextPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setSaving(true);
    try {
      const res = await fetch("/admin/api", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, nextUsername, nextPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setMsg({ ok: false, text: data.error || "Could not update credentials." });
        return;
      }
      setCurrentPassword("");
      setNextPassword("");
      onCredentialsUpdated(data.username);
      setMsg({ ok: true, text: "Admin username and password updated." });
    } catch {
      setMsg({ ok: false, text: "Network error updating credentials." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Admin Authentication & API Protection"
        subtitle="Hidden route /admin authenticated via /admin/api with HttpOnly HMAC-SHA256 cookies and Next.js Proxy noindex headers."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-neutral-600">
          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-1">
            <div className="font-bold text-[#06283d] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00b4d8]" />
              <span>Hidden From Public Navigation</span>
            </div>
            <p className="text-xs text-neutral-500">
              Zero links to <code className="text-neutral-700">/admin</code> appear anywhere in the site header, footer, or chatbot.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#f8fbfd] border border-neutral-200 space-y-1">
            <div className="font-bold text-[#06283d]">Active Session</div>
            <p className="text-xs text-neutral-500">
              Signed in as <strong className="text-[#06283d]">{username}</strong>.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
              <button
                type="button"
                onClick={onRevokeAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-900 text-white text-xs font-bold cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#7ee3ce]" />
                <span>Revoke All Sessions</span>
              </button>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Change Admin Username & Password">
        <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
          {msg && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold border ${
                msg.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {msg.text}
            </div>
          )}
          <TextField
            label="New Admin Username"
            value={nextUsername}
            onChange={setNextUsername}
          />
          <TextField
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={setCurrentPassword}
          />
          <TextField
            label="New Password (min 8 chars)"
            type="password"
            value={nextPassword}
            onChange={setNextPassword}
          />
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#06283d] hover:bg-[#00b4d8] text-white font-display font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            {saving ? "Updating..." : "Update Credentials"}
          </button>
        </form>
      </SectionCard>
    </div>
  );
}
