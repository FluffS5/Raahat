"use client";

import { useState } from "react";

function text(c: any, k: number) {
  if (k === 1) return `Fixed: ${c.title} (${c.locality}). Ticket ${c.ticket} via Raahat.`;
  if (k === 2)
    return `Update from my neighbourhood: “${c.title}” near ${c.landmark}, ${c.locality}, was reported by ${c.affected} resident${c.affected > 1 ? "s" : ""}. After photo proof, status updates and my confirmation, it’s now resolved. Ticket ${c.ticket}. #Raahat #CivicTech`;
  return `Thank you ${c.department} for fixing “${c.title}” near ${c.landmark}, ${c.locality}. Ticket ${c.ticket}, tracked on Raahat. #Raahat`;
}

// Editable post the citizen can send to their own social pages.
export default function ShareBox({ c }: { c: any }) {
  const [val, setVal] = useState(text(c, 0));
  const [copied, setCopied] = useState(false);

  function open(net: string) {
    const t = encodeURIComponent(val);
    const u = encodeURIComponent(window.location.origin);
    const url =
      net === "wa" ? "https://wa.me/?text=" + t
      : net === "x" ? "https://twitter.com/intent/tweet?text=" + t
      : net === "fb" ? `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${t}`
      : `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    window.open(url, "_blank", "noopener");
  }

  async function copy() {
    try { await navigator.clipboard.writeText(val); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  }

  return (
    <div>
      <label htmlFor={`sx${c.id}`}>Your post (edit it as you like)</label>
      <textarea id={`sx${c.id}`} rows={4} value={val} onChange={(e) => setVal(e.target.value)} />
      <div className="row">
        <span className="m">Style:</span>
        <button className="btn" onClick={() => setVal(text(c, 0))}>Thankful</button>
        <button className="btn" onClick={() => setVal(text(c, 1))}>Short</button>
        <button className="btn" onClick={() => setVal(text(c, 2))}>Detailed</button>
      </div>
      <div className="row">
        <span className="m">Post to:</span>
        <button className="btn pri" onClick={() => open("wa")}>WhatsApp</button>
        <button className="btn pri" onClick={() => open("x")}>X</button>
        <button className="btn pri" onClick={() => open("fb")}>Facebook</button>
        <button className="btn pri" onClick={() => open("li")}>LinkedIn</button>
        <button className="btn" onClick={copy}>{copied ? "Copied" : "Copy text"}</button>
      </div>
      <p className="m">Links open each site’s own post screen. Photos can’t be attached automatically, so add them there if you like. LinkedIn only takes a link, so paste the text yourself.</p>
    </div>
  );
}
