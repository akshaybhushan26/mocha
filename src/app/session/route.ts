import { NextRequest, NextResponse } from "next/server";
import { matches, issue, cookie, lifetime } from "@/lib/auth";
const attempts = new Map<string, { failures: number; until: number }>();
function handle(req: NextRequest, logout = false) {
  const origin = req.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    req.headers.get("host") !== new URL(origin).host ||
    req.headers.get("x-letter") !== "1"
  )
    return new Response(null, { status: 403 });
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(cookie, logout ? "" : issue(), {
    path: "/",
    httpOnly: true,
    sameSite: "strict",
    secure:
      process.env.NODE_ENV === "production" ||
      req.nextUrl.protocol === "https:",
    maxAge: logout ? 0 : lifetime,
  });
  return response;
}
export async function POST(req: NextRequest) {
  if (
    req.headers.get("x-letter") !== "1" ||
    Number(req.headers.get("content-length")) > 512
  )
    return new Response(null, { status: 400 });
  const ip = process.env.VERCEL
    ? req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown"
    : "local";
  const input = await req.text();
  const now = Date.now();
  for (const [key, entry] of attempts)
    if (entry.until <= now) attempts.delete(key);
  const entry = attempts.get(ip) ?? { failures: 0, until: now + 60000 };
  if (entry.failures >= 6) return new Response(null, { status: 429 });
  if (!matches(input)) {
    entry.failures++;
    attempts.set(ip, entry);
    return new Response(null, { status: 401 });
  }
  attempts.delete(ip);
  return handle(req);
}
export function DELETE(req: NextRequest) {
  return handle(req, true);
}
