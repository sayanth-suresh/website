"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  ImagePlus,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
  X,
} from "lucide-react";
import PaperCutBox from "@/components/PaperCutBox";

interface LandEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface UploadedPhoto {
  name: string;
  sizeBytes: number;
  previewUrl: string;
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB per photo
const REQUIRED_PHOTO_COUNT = 3;

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function LandEnquiryModal({ isOpen, onClose }: LandEnquiryModalProps) {
  const [landlordName, setLandlordName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [photos, setPhotos] = useState<(UploadedPhoto | null)[]>([null, null, null]);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => {
        if (p) URL.revokeObjectURL(p.previewUrl);
      });
    };
  }, [photos]);

  if (!isOpen) return null;

  const handlePhotoChange = (slotIdx: number, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError(`"${file.name}" exceeds 5 MB (${formatFileSize(file.size)}). Please upload photos under 5 MB each.`);
      return;
    }

    setPhotoError(null);
    const previewUrl = URL.createObjectURL(file);
    setPhotos((prev) => {
      const next = [...prev];
      const existing = next[slotIdx];
      if (existing) URL.revokeObjectURL(existing.previewUrl);
      next[slotIdx] = {
        name: file.name,
        sizeBytes: file.size,
        previewUrl,
      };
      return next;
    });
  };

  const handleRemovePhoto = (slotIdx: number) => {
    setPhotoError(null);
    setPhotos((prev) => {
      const next = [...prev];
      const existing = next[slotIdx];
      if (existing) URL.revokeObjectURL(existing.previewUrl);
      next[slotIdx] = null;
      return next;
    });
  };

  const uploadedCount = photos.filter(Boolean).length;

  const createThumbnailDataUrl = (fileUrl: string): Promise<string | undefined> =>
    new Promise((resolve) => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(undefined);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        let dataUrl = canvas.toDataURL("image/jpeg", 0.78);
        if (dataUrl.length > 380_000) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.6);
        }
        if (dataUrl.length > 380_000) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.45);
        }
        resolve(dataUrl);
      };
      img.onerror = () => resolve(undefined);
      img.src = fileUrl;
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadedCount < REQUIRED_PHOTO_COUNT) {
      setPhotoError(`Please upload all ${REQUIRED_PHOTO_COUNT} site photos (max 5 MB per photo).`);
      return;
    }
    setPhotoError(null);
    setSubmitting(true);
    try {
      const photoMeta = await Promise.all(
        photos
          .filter((p): p is UploadedPhoto => Boolean(p))
          .map(async (p) => ({
            name: p.name,
            sizeBytes: p.sizeBytes,
            thumbnail: await createThumbnailDataUrl(p.previewUrl),
          }))
      );
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "land",
          name: landlordName,
          phone,
          email,
          location,
          summary: `Land enquiry at ${location} (${uploadedCount} photos)`,
          details: { photos: photoMeta },
        }),
      });
    } catch {
      // Show success confirmation even if offline fallback
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleResetAndClose = () => {
    photos.forEach((p) => {
      if (p) URL.revokeObjectURL(p.previewUrl);
    });
    setLandlordName("");
    setPhone("");
    setEmail("");
    setLocation("");
    setPhotos([null, null, null]);
    setPhotoError(null);
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-neutral-200 rounded-3xl shadow-2xl overflow-hidden text-neutral-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-[#f1f6fa]">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-black text-xl tracking-tight text-[#06283d]">
              EVION
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#00b4d8]/15 text-[#06283d] font-bold uppercase tracking-wider">
              Do You Have Land?
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close land details form"
            className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-[#00b4d8] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-[#06283d]">
                Land Details Submitted
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed text-justify">
                Thank you, <strong className="text-neutral-800">{landlordName}</strong>. Our EVION site feasibility team will review your{" "}
                <strong className="text-neutral-800">{location}</strong> property details and {uploadedCount} site photos and contact you on{" "}
                <strong className="text-neutral-800">{phone}</strong>.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-2.5 bg-[#06283d] hover:bg-[#00b4d8] text-white font-display font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#06283d]">
                  Submit Your Land Details
                </h3>
                <p className="text-xs text-neutral-500 mt-1 text-justify">
                  Share your land location and photos so our network team can check suitability for an EVION charging station.
                </p>
              </div>

              {/* 1. Landlord Name */}
              <div>
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                  1. Landlord Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Nair"
                    value={landlordName}
                    onChange={(e) => setLandlordName(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                  />
                </div>
              </div>

              {/* 2. Phone Number & 3. Email ID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    2. Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    3. Email ID *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Photos (3) with clear size requirement */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
                    4. Land Photos (3 Photos Required) *
                  </label>
                  <span className="text-[10px] font-sans font-bold text-[#0086a8]">
                    Max 5 MB per photo • JPG, PNG, WEBP ({uploadedCount}/3)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {photos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="relative border border-dashed border-neutral-300 bg-[#f8fbfd] p-2.5 flex flex-col items-center justify-center text-center min-h-[108px]"
                    >
                      {photo ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleRemovePhoto(idx)}
                            aria-label={`Remove photo ${idx + 1}`}
                            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-neutral-900/80 text-white flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer z-10"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <img
                            src={photo.previewUrl}
                            alt={`Land photo ${idx + 1}`}
                            className="w-full h-16 object-cover mb-1.5"
                          />
                          <span className="text-[10px] font-semibold text-neutral-700 truncate w-full">
                            {photo.name}
                          </span>
                          <span className="text-[10px] font-bold text-[#0086a8]">
                            {formatFileSize(photo.sizeBytes)}
                          </span>
                        </>
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center gap-1 cursor-pointer py-2 hover:text-[#00b4d8] transition-colors">
                          <ImagePlus className="w-5 h-5 text-[#00b4d8]" />
                          <span className="text-xs font-bold text-neutral-700">
                            Photo {idx + 1}
                          </span>
                          <span className="text-[10px] text-neutral-500">
                            Max 5 MB
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => handlePhotoChange(idx, e.target.files)}
                            className="sr-only"
                          />
                        </label>
                      )}
                    </div>
                  ))}
                </div>

                {photoError && (
                  <p className="text-xs font-semibold text-red-600 mt-1.5">
                    {photoError}
                  </p>
                )}
              </div>

              {/* 5. Location */}
              <div>
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                  5. Location *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="City / Town, Highway Frontage, or Google Maps Pin"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <PaperCutBox
                  as="button"
                  fillColor="#00b4d8"
                  className="w-full py-3.5 text-white font-display font-black text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <span>{submitting ? "Submitting..." : "Submit Land Details"}</span>
                    <Send className="w-4 h-4" />
                  </span>
                </PaperCutBox>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
