import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import { withPhotos } from "@/lib/data";
import FeedCard from "@/components/FeedCard";
import FilterBar from "@/components/FilterBar";

export default async function FeedPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const f = sp.f ?? "all", loc = sp.loc ?? "", sort = sp.sort ?? "pri";
  const q = (sp.q ?? "").replace(/[,()%*\\]/g, "").slice(0, 60);
  const profile = await getProfile();
  const supabase = await createClient();

  let query = supabase.from("complaint_feed").select("*").limit(60);
  if (f === "act") query = query.in("status", ["submitted", "acknowledged", "in_progress"]);
  if (f === "done") query = query.in("status", ["resolved", "closed"]);
  if (/^\d+$/.test(loc)) query = query.eq("locality_id", Number(loc));
  if (q) query = query.or(`title.ilike.%${q}%,landmark.ilike.%${q}%,ticket.ilike.%${q}%`);
  query = sort === "new"
    ? query.order("created_at", { ascending: false })
    : query.order("priority", { ascending: false }).order("created_at", { ascending: false });

  const [{ data }, { data: localities }] = await Promise.all([query, supabase.from("localities").select("*").order("name")]);
  const rows = await withPhotos(data ?? []);
  const waiting = rows.filter((c: any) => c.is_owner && c.status === "resolved").length;

  return (
    <>
      <h2>{profile.role === "officer" ? "Public feed" : "Community feed"}</h2>
      {waiting > 0 && (
        <div className="card alert">
          <b>{waiting} complaint{waiting > 1 ? "s" : ""} waiting for your confirmation.</b> Confirm or reopen below.
        </div>
      )}
      <FilterBar
        path="/feed" f={f} q={q} loc={loc} sort={sort} localities={localities ?? []}
        tabs={[["all", "All"], ["act", "Active"], ["done", "Resolved"]]}
        sorts={[["pri", "Top priority"], ["new", "Newest"]]}
      />
      {rows.length ? rows.map((c: any) => <FeedCard key={c.id} c={c} role={profile.role} />) : <p className="empty">No complaints match.</p>}
    </>
  );
}
