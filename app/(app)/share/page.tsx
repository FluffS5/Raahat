import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import ShareBox from "@/components/ShareBox";

export default async function SharePage() {
  const profile = await getProfile();
  if (profile.role !== "citizen") redirect("/dashboard");
  const supabase = await createClient();
  const { data } = await supabase.from("complaint_feed").select("*").eq("status", "closed").order("updated_at", { ascending: false }).limit(30);
  const rows = (data ?? []).sort((a: any, b: any) => Number(b.is_owner) - Number(a.is_owner));
  return (
    <>
      <h2>Resolved and ready to share</h2>
      <p className="m">Only complaints confirmed by a citizen appear here. Share the good news on your own social pages.</p>
      {rows.length === 0 && <p className="empty">Nothing confirmed yet.</p>}
      {rows.map((c: any) => (
        <div className="card" key={c.id}>
          <span className="chip">{c.ticket}</span>
          {c.is_owner && <span className="chip st">Yours</span>}
          <h3 data-no-translate>{c.title}</h3>
          <div className="m" data-no-translate>{c.locality}</div>
          <ShareBox c={c} />
        </div>
      ))}
    </>
  );
}
