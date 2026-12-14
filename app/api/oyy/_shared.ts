import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { syncEnabled, unlock } from "@/lib/oyy";

export const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Shared guard: sync on, rate limit, a JSON body with a key that unlocks a planner. */
export async function guard(req: Request, limit: number) {
  if (!syncEnabled()) return { error: json({ error: "Sync is not switched on" }, 503) };
  if (!rateLimit("oyy:" + clientIp(req), limit)) return { error: json({ error: "Too many tries" }, 429) };
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return { error: json({ error: "Bad request" }, 400) }; }
  const key = typeof body.key === "string" ? body.key : "";
  if (key.length < 8 || key.length > 100) return { error: json({ error: "Key not recognised" }, 403) };
  const u = await unlock(key);
  if (!u) return { error: json({ error: "Key not recognised" }, 403) };
  return { body, ...u };
}
