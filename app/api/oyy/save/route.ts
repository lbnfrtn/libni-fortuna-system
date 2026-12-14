import { MAX_STATE_BYTES, oyyStore, referencedImages } from "@/lib/oyy";
import { guard, json } from "../_shared";

export const dynamic = "force-dynamic";
// Saves a buyer's planner (photos are sent separately to /api/oyy/image). Last save wins.
export async function POST(req: Request) {
  const g = await guard(req, 90);
  if ("error" in g) return g.error;
  const state = g.body.state;
  if (!state || typeof state !== "object" || Array.isArray(state)) return json({ error: "Bad request" }, 400);
  if (JSON.stringify(state).length > MAX_STATE_BYTES) return json({ error: "Planner is too large" }, 413);
  const s = oyyStore();
  await s.put(g.id, { ...g.planner, state: state as Record<string, unknown>, updatedAt: Date.now() });
  await s.keepImages(g.id, referencedImages(state as Record<string, unknown>));
  return json({ ok: true });
}
