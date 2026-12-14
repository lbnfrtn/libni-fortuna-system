import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { normalizeKey, plannerId, referencedImages, setOyyStore, unlock, verifyKey, type OyyStore, type Planner } from "@/lib/oyy";

class MemOyy implements OyyStore {
  p = new Map<string, Planner>(); im = new Map<string, Record<string, string>>();
  async get(id: string) { return this.p.get(id) ?? null; }
  async put(id: string, v: Planner) { this.p.set(id, v); }
  async images(id: string) { return { ...(this.im.get(id) ?? {}) }; }
  async putImage(id: string, i: string, s: string) { this.im.set(id, { ...(this.im.get(id) ?? {}), [i]: s }); }
  async keepImages(id: string, keep: string[]) { const a = this.im.get(id) ?? {}; this.im.set(id, Object.fromEntries(Object.entries(a).filter(([k]) => keep.includes(k)))); }
}

const ok = (data: unknown) => (async () => new Response(JSON.stringify({ data }), { status: 200 })) as unknown as typeof fetch;

describe("Own Your Year sync", () => {
  beforeEach(() => { setOyyStore(new MemOyy()); vi.stubEnv("PAYHIP_OYY_SECRET", "s"); vi.stubEnv("VERCEL", ""); });
  afterEach(() => { setOyyStore(null); vi.unstubAllEnvs(); });

  it("treats keys the same regardless of case and spaces", () => {
    expect(normalizeKey(" abcde-12345 ")).toBe("ABCDE-12345");
    expect(plannerId("abcde-12345")).toBe(plannerId("ABCDE-12345 "));
  });

  it("accepts an enabled key for this product only", async () => {
    expect((await verifyKey("K1-AAAAAAAA", ok({ enabled: true, product_link: "xCKn0", buyer_email: "a@b.co" }))).ok).toBe(true);
    expect((await verifyKey("K1-AAAAAAAA", ok({ enabled: false, product_link: "xCKn0" }))).ok).toBe(false);
    expect((await verifyKey("K1-AAAAAAAA", ok({ enabled: true, product_link: "OTHER" }))).ok).toBe(false);
    const empty = (async () => new Response("", { status: 200 })) as unknown as typeof fetch;
    expect((await verifyKey("K1-AAAAAAAA", empty)).ok).toBe(false);
  });

  it("creates a planner on first unlock and reuses it without calling Payhip again", async () => {
    const f = vi.fn(ok({ enabled: true, product_link: "xCKn0", buyer_email: "a@b.co" }));
    const a = await unlock("KEY-11111111", f as unknown as typeof fetch);
    const b = await unlock("key-11111111", f as unknown as typeof fetch);
    expect(a?.id).toBe(b?.id);
    expect(a?.planner.email).toBe("a@b.co");
    expect(f).toHaveBeenCalledTimes(1);
  });

  it("refuses unknown keys", async () => {
    const empty = (async () => new Response("", { status: 200 })) as unknown as typeof fetch;
    expect(await unlock("NOPE-00000000", empty)).toBeNull();
  });

  it("finds the photos a planner still uses", () => {
    expect(referencedImages({ years: { 2027: { board: [{ id: "e1", type: "img" }, { id: "w", type: "words" }] }, 2028: { board: [{ id: "e2", type: "img" }] } } })).toEqual(["e1", "e2"]);
  });

  it("never lets sync run on Vercel without a Payhip secret", async () => {
    vi.stubEnv("PAYHIP_OYY_SECRET", ""); vi.stubEnv("VERCEL", "1");
    expect((await verifyKey("TEST-12345678")).ok).toBe(false);
  });
});
