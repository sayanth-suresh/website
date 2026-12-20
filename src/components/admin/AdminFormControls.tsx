"use client";

import React, { useState } from "react";
import { ImagePlus, Plus, Trash2, Upload, X, Check } from "lucide-react";

export function SectionCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white border border-neutral-200/90 rounded-2xl shadow-xs overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-neutral-100 bg-neutral-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-display font-black text-lg sm:text-xl uppercase tracking-tight text-[#06283d]">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-neutral-500 mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="p-4 sm:p-6 space-y-4">{children}</div>
    </section>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/15 transition-all"
      />
      {hint && <span className="block text-[11px] text-neutral-400">{hint}</span>}
    </label>
  );
}

export function TextareaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/15 transition-all"
      />
    </label>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  step = "any",
  hint,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
  step?: string;
  hint?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
        {label}
      </span>
      <input
        type="number"
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          onChange(Number.isFinite(parsed) ? parsed : 0);
        }}
        className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/15 transition-all"
      />
      {hint && <span className="block text-[11px] text-neutral-400">{hint}</span>}
    </label>
  );
}

export function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl bg-[#f8fbfd] border border-neutral-200 px-2.5 py-1.5">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#00b4d8"}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border-0 bg-transparent cursor-pointer shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full text-sm font-mono text-neutral-800 bg-transparent focus:outline-none"
        />
      </div>
    </label>
  );
}

export function ImagePickerField({
  label,
  value,
  onChange,
  availableAssets,
  onUploaded,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  availableAssets: string[];
  onUploaded: (newUrl: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error || "Upload failed.");
        return;
      }
      onUploaded(data.url);
      onChange(data.url);
    } catch {
      setError("Network error while uploading.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
        {label}
      </span>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center p-3 rounded-xl bg-[#f8fbfd] border border-neutral-200">
        <div className="w-20 h-16 rounded-lg bg-neutral-200 overflow-hidden shrink-0 border border-neutral-200 flex items-center justify-center">
          {value ? (
            <img
              src={value}
              alt={label}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlus className="w-5 h-5 text-neutral-400" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2 min-w-0">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/..."
            className="w-full px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs sm:text-sm text-neutral-800 focus:outline-none focus:border-[#00b4d8]"
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#06283d] hover:bg-[#00b4d8] text-white text-xs font-bold cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? "Uploading..." : "Upload New"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={(e) => handleUpload(e.target.files?.[0])}
              />
            </label>
            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-neutral-300 hover:border-[#00b4d8] text-neutral-700 text-xs font-bold cursor-pointer transition-colors"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#00b4d8]" />
              <span>{pickerOpen ? "Close Gallery" : "Choose Existing"}</span>
            </button>
          </div>
          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        </div>
      </div>

      {pickerOpen && (
        <div className="p-3 rounded-xl border border-[#00b4d8]/40 bg-white shadow-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#06283d]">
              Select Asset ({availableAssets.length} files)
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="p-1 text-neutral-400 hover:text-neutral-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-56 overflow-y-auto pr-1">
            {availableAssets.map((url) => {
              const selected = url === value;
              return (
                <button
                  key={url}
                  type="button"
                  onClick={() => {
                    onChange(url);
                    setPickerOpen(false);
                  }}
                  title={url}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer group ${
                    selected
                      ? "border-[#00b4d8] ring-2 ring-[#00b4d8]/30"
                      : "border-neutral-200 hover:border-[#00b4d8]"
                  }`}
                >
                  <img
                    src={url}
                    alt={url}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {selected && (
                    <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#00b4d8] text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  addLabel = "Add Item",
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
          {label}
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#eef7fa] hover:bg-[#00b4d8] text-[#06283d] hover:text-white text-xs font-bold cursor-pointer transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{addLabel}</span>
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="text-xs font-bold text-neutral-400 w-5 text-right shrink-0">
              {idx + 1}.
            </span>
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
              className="flex-1 px-3 py-2 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              aria-label="Remove item"
              className="p-2 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
