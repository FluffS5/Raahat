import { NextResponse, after } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { runLandmarkCheck } from "@/lib/landmark";

export const maxDuration = 60;

// Called by the browser right after a complaint is filed.
// Only the person who filed the complaint can trigger the check.
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = Number(id);
  if (!Number.isInteger(n)) return NextResponse.json({ error: "bad id" }, { status: 400 });
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { data } = await supabase.from("complaint_feed").select("id, is_owner").eq("id", n).maybeSingle();
  if (!data?.is_owner) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  after(() => runLandmarkCheck(n));
  return NextResponse.json({ ok: true });
}
