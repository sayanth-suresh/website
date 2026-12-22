"use client";

import React, { useMemo, useState } from "react";
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  Users,
  X,
  ZoomIn,
} from "lucide-react";
import type { SubmissionRecord, SubmissionStatus, SubmissionType } from "@/lib/contentStore";
import { SiteContent } from "@/lib/siteContentSchema";

interface AdminLeadsPanelProps {
  content: SiteContent;
  submissions: SubmissionRecord[];
  onUpdateStatus: (id: string, status: SubmissionStatus, notes?: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNavigateTab: (tab: string) => void;
}

const TYPE_LABELS: Record<SubmissionType, { label: string; color: string }> = {
  partner: { label: "Partner Application", color: "bg-[#00b4d8]/15 text-[#0077b6]" },
  land: { label: "Land Enquiry", color: "bg-emerald-100 text-emerald-800" },
  career: { label: "Careers Application", color: "bg-purple-100 text-purple-800" },
  host_modal: { label: "Host Modal", color: "bg-indigo-100 text-indigo-800" },
  contact: { label: "Quick Contact", color: "bg-amber-100 text-amber-800" },
};

const STATUS_BADGE: Record<SubmissionStatus, string> = {
  new: "bg-rose-100 text-rose-700 border-rose-200",
  contacted: "bg-amber-100 text-amber-800 border-amber-200",
  qualified: "bg-emerald-100 text-emerald-700 border-emerald-200",
  archived: "bg-neutral-200 text-neutral-600 border-neutral-300",
};

export default function AdminLeadsPanel({
  content,
  submissions,
  onUpdateStatus,
  onDelete,
  onNavigateTab,
}: AdminLeadsPanelProps) {
  const [typeFilter, setTypeFilter] = useState<"all" | SubmissionType>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>("all");
  const [query, setQuery] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [previewPhoto, setPreviewPhoto] = useState<{
    name: string;
    src: string;
    sizeBytes?: number;
  } | null>(null);
  const [confirmDeleteLead, setConfirmDeleteLead] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return submissions.filter((sub) => {
      if (typeFilter !== "all" && sub.type !== typeFilter) return false;
      if (statusFilter !== "all" && sub.status !== statusFilter) return false;
      if (!q) return true;
      return (
        sub.name.toLowerCase().includes(q) ||
        sub.phone.toLowerCase().includes(q) ||
        (sub.email || "").toLowerCase().includes(q) ||
        (sub.location || "").toLowerCase().includes(q) ||
        sub.summary.toLowerCase().includes(q)
      );
    });
  }, [submissions, typeFilter, statusFilter, query]);

  const newCount = submissions.filter((s) => s.status === "new").length;

  const exportCsv = () => {
    const headers = ["ID", "Type", "Status", "Name", "Phone", "Email", "Location", "Summary", "Notes", "CreatedAt"];
    const rows = filtered.map((s) =>
      [
        s.id,
        s.type,
        s.status,
        s.name,
        s.phone,
        s.email || "",
        s.location || "",
        s.summary,
        s.notes || "",
        s.createdAt,
      ]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `evion-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Summary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl border border-neutral-200 p-4 sm:p-5 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Total Enquiries
          </div>
          <div className="font-display font-black text-3xl text-[#06283d] mt-1">
            {submissions.length}
          </div>
          <div className="text-xs text-[#0086a8] font-semibold mt-1">
            {newCount} awaiting callback
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab("home")}
          className="text-left bg-white rounded-2xl border border-neutral-200 hover:border-[#00b4d8] p-4 sm:p-5 shadow-xs transition-colors cursor-pointer"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Active Hub Locations
          </div>
          <div className="font-display font-black text-3xl text-[#06283d] mt-1">
            {content.home.findEvion.stations.length}
          </div>
          <div className="text-xs text-neutral-500 mt-1">Edit districts &amp; map →</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("franchise")}
          className="text-left bg-white rounded-2xl border border-neutral-200 hover:border-[#00b4d8] p-4 sm:p-5 shadow-xs transition-colors cursor-pointer"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Franchise Models
          </div>
          <div className="font-display font-black text-3xl text-[#06283d] mt-1">
            {content.franchise.models.length}
          </div>
          <div className="text-xs text-neutral-500 mt-1">Edit ROI &amp; SBI Mitra →</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab("service")}
          className="text-left bg-white rounded-2xl border border-neutral-200 hover:border-[#00b4d8] p-4 sm:p-5 shadow-xs transition-colors cursor-pointer"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Services &amp; Formats
          </div>
          <div className="font-display font-black text-3xl text-[#06283d] mt-1">
            {content.service.servicesList.length} / {content.service.stationFormats.length}
          </div>
          <div className="text-xs text-neutral-500 mt-1">Edit hardware &amp; specs →</div>
        </button>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="font-display font-black text-xl uppercase tracking-tight text-[#06283d] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#00b4d8]" />
              <span>Leads &amp; Submissions Inbox</span>
            </h3>
            <p className="text-xs text-neutral-500">
              All partner applications, land owner photos, contact messages, and host modal enquiries appear here live.
            </p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#06283d] hover:bg-[#00b4d8] disabled:opacity-40 text-white text-xs font-bold cursor-pointer transition-colors shrink-0 self-start md:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV ({filtered.length})</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, phone, email, location..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm focus:bg-white focus:outline-none focus:border-[#00b4d8]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "all" | SubmissionType)}
            className="px-3 py-2 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-700 focus:outline-none focus:border-[#00b4d8]"
          >
            <option value="all">All Form Types</option>
            <option value="partner">Partner Applications</option>
            <option value="land">Land Enquiries</option>
            <option value="career">Careers Applications</option>
            <option value="host_modal">Host Modal</option>
            <option value="contact">Contact Messages</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "all" | SubmissionStatus)}
            className="px-3 py-2 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-700 focus:outline-none focus:border-[#00b4d8]"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Submission Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-neutral-300 p-10 text-center space-y-2">
          <p className="font-display font-black text-lg uppercase text-neutral-600">
            No matching enquiries yet
          </p>
          <p className="text-xs text-neutral-500 max-w-md mx-auto">
            Submissions from the Partner form, Footer &ldquo;Do you have land ?&rdquo; modal, Host Application modal, and Contact page will automatically populate here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((sub) => {
            const typeBadge = TYPE_LABELS[sub.type] || TYPE_LABELS.contact;
            const landPhotos = Array.isArray(sub.details?.photos)
              ? (sub.details.photos as Array<{ name?: string; sizeBytes?: number; thumbnail?: string }>)
              : [];
            const noteVal = noteDrafts[sub.id] ?? sub.notes ?? "";

            return (
              <div
                key={sub.id}
                className="bg-white rounded-2xl border border-neutral-200 p-4 sm:p-5 shadow-xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${typeBadge.color}`}>
                        {typeBadge.label}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${STATUS_BADGE[sub.status]}`}
                      >
                        {sub.status}
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        {new Date(sub.createdAt).toLocaleString("en-IN", {
                          timeZone: "Asia/Kolkata",
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </span>
                    </div>
                    <h4 className="font-display font-black text-xl text-[#06283d]">
                      {sub.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-medium">
                      {sub.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={sub.status}
                      onChange={(e) =>
                        void onUpdateStatus(sub.id, e.target.value as SubmissionStatus, sub.notes)
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-[#f8fbfd] text-xs font-bold text-neutral-700 focus:outline-none focus:border-[#00b4d8]"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDeleteLead({
                          id: sub.id,
                          name: sub.name || "this lead",
                        })
                      }
                      aria-label="Delete submission"
                      className="p-2 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Contact Meta */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-600 pt-1 border-t border-neutral-100">
                  <a
                    href={`tel:${sub.phone}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0077b6] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{sub.phone}</span>
                  </a>
                  {sub.email && (
                    <a
                      href={`mailto:${sub.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-[#00b4d8]"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{sub.email}</span>
                    </a>
                  )}
                  {sub.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#00b4d8]" />
                      <span>{sub.location}</span>
                    </span>
                  )}
                </div>

                {/* Land Photos Thumbnails if present */}
                {landPhotos.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
                    {landPhotos.map((p, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-neutral-200 bg-[#f8fbfd] p-1.5 text-[10px] space-y-1"
                      >
                        {p.thumbnail ? (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewPhoto({
                                name: p.name || `Photo ${i + 1}`,
                                src: p.thumbnail!,
                                sizeBytes: p.sizeBytes,
                              })
                            }
                            className="relative group w-full h-16 block rounded overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00b4d8]"
                            title="Click to view full photo"
                          >
                            <img
                              src={p.thumbnail}
                              alt={p.name || `Photo ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 flex items-center justify-center transition-colors">
                              <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                            </span>
                          </button>
                        ) : (
                          <div className="w-full h-16 bg-neutral-200 rounded flex items-center justify-center text-neutral-400">
                            No preview
                          </div>
                        )}
                        <div className="truncate font-semibold text-neutral-700">
                          {p.name || `Photo ${i + 1}`}
                        </div>
                        {p.sizeBytes && (
                          <div className="text-[#0086a8] font-bold">
                            {(p.sizeBytes / (1024 * 1024)).toFixed(2)} MB
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Resume download link if present */}
                {typeof sub.details?.resumeStoredId === "string" && (
                  <div className="pt-1">
                    <a
                      href={`/api/admin/resumes?id=${encodeURIComponent(sub.details.resumeStoredId)}&name=${encodeURIComponent(String(sub.details.resumeFileName || "resume"))}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        Download Resume ({String(sub.details.resumeFileName || "file")})
                      </span>
                    </a>
                  </div>
                )}

                {/* Extra structured details */}
                {sub.details &&
                  Object.keys(sub.details).filter(
                    (k) =>
                      k !== "photos" &&
                      k !== "resumeStoredId" &&
                      k !== "resumeFileName" &&
                      k !== "resumeSizeBytes"
                  ).length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {Object.entries(sub.details)
                        .filter(
                          ([k, v]) =>
                            k !== "photos" &&
                            k !== "resumeStoredId" &&
                            k !== "resumeFileName" &&
                            k !== "resumeSizeBytes" &&
                            v !== undefined &&
                            v !== ""
                        )
                        .map(([k, v]) => (
                          <span
                            key={k}
                            className="px-2.5 py-1 rounded-lg bg-[#f1f6fa] text-[11px] text-neutral-700 whitespace-pre-wrap"
                          >
                            <strong className="text-neutral-500 capitalize">{k}:</strong>{" "}
                            {String(v)}
                          </span>
                        ))}
                    </div>
                  )}

                {/* Internal CRM Notes */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-neutral-100">
                  <input
                    type="text"
                    placeholder="Add internal CRM note..."
                    value={noteVal}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({ ...prev, [sub.id]: e.target.value }))
                    }
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#f8fbfd] border border-neutral-200 text-xs text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                  />
                  <button
                    type="button"
                    onClick={() => void onUpdateStatus(sub.id, sub.status, noteVal)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#eef7fa] hover:bg-[#00b4d8] text-[#06283d] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                  >
                    <span>Save Note</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Land Photo Lightbox Modal */}
      {previewPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewPhoto.name}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewPhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-[#06283d] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">{previewPhoto.name}</div>
                {previewPhoto.sizeBytes && (
                  <div className="text-[11px] text-[#7ee3ce]">
                    {(previewPhoto.sizeBytes / (1024 * 1024)).toFixed(2)} MB
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewPhoto.src}
                  download={previewPhoto.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00b4d8] hover:bg-[#7ee3ce] hover:text-[#06283d] text-white text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewPhoto(null)}
                  aria-label="Close photo preview"
                  className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4 bg-neutral-100 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={previewPhoto.src}
                alt={previewPhoto.name}
                className="max-w-full max-h-[68vh] object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
      {/* Delete Lead Confirmation Modal */}
      {confirmDeleteLead && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete lead"
          className="fixed inset-0 z-[95] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !deleting && setConfirmDeleteLead(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-neutral-200 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-black text-lg uppercase tracking-tight text-[#06283d]">
                  Delete Lead?
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Are you sure you want to permanently delete{" "}
                  <strong className="text-neutral-800">{confirmDeleteLead.name}</strong>? This action
                  cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-neutral-100">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmDeleteLead(null)}
                className="px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-bold text-neutral-700 cursor-pointer disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={async () => {
                  setDeleting(true);
                  try {
                    await onDelete(confirmDeleteLead.id);
                    setConfirmDeleteLead(null);
                  } finally {
                    setDeleting(false);
                  }
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete Lead"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
