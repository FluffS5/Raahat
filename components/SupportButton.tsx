"use client";

import { useTransition } from "react";
import { toggleVote } from "@/app/actions/complaints";

export default function SupportButton({ id, count, voted }: { id: number; count: number; voted: boolean }) {
  const [pending, start] = useTransition();
  return (
    <button className={"btn" + (voted ? " pri" : "")} disabled={pending} onClick={() => start(async () => { await toggleVote(id); })}>
      ▲ I see this too ({count})
    </button>
  );
}
