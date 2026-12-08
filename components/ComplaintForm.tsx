"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { createComplaint, findSimilar, joinComplaint, addPhotos } from "@/app/actions/complaints";
import { uploadPhotos } from "./photos";

export default function ComplaintForm({ departments, localities }: { departments: any[]; localities: any[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(departments[0]?.id ?? "");
  const [locality, setLocality] = useState(String(localities[0]?.id ?? ""));
  const [landmark, setLandmark] = useState("");
  const [severity, setSeverity] = useState("2");
  const [files, setFiles] = useState<File[]>([]);
  const [matches, setMatches] = useState<any[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const previews = files.map((f) => URL.createObjectURL(f));

  function pick(e: any) {
    const next = [...files, ...Array.from<File>(e.target.files || [])].slice(0, 4);
    setFiles(next);
    e.target.value = "";
  }

  async function submit() {
    setErr("");
    if (title.trim().length < 3) return setErr("Describe the problem in a few words.");
    if (landmark.trim().length < 2) return setErr("Add a nearby landmark.");
    if (!files.length) return setErr("Please add at least one photo.");
    setBusy(true);
    const similar = await findSimilar(category, Number(locality));
    setBusy(false);
    if (similar.length) return setMatches(similar);
    await file();
  }

  async function file() {
    setBusy(true);
    setErr("");
    const r = await createComplaint({
      title, category, localityId: Number(locality), landmark, severity: Number(severity),
    });
    if (r.error) { setBusy(false); return setErr(r.error); }
    const id = r.data as number;
    try {
      const paths = await uploadPhotos(createClient(), files, id);
      const a = await addPhotos(id, "issue", paths);
      if (a.error) throw new Error(a.error);
      fetch(`/api/landmark/${id}`, { method: "POST" }); // AI landmark check runs in the background
    } catch (e: any) {
      alert("Your complaint was filed, but the photos did not upload: " + (e.message || "unknown error"));
    }
    router.push(`/ticket/${id}`);
    router.refresh();
  }

  async function join(id: number) {
    setBusy(true);
    const r = await joinComplaint(id);
    if (r.error) { setBusy(false); return setErr(r.error); }
    router.push(`/ticket/${id}`);
    router.refresh();
  }

  return (
    <>
      <div className="card">
        <h2>File a complaint</h2>
        <label htmlFor="t">What is the problem?</label>
        <input id="t" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Broken drain cover on the lane" maxLength={140} />
        <label htmlFor="c">Category</label>
        <select id="c" value={category} onChange={(e) => setCategory(e.target.value)}>
          {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <label htmlFor="l">Locality</label>
        <select id="l" value={locality} onChange={(e) => setLocality(e.target.value)}>
          {localities.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <label htmlFor="m">Nearest landmark (AI checks it against your photos)</label>
        <input id="m" value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="e.g. Opposite the bus stop" maxLength={120} />
        <label htmlFor="s">Severity</label>
        <select id="s" value={severity} onChange={(e) => setSeverity(e.target.value)}>
          <option value="1">Low</option><option value="2">Medium</option><option value="3">High</option>
        </select>
        <label htmlFor="p">Photos (up to 4: the issue, plus one showing the landmark)</label>
        <input id="p" type="file" accept="image/*" multiple onChange={pick} disabled={files.length >= 4} />
        <div className="gal">
          {previews.map((src, i) => (
            <div className="thumb" key={src}>
              <img src={src} alt={`Upload ${i + 1}`} />
              <button type="button" aria-label="Remove photo" onClick={() => setFiles(files.filter((_, k) => k !== i))}>×</button>
            </div>
          ))}
        </div>
        {err && <div className="err" role="alert">{err}</div>}
        <div className="row"><button className="btn pri" disabled={busy} onClick={submit}>{busy ? "Working…" : "Submit"}</button></div>
      </div>

      {matches && (
        <div className="card">
          <h2>Similar complaints near you</h2>
          <p className="m">Others in this locality already reported this kind of issue. Is yours the same?</p>
          {matches.map((c) => (
            <div className="match" key={c.id}>
              <h3>{c.title}</h3>
              <div className="m">{c.ticket} · Reported by {c.affected} citizen{c.affected > 1 ? "s" : ""} (names hidden)</div>
              <div className="row"><button className="btn pri" disabled={busy} onClick={() => join(c.id)}>Yes, same issue: add me</button></div>
            </div>
          ))}
          <div className="row"><button className="btn" disabled={busy} onClick={file}>No, file mine as a new complaint</button></div>
        </div>
      )}
    </>
  );
}
