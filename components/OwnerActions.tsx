"use client";

import { useState, useTransition } from "react";
import { confirmFixed, reopenComplaint } from "@/app/actions/complaints";

// Shown only to the person who filed the complaint, once the authority marks it resolved.
export default function OwnerActions({ id }: { id: number }) {
  const [pending, start] = useTransition();
  const [err, setErr] = useState("");
  const run = (fn: (id: number) => Promise<{ error: string | null }>) =>
    start(async () => {
      const r = await fn(id);
      setErr(r.error ?? "");
    });
  return (
    <>
      <button className="btn pri" disabled={pending} onClick={() => run(confirmFixed)}>Confirm it’s fixed</button>
      <button className="btn bad" disabled={pending} onClick={() => run(reopenComplaint)}>Reopen</button>
      {err && <span className="err">{err}</span>}
    </>
  );
}
