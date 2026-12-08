import Link from "next/link";
import { getProfile } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { daysBetween } from "@/lib/util";
import Journey from "@/components/Journey";
import Carousel from "@/components/Carousel";

export const dynamic = "force-dynamic";

// Real numbers and real fixes from the database. Fixes appear only after an
// admin sets public_showcase = true on a closed complaint (photo moderation).
async function loadLanding() {
  const out = { total: 0, closed: 0, departments: 0, slides: [] as any[] };
  try {
    const admin = createAdminClient();
    const count = (q: any) => q.then((r: any) => r.count ?? 0);
    [out.total, out.closed, out.departments] = await Promise.all([
      count(admin.from("complaints").select("*", { count: "exact", head: true })),
      count(admin.from("complaints").select("*", { count: "exact", head: true }).eq("status", "closed")),
      count(admin.from("departments").select("*", { count: "exact", head: true })),
    ]);
    const { data: fixes } = await admin
      .from("complaints")
      .select("id, title, created_at, updated_at, localities(name)")
      .eq("status", "closed").eq("public_showcase", true)
      .order("updated_at", { ascending: false }).limit(6);
    if (fixes?.length) {
      const { data: photos } = await admin
        .from("complaint_photos").select("complaint_id, kind, path")
        .in("complaint_id", fixes.map((f: any) => f.id)).in("kind", ["issue", "resolution"])
        .order("created_at", { ascending: true });
      const paths = (photos ?? []).map((p: any) => p.path);
      const url: Record<string, string> = {};
      if (paths.length) {
        const { data: signed } = await admin.storage.from("complaint-photos").createSignedUrls(paths, 3600);
        (signed ?? []).forEach((s: any) => { if (s.signedUrl) url[s.path] = s.signedUrl; });
      }
      out.slides = fixes.map((f: any) => {
        const mine = (photos ?? []).filter((p: any) => p.complaint_id === f.id);
        const first = (k: string) => { const p = mine.find((x: any) => x.kind === k); return p ? url[p.path] : undefined; };
        return {
          ticket: "RAH-" + f.id, title: f.title, locality: f.localities?.name ?? "",
          days: daysBetween(f.created_at, f.updated_at), before: first("issue"), after: first("resolution"),
        };
      });
    }
  } catch {
    // Database not set up yet: the page still renders.
  }
  return out;
}

export default async function Landing() {
  const [profile, d] = await Promise.all([getProfile().catch(() => null), loadLanding()]);
  const pct = d.total ? Math.round((d.closed / d.total) * 100) + "%" : "—";
  return (
    <main className="wrap lp">
      <header className="top">
        <span className="logo">Raahat</span>
        {profile && <Link className="btn pri" href={profile.role === "officer" ? "/dashboard" : "/feed"}>Open the app</Link>}
      </header>

      <section className="lp-c">
        <div className="eyebrow">Civic issues, made visible</div>
        <h1>Report it. Watch it move. Confirm it’s fixed.</h1>
        <p>Every complaint gets a public trail, from the first report to the moment you say it is resolved.</p>
        {!profile && (
          <div className="hero-actions">
            <Link className="btn pri" href="/login">Log in</Link>
            <Link className="btn" href="/register">Sign up</Link>
          </div>
        )}
      </section>

      <div className="lp-stats">
        <div className="lp-stat"><b>{d.total}</b><span className="m">Issues reported</span></div>
        <div className="lp-stat"><b>{d.closed}</b><span className="m">Confirmed fixed</span></div>
        <div className="lp-stat"><b>{pct}</b><span className="m">Share confirmed fixed</span></div>
        <div className="lp-stat"><b>{d.departments}</b><span className="m">Departments onboard</span></div>
      </div>

      <h2 className="lp-sec">Real fixes, with proof</h2>
      {d.slides.length ? (
        <>
          <p className="m center">The citizen’s photo on the left, the authority’s proof photo on the right.</p>
          <Carousel slides={d.slides} />
        </>
      ) : (
        <p className="empty">Fixes confirmed by citizens will appear here.</p>
      )}

      <h2 className="lp-sec">The journey of a complaint</h2>
      <Journey />

      <h2 className="lp-sec">Who does what</h2>
      <div className="lp-three">
        <div className="lp-cd"><b>You</b><ul><li>File with photos</li><li>Join similar complaints</li><li>Confirm or reopen</li></ul></div>
        <div className="lp-cd"><b>Your neighbours</b><ul><li>Support the same issue</li><li>See progress in the feed</li><li>Names stay hidden</li></ul></div>
        <div className="lp-cd"><b>The department</b><ul><li>Reviews by priority</li><li>Posts updates</li><li>Uploads proof of the fix</li></ul></div>
      </div>
    </main>
  );
}
