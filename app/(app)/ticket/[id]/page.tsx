import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import { withPhotos, eventsFor } from "@/lib/data";
import { STATUS_LABEL, SEVERITY, priorityLevel } from "@/lib/util";
import ProgressBar from "@/components/ProgressBar";
import OwnerActions from "@/components/OwnerActions";
import OfficerControls from "@/components/OfficerControls";
import ShareBox from "@/components/ShareBox";

const KIND: Record<string, string> = { status: "Update", update: "Update", delay: "Delay", citizen: "Citizen", system: "Raahat" };

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const profile = await getProfile();
  const supabase = await createClient();
  const { data } = await supabase.from("complaint_feed").select("*").eq("id", Number(id)).maybeSingle();
  if (!data) notFound();
  const [c] = await withPhotos([data]);
  const events = await eventsFor(c.id);
  const issue = c.photos.filter((p: any) => p.kind === "issue");
  const proof = c.photos.filter((p: any) => p.kind === "resolution");
  const pr = priorityLevel(c.priority);
  const isOfficer = profile.role === "officer";
  const mineDept = isOfficer && profile.department_id === c.category;

  return (
    <>
      <div className="row"><Link className="btn" href="/feed">← Back to feed</Link></div>
      <h2 style={{ marginTop: 12 }}>Ticket {c.ticket}</h2>
      <div className={"card" + (c.is_owner && c.status === "resolved" ? " alert" : "")}>
        {isOfficer && <span className={"pr " + pr.cls}>Priority {c.priority} · {pr.label}</span>}
        <span className="chip st">{STATUS_LABEL[c.status]}</span>
        <span className="chip" data-no-translate>{c.department}</span>
        <span className="chip" data-no-translate>{c.locality}</span>
        <span className={"chip" + (c.landmark_check === "verified" ? "" : " w")}>
          {c.landmark_check === "verified" ? "Landmark verified" : c.landmark_check === "mismatch" ? "Landmark mismatch" : "Landmark pending check"}
        </span>
        {c.is_owner && <span className="chip">You filed this</span>}
        {!c.is_owner && c.is_member && <span className="chip">You joined this</span>}
        <h3 data-no-translate>{c.title}</h3>
        <div className="m">
          {c.affected} {c.affected > 1 ? "citizens" : "citizen"} affected · {SEVERITY[c.severity]} severity · {c.supports} supporters · Landmark: <span data-no-translate>{c.landmark}</span>
        </div>
        <ProgressBar status={c.status} />

        {issue.length > 0 && <div className="gal">{issue.map((p: any, i: number) => <img key={p.url} src={p.url} alt={`Photo ${i + 1} for ${c.title}`} />)}</div>}
        {proof.length > 0 && (
          <>
            <div className="m" style={{ marginTop: 10 }}><b>Resolution photos from the authority</b></div>
            <div className="gal">{proof.map((p: any, i: number) => <img key={p.url} src={p.url} alt={`Resolution photo ${i + 1}`} />)}</div>
          </>
        )}

        <div className="tl">
          {events.map((e: any) => (
            <div key={e.id} className={e.kind === "delay" ? "d" : ""}><b>{KIND[e.kind] ?? "Update"}:</b> {e.body}</div>
          ))}
        </div>

        {c.is_owner && c.status === "resolved" && <div className="row"><OwnerActions id={c.id} /></div>}
        {mineDept && <OfficerControls id={c.id} status={c.status} landmarkCheck={c.landmark_check} hasResolution={proof.length > 0} />}
        {isOfficer && !mineDept && <p className="m">This complaint belongs to {c.department}. You can view it but not change it.</p>}
      </div>

      {c.status === "closed" && profile.role === "citizen" && (
        <div className="card"><b>This one is fixed.</b><ShareBox c={c} /></div>
      )}
    </>
  );
}
