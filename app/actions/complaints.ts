"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type Result = { error: string | null; data?: any };

async function rpc(name: string, args: Record<string, any>): Promise<Result> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc(name, args);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return { error: null, data };
}

export async function createComplaint(a: {
  title: string;
  category: string;
  localityId: number;
  landmark: string;
  severity: number;
}) {
  return rpc("create_complaint", {
    p_title: a.title,
    p_category: a.category,
    p_locality: a.localityId,
    p_landmark: a.landmark,
    p_severity: a.severity,
  });
}

export async function addPhotos(id: number, kind: "issue" | "resolution", paths: string[]): Promise<Result> {
  const supabase = await createClient();
  for (const p of paths) {
    const { error } = await supabase.rpc("add_photo", { p_id: id, p_kind: kind, p_path: p });
    if (error) return { error: error.message };
  }
  revalidatePath("/", "layout");
  return { error: null };
}

// Open complaints in the same category and locality, so the citizen can join instead of duplicating.
export async function findSimilar(category: string, localityId: number) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("complaint_feed")
    .select("id, ticket, title, affected, status")
    .eq("category", category)
    .eq("locality_id", localityId)
    .neq("status", "closed")
    .order("supports", { ascending: false })
    .limit(5);
  return data ?? [];
}

export async function joinComplaint(id: number) {
  return rpc("join_complaint", { p_id: id });
}
export async function toggleVote(id: number) {
  return rpc("toggle_vote", { p_id: id });
}
export async function confirmFixed(id: number) {
  return rpc("citizen_confirm", { p_id: id });
}
export async function reopenComplaint(id: number) {
  return rpc("citizen_reopen", { p_id: id });
}
export async function officerAdvance(id: number, note: string) {
  return rpc("officer_advance", { p_id: id, p_note: note });
}
export async function officerNote(id: number, text: string, delay: boolean) {
  return rpc("officer_note", { p_id: id, p_text: text, p_delay: delay });
}
export async function officerLandmark(id: number, ok: boolean) {
  return rpc("officer_landmark", { p_id: id, p_ok: ok });
}
