import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "gott_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SKIPCASH_KEY_SECRET ||
    "gottqatar-admin-fallback-secret-2026"
  );
}

export function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "admin@gottqatar.com",
    password: process.env.ADMIN_PASSWORD || "GottAdmin@2026",
  };
}

export function createSessionToken(email: string): string {
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { email: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as {
      email?: string;
      exp?: number;
    };
    if (!parsed.email || !parsed.exp || Date.now() > parsed.exp) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export function getAdminFromRequest(req: NextRequest): { email: string } | null {
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(cookieToken);
}
