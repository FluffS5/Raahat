import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import { redirect } from "next/navigation";
import TicketLookup from "@/components/TicketLookup";
import ProgressBar from "@/components/ProgressBar";
import { STATUS_LABEL } from "@/lib/util";

export default async function MinePage() {
  const profile = await getProfile();
  if (profile.role !== "citizen") redirect("/dashboard");
  const supabase = await createClient();
  const { data } = await supabase.from("complaint_feed").select("*").eq("is_member", true).order("created_at", { ascending: false });
  const rows = data ?? [];
  return (
    <>
      <h2>My complaints</h2>
      <TicketLookup />
      {rows.length === 0 && <p className="empty">You haven’t filed or joined any complaints yet.</p>}
      {rows.map((c: any) => (
        <div key={c.id} className={"card" + (c.is_owner && c.status === "resolved" ? " alert" : "")}>
          <span className="chip">{c.ticket}</span>
          <span className="chip st">{STATUS_LABEL[c.status]}</span>
          <span className="chip">{c.is_owner ? "You filed this" : "You joined this"}</span>
          <h3 data-no-translate>{c.title}</h3>
          <div className="m"><span data-no-translate>{c.locality}</span> · {c.affected} affected</div>
          <ProgressBar status={c.status} />
          <div className="row">
            <Link className="btn pri" href={`/ticket/${c.id}`}>Open ticket</Link>
            {c.is_owner && c.status === "resolved" && <span className="m">Needs your confirmation</span>}
          </div>
        </div>
      ))}
    </>
  );
}
