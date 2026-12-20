"use client";

import React, { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  FileText,
  FileUp,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
  X,
} from "lucide-react";
import PaperCutBox from "@/components/PaperCutBox";

interface CareersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT_RE = /\.(pdf|doc|docx)$/i;

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function CareersModal({ isOpen, onClose }: CareersModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  if (!isOpen) return null;

  const handleResumeChange = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!ALLOWED_EXT_RE.test(file.name)) {
      setErrorMsg("Please upload a PDF, DOC, or DOCX resume file.");
      return;
    }
    if (file.size <= 0 || file.size > MAX_RESUME_BYTES) {
      setErrorMsg(`"${file.name}" exceeds 5 MB (${formatFileSize(file.size)}). Please upload a resume under 5 MB.`);
      return;
    }
    setErrorMsg(null);
    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setErrorMsg("Please attach your resume (PDF, DOC, or DOCX, max 5 MB).");
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("type", "career");
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("resume", resumeFile);
      formData.append("coverLetter", coverLetter.trim());
      formData.append("notes", notes.trim());

      const res = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit your application. Please check your details and try again.");
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error while submitting your application. Please try again.");
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setName("");
    setEmail("");
    setPhone("");
    setResumeFile(null);
    setCoverLetter("");
    setNotes("");
    setErrorMsg(null);
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 font-sans"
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
            <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-[#00b4d8]/15 text-[#06283d] font-bold uppercase tracking-wider">
              <Briefcase className="w-3 h-3 text-[#0086a8]" />
              <span>Careers</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close careers application form"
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
                Application Submitted
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed text-justify">
                Thank you, <strong className="text-neutral-800">{name}</strong>. Our EVION hiring team has received your resume and application details and will contact you at{" "}
                <strong className="text-neutral-800">{email}</strong> or{" "}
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
                  Join the EVION Team
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1 text-justify">
                  Building Kerala&apos;s fast EV charging spine. Share your details, resume, and a quick note about how you can contribute.
                </p>
              </div>

              {/* Name */}
              <div>
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                  1. Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Arjun Menon"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    2. Email ID *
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

                <div>
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    3. Phone Number *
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
              </div>

              {/* Resume Upload */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600">
                    4. Resume *
                  </label>
                  <span className="text-[10px] font-sans font-bold text-[#0086a8]">
                    PDF, DOC, DOCX • Max 5 MB
                  </span>
                </div>

                {resumeFile ? (
                  <div className="flex items-center justify-between gap-3 border border-[#00b4d8]/50 bg-[#f1f6fa] px-4 py-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-5 h-5 text-[#0086a8] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#06283d] truncate">
                          {resumeFile.name}
                        </div>
                        <div className="text-[11px] text-[#0086a8] font-semibold">
                          {formatFileSize(resumeFile.size)}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      aria-label="Remove resume file"
                      className="px-2.5 py-1 text-[11px] font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="border border-dashed border-neutral-300 hover:border-[#00b4d8] bg-[#f8fbfd] p-4 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer transition-colors">
                    <FileUp className="w-5 h-5 text-[#00b4d8]" />
                    <span className="text-xs font-bold text-neutral-700">
                      Click to upload your resume
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      Supported: .pdf, .doc, .docx (up to 5 MB)
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={(e) => handleResumeChange(e.target.files)}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              {/* Cover Letter */}
              <div>
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                  5. Cover Letter
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <textarea
                    rows={3}
                    placeholder="Briefly share your background, role of interest, and why you want to work with EVION..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] resize-y"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1">
                  6. Notes
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <textarea
                    rows={2}
                    placeholder="Current city, notice period, portfolio link, or any additional notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] resize-y"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-600">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2">
                <PaperCutBox
                  as="button"
                  fillColor="#00b4d8"
                  className="w-full py-3.5 text-white font-display font-black text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <span>{submitting ? "Submitting..." : "Submit Application"}</span>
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
