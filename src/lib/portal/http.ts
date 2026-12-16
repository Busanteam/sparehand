import { NextResponse } from "next/server";
import { PortalQueryError, PortalUnavailable } from "@/lib/portal/db";
import {
  PORTAL_COOKIE,
  PORTAL_MAX_AGE_SEC,
  STUDIO_COOKIE,
  studioSecret,
  verifyStudioSession,
} from "@/lib/portal/studio-session";
import { isAccessCode } from "@/lib/portal/token";

export function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    if (key !== name) continue;
    try {
      return decodeURIComponent(part.slice(eq + 1).trim());
    } catch {
      return null;
    }
  }
  return null;
}

function secureCookie() {
  return process.env.NODE_ENV === "production";
}

export function portalCodeFromRequest(request: Request): string | null {
  const code = readCookie(request, PORTAL_COOKIE);
  if (!code || !isAccessCode(code)) return null;
  return code;
}

export function studioAuthorized(request: Request): boolean {
  const secret = studioSecret();
  if (!secret) return false;
  const token = readCookie(request, STUDIO_COOKIE);
  if (!token) return false;
  return verifyStudioSession(token, secret);
}

export function withPortalCookie(response: NextResponse, code: string) {
  response.cookies.set(PORTAL_COOKIE, code, {
    httpOnly: true,
    secure: secureCookie(),
    sameSite: "strict",
    path: "/",
    maxAge: PORTAL_MAX_AGE_SEC,
  });
  response.headers.set("cache-control", "private, no-store");
  return response;
}

export function withStudioCookie(response: NextResponse, token: string) {
  response.cookies.set(STUDIO_COOKIE, token, {
    httpOnly: true,
    secure: secureCookie(),
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  response.headers.set("cache-control", "private, no-store");
  return response;
}

export function clearCookie(response: NextResponse, name: string) {
  response.cookies.set(name, "", {
    httpOnly: true,
    secure: secureCookie(),
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  response.headers.set("cache-control", "private, no-store");
  return response;
}

export function privateJson(body: unknown, status = 200) {
  const response = NextResponse.json(body, { status });
  response.headers.set("cache-control", "private, no-store");
  return response;
}

export function portalError(err: unknown) {
  if (err instanceof PortalUnavailable) {
    return privateJson({ error: "portal_unavailable" }, 503);
  }
  if (err instanceof PortalQueryError) {
    return privateJson({ error: "portal_failed" }, 500);
  }
  console.error("[portal]", "unhandled");
  return privateJson({ error: "portal_failed" }, 500);
}
