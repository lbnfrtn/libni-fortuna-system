import { oyyStore, readState } from "@/lib/oyy";
import { guard, json } from "../_shared";

export const dynamic = "force-dynamic";
// Opens a buyer's planner: checks their Payhip key, returns their saved year and photos.
export async function POST(req: Request) {
  const g = await guard(req, 20);
  if ("error" in g) return g.error;
  const state = readState(g.planner);
  const images = state ? await oyyStore().images(g.id) : {};
  return json({ state, images });
}
