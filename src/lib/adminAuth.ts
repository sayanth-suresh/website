import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "evion_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
const DATA_DIR = path.join(process.cwd(), "data");
const AUTH_FILE = path.join(DATA_DIR, "admin-auth.json");
const SECRET_FILE = path.join(DATA_DIR, ".session-secret");
const REVOKED_FILE = path.join(DATA_DIR, "revoked-sessions.json");

interface StoredAdminAuth {
  username: string;
  passwordSalt: string;
  passwordHash: string;
  tokenVersion: number;
  updatedAt: string;
}

export interface AdminSession {
  username: string;
  exp: number;
  tv: number;
  jti?: string;
}

let cachedFallbackSecret: string | null = null;

async function getSessionSecret(): Promise<string> {
  const envSecret = process.env.ADMIN_SESSION_SECRET;
  if (envSecret && envSecret.length >= 32) {
    return envSecret;
  }
  if (cachedFallbackSecret) return cachedFallbackSecret;
  try {
    const fromDisk = (await fs.readFile(SECRET_FILE, "utf8")).trim();
    if (fromDisk.length >= 32) {
      cachedFallbackSecret = fromDisk;
      return fromDisk;
    }
  } catch {
    // Generate and persist a random secret if env secret isn't set
  }
  const generated = crypto.randomBytes(32).toString("hex");
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(SECRET_FILE, generated, { encoding: "utf8", mode: 0o600 });
  cachedFallbackSecret = generated;
  return generated;
}

function constantTimeDigestEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a, "utf8").digest();
  const digestB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function safeEqualBuffer(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, actualSalt, 64, { N: 16384, r: 8, p: 1 }).toString("hex");
  return { salt: actualSalt, hash };
}

