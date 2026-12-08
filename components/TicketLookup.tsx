"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TicketLookup() {
  const router = useRouter();
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  function go() {
    const m = /(\d+)/.exec(v);
    if (!m) return setErr("Enter a ticket ID like RAH-1002.");
    router.push(`/ticket/${m[1]}`);
  }
  return (
    <div className="card">
      <label htmlFor="tk">Track any ticket by its ID</label>
      <div className="row">
        <input id="tk" value={v} onChange={(e) => setV(e.target.value)} placeholder="e.g. RAH-1002" onKeyDown={(e) => e.key === "Enter" && go()} />
        <button className="btn pri" onClick={go}>Open ticket</button>
      </div>
      {err && <div className="err">{err}</div>}
    </div>
  );
}
