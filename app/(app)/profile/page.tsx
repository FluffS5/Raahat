import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import { updateName, signOut } from "@/app/actions/auth";

export default async function ProfilePage() {
  const profile = await getProfile();
  const supabase = await createClient();
  const isCit = profile.role === "citizen";
  const { data } = await supabase.from("complaint_feed").select("category, status, priority, is_owner, is_member");
  const all = data ?? [];
  const stats: [string, number][] = isCit
    ? [
        ["Filed", all.filter((c: any) => c.is_owner).length],
        ["Joined", all.filter((c: any) => c.is_member && !c.is_owner).length],
        ["Closed", all.filter((c: any) => c.is_owner && c.status === "closed").length],
        ["Awaiting you", all.filter((c: any) => c.is_owner && c.status === "resolved").length],
      ]
    : (() => {
        const d = all.filter((c: any) => c.category === profile.department_id);
        return [
          ["Assigned", d.length],
          ["Open", d.filter((c: any) => !["resolved", "closed"].includes(c.status)).length],
          ["Resolved", d.filter((c: any) => ["resolved", "closed"].includes(c.status)).length],
          ["Critical open", d.filter((c: any) => c.priority >= 35 && !["resolved", "closed"].includes(c.status)).length],
        ] as [string, number][];
      })();
  const rows: [string, string][] = [
    ["Name", profile.full_name], [isCit ? "Username" : "Employee ID", (isCit ? profile.username : profile.employee_id) ?? "—"],
    ["Email", profile.email ?? "—"], ["Phone", profile.phone ?? "—"],
  ];
  if (!isCit) rows.push(["Department", profile.departmentName ?? "—"]);
  return (
    <>
      <h2>Profile</h2>
      <div className="card">
        <div className="row" style={{ marginTop: 0 }}>
          <div className="avatar">{(profile.full_name || "?").slice(0, 1).toUpperCase()}</div>
          <div><h3 style={{ margin: 0 }}>{profile.full_name}</h3><span className="chip st">{isCit ? "Citizen" : "Officer · " + (profile.departmentName ?? "")}</span></div>
        </div>
        {rows.map(([k, v]) => <div key={k}><div className="m" style={{ marginTop: 8 }}>{k}</div><div>{v}</div></div>)}
      </div>
      <div className="stats">{stats.map(([k, v]) => <div className="stat" key={k}><b>{v}</b>{k}</div>)}</div>
      <div className="card">
        <h2>Edit name</h2>
        <form action={updateName} className="row" style={{ marginTop: 0 }}>
          <input name="name" defaultValue={profile.full_name} maxLength={80} aria-label="Name" />
          <button className="btn pri">Save</button>
        </form>
        <p className="m">Changing your email or phone would need a fresh OTP check, which isn’t built yet. Department and employee ID are set by the admin.</p>
      </div>
      <form action={signOut}><button className="btn bad">Sign out</button></form>
    </>
  );
}
