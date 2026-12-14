import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

// ============================================================================
// Own Your Year — synced planners.
//
// The planner itself is sold on Payhip (Libni's choice, Dec 2026). Each sale
// gets a unique Payhip license key; the buyer types it once per device and
// this store keeps their planner so phone, iPad and laptop show the same year.
//
// Nothing here touches orders, payments, email or the CRM.
//
// Two adapters, like lib/store.ts:
//   - "file"      : JSON under /data/oyy for local dev + tests (mock Payhip).
//   - "firestore" : production, collections oyy_planners + oyy_images.
// Vision-board photos live in their own docs so a planner never nears
// Firestore's 1MB document limit.
// ============================================================================

export const OYY_PRODUCT_LINK = "xCKn0"; // payhip.com/b/xCKn0
export const MAX_STATE_BYTES = 400_000;
export const MAX_IMAGE_BYTES = 450_000;
export const MAX_IMAGES = 40; // across all years
const REVERIFY_MS = 7 * 24 * 3600 * 1000;

export type Planner = {
  email: string | null;
  verifiedAt: number;
  updatedAt: number;
  state: Record<string, unknown> | null;
};

export interface OyyStore {
  get(id: string): Promise<Planner | null>;
  put(id: string, p: Planner): Promise<void>;
  images(id: string): Promise<Record<string, string>>;
  putImage(id: string, imgId: string, src: string): Promise<void>;
  keepImages(id: string, keep: string[]): Promise<void>;
}

/** Planners are stored under a hash of the key, never the key itself. */
export const plannerId = (key: string) => createHash("sha256").update("oyy:" + normalizeKey(key)).digest("hex").slice(0, 40);
export const normalizeKey = (key: string) => key.trim().toUpperCase().replace(/\s+/g, "");
export const validImgId = (id: unknown): id is string => typeof id === "string" && /^[a-z0-9_-]{1,40}$/i.test(id);

// ---------------------------------------------------------------- file adapter
const DIR = path.join(process.cwd(), "data", "oyy");
class FileOyy implements OyyStore {
  private f(name: string) { return path.join(DIR, name.replace(/[^a-z0-9_.-]/gi, "")); }
  private async read<T>(name: string, fallback: T): Promise<T> {
    try { return JSON.parse(await fs.readFile(this.f(name), "utf8")) as T; }
    catch (e: unknown) { if ((e as NodeJS.ErrnoException).code === "ENOENT") return fallback; throw e; }
  }
  private async write(name: string, v: unknown) { await fs.mkdir(DIR, { recursive: true }); await fs.writeFile(this.f(name), JSON.stringify(v), "utf8"); }
  get(id: string) { return this.read<Planner | null>(`${id}.json`, null); }
  put(id: string, p: Planner) { return this.write(`${id}.json`, p); }
  images(id: string) { return this.read<Record<string, string>>(`${id}.images.json`, {}); }
  async putImage(id: string, imgId: string, src: string) { const all = await this.images(id); all[imgId] = src; await this.write(`${id}.images.json`, all); }
  async keepImages(id: string, keep: string[]) {
    const all = await this.images(id); const next: Record<string, string> = {};
    for (const k of keep) if (all[k]) next[k] = all[k];
    await this.write(`${id}.images.json`, next);
  }
}

// ------------------------------------------------------------ firestore adapter
/* eslint-disable @typescript-eslint/no-explicit-any */
class FirestoreOyy implements OyyStore {
  private db: any = null;
  private async fs(): Promise<any> {
    if (this.db) return this.db;
    const appPkg = "firebase-admin/app";
    const fsPkg = "firebase-admin/firestore";
    const appMod: any = await import(/* webpackIgnore: true */ appPkg);
    const fsMod: any = await import(/* webpackIgnore: true */ fsPkg);
    if (!appMod.getApps().length) {
      const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
      const credential = raw ? appMod.cert(raw.trim().startsWith("{") ? JSON.parse(raw) : raw) : undefined;
      appMod.initializeApp({ credential, projectId: process.env.FIREBASE_PROJECT_ID });
      fsMod.getFirestore().settings({ ignoreUndefinedProperties: true });
    }
    this.db = fsMod.getFirestore();
    return this.db;
  }
  async get(id: string) { const d = await (await this.fs()).collection("oyy_planners").doc(id).get(); return d.exists ? (d.data() as Planner) : null; }
  async put(id: string, p: Planner) {
    // state is stored as a JSON string: the planner's nested arrays/objects are free-form.
    await (await this.fs()).collection("oyy_planners").doc(id).set({ ...p, state: p.state ? JSON.stringify(p.state) : null });
  }
  async images(id: string) {
    const snap = await (await this.fs()).collection("oyy_images").where("owner", "==", id).get();
    const out: Record<string, string> = {};
    snap.docs.forEach((d: any) => { const v = d.data(); out[v.imgId] = v.src; });
    return out;
  }
  async putImage(id: string, imgId: string, src: string) {
    await (await this.fs()).collection("oyy_images").doc(`${id}_${imgId}`).set({ owner: id, imgId, src, at: Date.now() });
  }
  async keepImages(id: string, keep: string[]) {
    const db = await this.fs();
    const snap = await db.collection("oyy_images").where("owner", "==", id).get();
    await Promise.all(snap.docs.filter((d: any) => !keep.includes(d.data().imgId)).map((d: any) => d.ref.delete()));
  }
}
/* eslint-enable @typescript-eslint/no-explicit-any */

