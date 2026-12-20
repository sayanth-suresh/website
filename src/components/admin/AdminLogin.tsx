"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";

interface AdminLoginProps {
  onSuccess: (username: string) => void;
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/admin/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      onSuccess(data.username || username);
    } catch {
      setError("Could not reach /admin/api. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06283d] relative flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Subtle geometric paper-fold background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, #00b4d8 0%, transparent 45%), radial-gradient(circle at 80% 80%, #7ee3ce 0%, transparent 45%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-[0_28px_64px_rgba(0,0,0,0.45)] border border-white/20 overflow-hidden">
        {/* Top Accent Banner */}
        <div className="bg-[#00b4d8] px-6 py-6 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-black uppercase tracking-[0.2em] bg-[#06283d]/80 text-[#7ee3ce] px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>/admin/api Gate</span>
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-bold text-white/90 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Site</span>
            </Link>
          </div>

          <h1 className="font-display font-black text-3xl uppercase tracking-tight mt-4 leading-none">
            EVION Admin Studio
          </h1>
          <p className="text-xs sm:text-sm text-white/90 mt-1.5">
            Sign in via protected API session to edit site content and manage enquiries.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
              Admin Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                autoComplete="username"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#f8fbfd] border border-neutral-200 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8] focus:ring-2 focus:ring-[#00b4d8]/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#06283d] hover:bg-[#00b4d8] disabled:opacity-60 text-white font-display font-black text-sm uppercase tracking-wider shadow-lg transition-all cursor-pointer"
          >
            {loading ? "Authenticating..." : "Sign In to Dashboard"}
          </button>

          <p className="text-[11px] text-center text-neutral-400">
            Session protected with HttpOnly HMAC-SHA256 cookie via <code className="text-neutral-600">/admin/api</code>.
          </p>
        </form>
      </div>
    </div>
  );
}