async function readStoredAuth(): Promise<StoredAdminAuth | null> {
  try {
    const raw = await fs.readFile(AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoredAdminAuth;
    if (
      parsed?.username &&
      parsed?.passwordSalt &&
      parsed?.passwordHash &&
      typeof parsed.tokenVersion === "number"
    ) {
      return parsed;
    }
    if (parsed?.username && parsed?.passwordSalt && parsed?.passwordHash) {
      return { ...parsed, tokenVersion: 1 };
    }
    return null;
  } catch {
    return null;
  }
}

async function getCurrentTokenVersion(): Promise<number> {
  const stored = await readStoredAuth();
  return stored ? stored.tokenVersion : 1;
}

export async function verifyAdminCredentials(
  usernameInput: string,
  passwordInput: string
): Promise<{ valid: boolean; username?: string; misconfigured?: boolean }> {
  const cleanUser = usernameInput.trim();
  if (!cleanUser || !passwordInput) return { valid: false };

  const stored = await readStoredAuth();
  if (stored) {
    // Always execute scrypt even on username mismatch so response timing is uniform
    const derived = hashPassword(passwordInput, stored.passwordSalt);
    const userOk = constantTimeDigestEqual(cleanUser, stored.username);
    const passOk = safeEqualBuffer(
      Buffer.from(derived.hash, "hex"),
      Buffer.from(stored.passwordHash, "hex")
    );
    if (userOk && passOk) {
      return { valid: true, username: stored.username };
    }
    return { valid: false };
  }

  const envUser = process.env.ADMIN_USERNAME;
  const envPass = process.env.ADMIN_PASSWORD;
  if (!envUser || !envPass) {
    return { valid: false, misconfigured: true };
  }

  const userOk = constantTimeDigestEqual(cleanUser, envUser);
  const passOk = constantTimeDigestEqual(passwordInput, envPass);
  return userOk && passOk ? { valid: true, username: envUser } : { valid: false };
}

export async function updateAdminCredentials(
  currentPassword: string,
  nextUsername: string,
  nextPassword: string
): Promise<{ ok: boolean; error?: string; username?: string }> {
  const cleanUser = nextUsername.trim();
  if (cleanUser.length < 3 || cleanUser.length > 64) {
    return { ok: false, error: "Username must be between 3 and 64 characters." };
  }
  if (nextPassword.length < 8 || nextPassword.length > 128) {
    return { ok: false, error: "New password must be between 8 and 128 characters." };
  }

  const session = await getAdminSession();
  if (!session) {
    return { ok: false, error: "Unauthorized session." };
  }

  const check = await verifyAdminCredentials(session.username, currentPassword);
  if (!check.valid) {
    return { ok: false, error: "Current password is incorrect." };
  }

  const prev = await readStoredAuth();
  const nextVersion = (prev?.tokenVersion || 1) + 1;
  const { salt, hash } = hashPassword(nextPassword);
  await fs.mkdir(DATA_DIR, { recursive: true });
  const record: StoredAdminAuth = {
    username: cleanUser,
    passwordSalt: salt,
    passwordHash: hash,
    tokenVersion: nextVersion,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(AUTH_FILE, JSON.stringify(record, null, 2), {
    encoding: "utf8",
    mode: 0o600,
  });
  return { ok: true, username: cleanUser };
}

export async function revokeAllAdminSessions(): Promise<boolean> {
  const session = await getAdminSession();
  if (!session) return false;

  const stored = await readStoredAuth();
  if (stored) {
    const updated: StoredAdminAuth = {
      ...stored,
      tokenVersion: stored.tokenVersion + 1,
      updatedAt: new Date().toISOString(),
    };
    await fs.writeFile(AUTH_FILE, JSON.stringify(updated, null, 2), {
      encoding: "utf8",
      mode: 0o600,
    });
    return true;
  }

  const envPass = process.env.ADMIN_PASSWORD;
  if (!envPass) return false;
  const { salt, hash } = hashPassword(envPass);
  await fs.mkdir(DATA_DIR, { recursive: true });
  const record: StoredAdminAuth = {
    username: session.username,
    passwordSalt: salt,
    passwordHash: hash,
    tokenVersion: 2,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(AUTH_FILE, JSON.stringify(record, null, 2), {
    encoding: "utf8",
    mode: 0o600,
  });
  return true;
}

let revokedCache: Map<string, number> | null = null;

async function readRevokedSessions(): Promise<Map<string, number>> {
  const nowSec = Math.floor(Date.now() / 1000);
  if (!revokedCache) {
    revokedCache = new Map<string, number>();
    try {
      const raw = await fs.readFile(REVOKED_FILE, "utf8");
      const parsed = JSON.parse(raw) as Record<string, number>;
      if (parsed && typeof parsed === "object") {
        for (const [k, exp] of Object.entries(parsed)) {
          if (typeof exp === "number" && exp > nowSec) {
            revokedCache.set(k, exp);
          }
        }
      }
    } catch {
      // No persisted revocations yet
    }
  } else {
    for (const [k, exp] of revokedCache.entries()) {
      if (exp <= nowSec) revokedCache.delete(k);
    }
  }
  return revokedCache;
}

async function persistRevokedSessions(map: Map<string, number>): Promise<void> {
  const nowSec = Math.floor(Date.now() / 1000);
  const obj: Record<string, number> = {};
  for (const [k, exp] of map.entries()) {
    if (exp > nowSec) obj[k] = exp;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(REVOKED_FILE, JSON.stringify(obj), {
    encoding: "utf8",
    mode: 0o600,
  });
}

function getTokenId(token: string, parsed?: AdminSession): string {
  if (parsed?.jti && typeof parsed.jti === "string") return parsed.jti;
  return crypto.createHash("sha256").update(token, "utf8").digest("hex");
}

export async function createSessionToken(username: string): Promise<string> {
  const [secret, tokenVersion] = await Promise.all([
    getSessionSecret(),
    getCurrentTokenVersion(),
  ]);
  const payload: AdminSession = {
    username,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    tv: tokenVersion,
    jti: crypto.randomBytes(16).toString("hex"),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<AdminSession | null> {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const secret = await getSessionSecret();
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  if (!constantTimeDigestEqual(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AdminSession;
    if (!parsed?.username || typeof parsed.exp !== "number") return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    const currentTv = await getCurrentTokenVersion();
    if (parsed.tv !== currentTv) return null;
    const revoked = await readRevokedSessions();
    if (revoked.has(getTokenId(token, parsed))) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function revokeCurrentAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return;
  const parsed = await verifySessionToken(token);
  if (!parsed) return;
  const revoked = await readRevokedSessions();
  revoked.set(getTokenId(token, parsed), parsed.exp);
  // Also index token digest in case a legacy token without jti existed
  revoked.set(crypto.createHash("sha256").update(token, "utf8").digest("hex"), parsed.exp);
  await persistRevokedSessions(revoked);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function setAdminSessionCookie(
  username: string,
  isHttps = false
): Promise<void> {
  const token = await createSessionToken(username);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: isHttps,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
