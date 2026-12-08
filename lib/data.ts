import { createClient } from "@/lib/supabase/server";

const BUCKET = "complaint-photos";

// Adds signed photo links ({ kind, url }) to each complaint row.
export async function withPhotos(rows: any[]) {
  if (!rows.length) return rows;
  const supabase = await createClient();
  const { data: photos } = await supabase
    .from("photo_feed")
    .select("complaint_id, kind, path")
    .in("complaint_id", rows.map((r) => r.id))
    .order("created_at", { ascending: true });
  const list = photos ?? [];
  const urlByPath: Record<string, string> = {};
  if (list.length) {
    const { data: signed } = await supabase.storage
      .from(BUCKET)
      .createSignedUrls(list.map((p: any) => p.path), 3600);
    (signed ?? []).forEach((s: any) => {
      if (s.signedUrl) urlByPath[s.path] = s.signedUrl;
    });
  }
  return rows.map((r) => ({
    ...r,
    photos: list
      .filter((p: any) => p.complaint_id === r.id && urlByPath[p.path])
      .map((p: any) => ({ kind: p.kind, url: urlByPath[p.path] })),
  }));
}

export async function eventsFor(id: number) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("event_feed")
    .select("id, kind, body, status, created_at")
    .eq("complaint_id", id)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  return data ?? [];
}
