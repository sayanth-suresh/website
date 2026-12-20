export type SecurityEventType =
  | "admin_login_success"
  | "admin_login_failed"
  | "admin_login_locked"
  | "admin_logout"
  | "admin_credentials_changed"
  | "admin_sessions_revoked"
  | "csrf_blocked"
  | "unauthorized_api_access"
  | "upload_rejected"
  | "upload_deleted";

export function logSecurityEvent(
  event: SecurityEventType,
  meta: Record<string, string | number | boolean | undefined> = {}
): void {
  const safeMeta: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(meta)) {
    if (v === undefined) continue;
    // Never log passwords, secrets, or session tokens
    if (/pass|secret|token|cookie|auth/i.test(k)) continue;
    safeMeta[k] = typeof v === "string" ? v.slice(0, 120) : v;
  }

  const line = JSON.stringify({
    level: event.includes("failed") || event.includes("locked") || event.includes("blocked") || event.includes("rejected") || event.includes("unauthorized")
      ? "warn"
      : "info",
    tag: "EVION_SECURITY",
    event,
    ts: new Date().toISOString(),
    ...safeMeta,
  });

  if (line.includes('"warn"')) {
    console.warn(line);
  } else if (process.env.NODE_ENV !== "production") {
    console.info(line);
  }
}
