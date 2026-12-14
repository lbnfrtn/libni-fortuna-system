import { syncEnabled } from "@/lib/oyy";
import { json } from "../_shared";

export const dynamic = "force-dynamic";
export async function GET() {
  return json({ sync: syncEnabled() });
}
