import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "@/lib/adminAuth";
import { logSecurityEvent } from "@/lib/securityLog";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const SECRET_ADMIN_PATH = process.env.ADMIN_SECRET_PATH || "/evion-portal-8x4k";
const ADMIN_GATE_COOKIE = "evion_admin_gate";

const isDev = process.env.NODE_ENV !== "production";

const ADMIN_CSP = [
  "default-src 'self'",
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  isDev ? "connect-src 'self' ws: wss:" : "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

function applyAdminSecurityHeaders(res: NextResponse, isHtmlRoute: boolean): NextResponse {
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet, noimageindex");
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.headers.set("Pragma", "no-cache");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (isHtmlRoute) {
    res.headers.set("Content-Security-Policy", ADMIN_CSP);
  }
  return res;
}

function isSameOriginMutation(request: NextRequest): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite === "cross-site") {
    return false;
  }

  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser curl/API clients or same-origin requests without Origin

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const hostHeader = (
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      request.nextUrl.host
    )
      .split(",")[0]
      .trim()
      .toLowerCase();
    return originHost === hostHeader;
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith("/api/admin") || pathname.startsWith("/admin/api");

  // Block cross-site CSRF on all mutating admin endpoints
  if (isApi && MUTATING_METHODS.has(request.method.toUpperCase())) {
    if (!isSameOriginMutation(request)) {
      logSecurityEvent("csrf_blocked", { path: pathname, method: request.method });
      return applyAdminSecurityHeaders(
        NextResponse.json(
          { error: "Cross-origin state-changing request rejected." },
          { status: 403 }
        ),
        false
      );
    }
  }

  // Secret hidden admin portal URL -> rewrites to /admin and sets gate cookie
  if (pathname === SECRET_ADMIN_PATH) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = "/admin";
    const res = NextResponse.rewrite(rewriteUrl);
    res.cookies.set(ADMIN_GATE_COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return applyAdminSecurityHeaders(res, true);
  }

  // Hide /admin from anyone who hasn't entered via the secret portal URL or signed in
  if (pathname === "/admin" || (pathname.startsWith("/admin/") && !isApi)) {
    const hasGate = request.cookies.get(ADMIN_GATE_COOKIE)?.value === "1";
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const session = await verifySessionToken(token);
    if (!hasGate && !session) {
      const notFoundUrl = request.nextUrl.clone();
      notFoundUrl.pathname = "/404";
      return NextResponse.rewrite(notFoundUrl, { status: 404 });
    }
  }

  // Cryptographically verify admin session cookie before reaching /api/admin/*
  if (pathname.startsWith("/api/admin")) {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const session = await verifySessionToken(token);
    if (!session) {
      logSecurityEvent("unauthorized_api_access", { path: pathname });
      return applyAdminSecurityHeaders(
        NextResponse.json(
          { error: "Authentication required via /admin/api." },
          { status: 401 }
        ),
        false
      );
    }
  }

  const response = NextResponse.next();
  return applyAdminSecurityHeaders(response, !isApi);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*", "/evion-portal-8x4k"],
};
