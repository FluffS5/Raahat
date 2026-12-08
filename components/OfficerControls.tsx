"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { addPhotos, officerAdvance, officerLandmark, officerNote } from "@/app/actions/complaints";
import { uploadPhotos } from "./photos";

const NEXT: Record<string, string> = {
  submitted: "Acknowledged",
  acknowledged: "In progress",
  in_progress: "Resolved by authority",
};

export default function OfficerControls({
  id, status, landmarkCheck, hasResolution,
}: { id: number; status: string; landmarkCheck: string; hasResolution: boolean }) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function run(fn: () => Promise<{ error?: string | null }>) {
    setBusy(true);
    setMsg("");
    try {
      const r = await fn();
      if (r?.error) setMsg(r.error);
      else { setNote(""); router.refresh(); }
    } catch (e: any) {
      setMsg(e.message || "Something went wrong");
    }
    setBusy(false);
  }

  async function onPhotos(e: any) {
    const files: File[] = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    await run(async () => {
      const paths = await uploadPhotos(createClient(), files, id);
      return addPhotos(id, "resolution", paths);
    });
  }

  if (status === "closed") return <p className="m">Closed by the citizen.</p>;
  if (status === "resolved") return <p className="m">Waiting for the citizen to confirm or reopen.</p>;

  return (
    <div>
      {landmarkCheck !== "verified" && (
        <div className="row">
          <span className="m">Photo vs landmark:</span>
          <button className="btn pri" disabled={busy} onClick={() => run(() => officerLandmark(id, true))}>Matches</button>
          <button className="btn bad" disabled={busy} onClick={() => run(() => officerLandmark(id, false))}>Doesn’t match</button>
        </div>
      )}
      {status === "in_progress" && (
        <div className="row">
          <span className="m"><b>Resolution photo (required)</b> {hasResolution ? "· attached" : ""}</span>
          <input type="file" accept="image/*" multiple onChange={onPhotos} disabled={busy} />
        </div>
      )}
      <div className="row">
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Update or delay reason" maxLength={400} />
        <button className="btn" disabled={busy} onClick={() => run(() => officerNote(id, note, false))}>Post update</button>
        <button className="btn" disabled={busy} onClick={() => run(() => officerNote(id, note, true))}>Mark delayed</button>
        <button className="btn pri" disabled={busy} onClick={() => run(() => officerAdvance(id, note))}>
          Move to “{NEXT[status]}”
        </button>
      </div>
      {msg && <div className="err" role="alert">{msg}</div>}
    </div>
  );
}
