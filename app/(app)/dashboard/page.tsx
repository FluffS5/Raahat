import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import { withPhotos } from "@/lib/data";
import { STATUS_LABEL, STATUSES, SEVERITY, priorityLevel } from "@/lib/util";
import FilterBar from "@/components/FilterBar";
import ProgressBar from "@/components/ProgressBar";

export default async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const profile = await getProfile();
  if (profile.role !== "officer") redirect("/feed");
  const sp = await searchParams;
  const f = sp.f ?? "all", loc = sp.loc ?? "", p = sp.p ?? "", sort = sp.sort ?? "pri";
  const q = (sp.q ?? "").toLowerCase().slice(0, 60);

  const supabase = await createClient();
  const [{ data }, { data: localities }] = await Promise.all([
    supabase.from("complaint_feed").select("*").eq("category", profile.department_id).limit(500),
    supabase.from("localities").select("*").order("name"),
  ]);
  const all = data ?? [];
  const n = (fn: (c: any) => boolean) => all.filter(fn).length;
  const open = (c: any) => !["resolved", "closed"].includes(c.status);
  const crit = (c: any) => priorityLevel(c.priority).cls === "h";

  const tiles: [string, string, number, string?][] = [
    ["all", "Total", all.length],
    ["new", "New / unacknowledged", n((c) => c.status === "submitted")],
    ["prog", "In progress", n((c) => c.status === "acknowledged" || c.status === "in_progress")],
    ["await", "Awaiting citizen", n((c) => c.status === "resolved")],
    ["lm", "Landmark to check", n((c) => c.landmark_check !== "verified")],
    ["crit", "Critical priority", n((c) => crit(c) && open(c)), "r"],
  ];
  const match: Record<string, (c: any) => boolean> = {
    all: () => true, new: (c) => c.status === "submitted",
    prog: (c) => c.status === "acknowledged" || c.status === "in_progress",
    await: (c) => c.status === "resolved", lm: (c) => c.landmark_check !== "verified",
    crit: (c) => crit(c) && open(c), done: (c) => !open(c),
  };
  let list = all.filter((c: any) =>
    (match[f] ?? match.all)(c) &&
    (!/^\d+$/.test(loc) || c.locality_id === Number(loc)) &&
    (!p || priorityLevel(c.priority).cls === p) &&
    (!q || (c.title + c.locality + c.landmark + c.ticket).toLowerCase().includes(q))
  );
  list.sort((a: any, b: any) =>
    sort === "new" ? +new Date(b.created_at) - +new Date(a.created_at)
    : sort === "old" ? +new Date(a.created_at) - +new Date(b.created_at)
    : sort === "sup" ? b.supports - a.supports : b.priority - a.priority);
  const rows = await withPhotos(list.slice(0, 40));

  const max = Math.max(1, all.length);
  const byStatus = STATUSES.map((s) => [STATUS_LABEL[s], n((c) => c.status === s)] as [string, number]);
  const byLoc = (localities ?? []).map((l: any) => [l.name, n((c) => c.locality_id === l.id && open(c))] as [string, number]);
  const lmax = Math.max(1, ...byLoc.map((x) => x[1]));

  return (
    <>
      <h2>{profile.departmentName} dashboard</h2>
      <div className="stats">
        {tiles.map(([k, label, v, cls]) => (
          <Link key={k} href={`/dashboard?f=${k}`} className={`stat ${cls ?? ""} ${f === k ? "on" : ""}`}><b>{v}</b>{label}</Link>
        ))}
      </div>
      <div className="two">
        <div className="card bars"><h2>Tickets by status</h2>{byStatus.map(([l, v]) => <div key={l}><span>{l}</span><i style={{ width: `${(v / max) * 100}%` }} />{v}</div>)}</div>
        <div className="card bars"><h2>Open issues by locality</h2>{byLoc.map(([l, v]) => <div key={l}><span>{l}</span><i style={{ width: `${(v / lmax) * 100}%`, background: "var(--amb)" }} />{v}</div>)}</div>
      </div>
      <FilterBar
        path="/dashboard" f={f} q={sp.q ?? ""} loc={loc} p={p} sort={sort} localities={localities ?? []} showPriority
        tabs={[["all", "All"], ["new", "New"], ["prog", "In progress"], ["await", "Awaiting citizen"], ["lm", "Landmark to check"], ["crit", "Critical"], ["done", "Resolved / closed"]]}
        sorts={[["pri", "Highest priority"], ["new", "Newest"], ["old", "Oldest"], ["sup", "Most supporters"]]}
      />
      {rows.length === 0 && <p className="empty">Nothing matches these filters.</p>}
      {rows.map((c: any) => {
        const pr = priorityLevel(c.priority);
        const thumb = c.photos.find((x: any) => x.kind === "issue");
        return (
          <div className="card" key={c.id}>
            <span className={"pr " + pr.cls}>Priority {c.priority} · {pr.label}</span>
            <span className="chip">{c.ticket}</span><span className="chip st">{STATUS_LABEL[c.status]}</span>
            <span className="chip">{c.locality}</span>
            <span className={"chip" + (c.landmark_check === "verified" ? "" : " w")}>{c.landmark_check === "verified" ? "Landmark verified" : c.landmark_check === "mismatch" ? "Landmark mismatch" : "Landmark to check"}</span>
            <div className="row" style={{ alignItems: "flex-start" }}>
              {thumb && <img src={thumb.url} alt="" style={{ width: 96, height: 72, objectFit: "cover", borderRadius: 8 }} />}
              <div style={{ flex: "1 1 200px" }}>
                <h3 style={{ marginTop: 0 }} data-no-translate>{c.title}</h3>
                <div className="m"><span data-no-translate>{c.landmark}</span> · {c.affected} affected · {c.supports} supporters · {SEVERITY[c.severity]} severity</div>
              </div>
            </div>
            <ProgressBar status={c.status} />
            <div className="row"><Link className="btn pri" href={`/ticket/${c.id}`}>Review &amp; update</Link></div>
          </div>
        );
      })}
    </>
  );
}
