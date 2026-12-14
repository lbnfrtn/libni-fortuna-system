import { MAX_IMAGE_BYTES, MAX_IMAGES, oyyStore, validImgId } from "@/lib/oyy";
import { guard, json } from "../_shared";

export const dynamic = "force-dynamic";
// Stores one vision-board photo (already shrunk to a small JPEG in the browser).
export async function POST(req: Request) {
  const g = await guard(req, 60);
  if ("error" in g) return g.error;
  const { id, src } = g.body as { id?: unknown; src?: unknown };
  if (!validImgId(id)) return json({ error: "Bad request" }, 400);
  if (typeof src !== "string" || !/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(src)) return json({ error: "Bad image" }, 400);
  if (src.length > MAX_IMAGE_BYTES) return json({ error: "Photo is too large" }, 413);
  const s = oyyStore();
  const have = await s.images(g.id);
  if (!have[id] && Object.keys(have).length >= MAX_IMAGES) return json({ error: "Too many photos" }, 413);
  await s.putImage(g.id, id, src);
  return json({ ok: true });
}