let _s: OyyStore | null = null;
export function oyyStore(): OyyStore {
  if (_s) return _s;
  _s = process.env.ORDER_STORE === "firestore" ? new FirestoreOyy() : new FileOyy();
  return _s;
}
export function setOyyStore(s: OyyStore | null) { _s = s; }

/** Firestore's planner doc keeps state as a string; the file store keeps an object. */
export function readState(p: Planner | null): Record<string, unknown> | null {
  if (!p || !p.state) return null;
  return typeof p.state === "string" ? JSON.parse(p.state) : p.state;
}

/**
 * Sync is on only when keys can be checked AND planners can be kept durably.
 * On Vercel without Firestore the file store would vanish, so sync stays off
 * and the planner simply keeps working on each device, as before.
 */
export function syncEnabled(): boolean {
  const durable = process.env.ORDER_STORE === "firestore" || !process.env.VERCEL;
  const canVerify = Boolean(process.env.PAYHIP_OYY_SECRET) || !process.env.VERCEL;
  return durable && canVerify;
}

/** Checks a key with Payhip. Mock mode (no secret, local only): keys starting TEST- pass. */
export async function verifyKey(key: string, fetchImpl: typeof fetch = fetch): Promise<{ ok: boolean; email: string | null }> {
  const k = normalizeKey(key);
  const secret = process.env.PAYHIP_OYY_SECRET;
  if (!secret) {
    if (process.env.VERCEL) return { ok: false, email: null };
    return { ok: k.startsWith("TEST-"), email: k.startsWith("TEST-") ? "test@example.com" : null };
  }
  const r = await fetchImpl(`https://payhip.com/api/v2/license/verify?license_key=${encodeURIComponent(k)}`, {
    headers: { "product-secret-key": secret },
    cache: "no-store",
  });
  if (!r.ok) return { ok: false, email: null };
  const text = await r.text();
  if (!text.trim()) return { ok: false, email: null };
  let j: { data?: { enabled?: boolean; product_link?: string; buyer_email?: string } } = {};
  try { j = JSON.parse(text); } catch { return { ok: false, email: null }; }
  const d = j.data;
  const ok = Boolean(d && d.enabled === true && (!d.product_link || d.product_link === OYY_PRODUCT_LINK));
  return { ok, email: ok ? d?.buyer_email ?? null : null };
}

/** Returns the planner for a key, checking the key with Payhip on first use and weekly after. */
export async function unlock(key: string, fetchImpl: typeof fetch = fetch): Promise<{ id: string; planner: Planner } | null> {
  const id = plannerId(key);
  const s = oyyStore();
  const existing = await s.get(id);
  if (existing && Date.now() - existing.verifiedAt < REVERIFY_MS) return { id, planner: existing };
  const v = await verifyKey(key, fetchImpl);
  if (!v.ok) return null;
  const planner: Planner = existing
    ? { ...existing, verifiedAt: Date.now() }
    : { email: v.email, verifiedAt: Date.now(), updatedAt: 0, state: null };
  await s.put(id, { ...planner, state: readState(planner) });
  return { id, planner };
}

/** Image ids referenced by a planner state. */
export function referencedImages(state: Record<string, unknown>): string[] {
  const ids: string[] = [];
  const years = (state.years ?? {}) as Record<string, { board?: { id?: string; type?: string }[] }>;
  for (const y of Object.values(years)) for (const t of y?.board ?? []) if (t?.type === "img" && validImgId(t.id)) ids.push(t.id);
  return ids;
}
