import Link from "next/link";
import ProgressBar from "./ProgressBar";
import SupportButton from "./SupportButton";
import OwnerActions from "./OwnerActions";
import { STATUS_LABEL, priorityLevel } from "@/lib/util";

// Photo-first feed post.
export default function FeedCard({ c, role }: { c: any; role: string }) {
  const issuePhotos = (c.photos ?? []).filter((p: any) => p.kind === "issue");
  const hero = issuePhotos[0];
  const pr = priorityLevel(c.priority);
  return (
    <div className={"card" + (c.is_owner && c.status === "resolved" ? " alert" : "")}>
      <div className="fh">
        {hero && <img className="fh-img" src={hero.url} alt={"Photo for " + c.title} />}
        <div className="fh-top">
          <span className="chip">{STATUS_LABEL[c.status]}</span>
          {role === "officer" && <span className={"pr " + pr.cls}>Priority {c.priority} · {pr.label}</span>}
        </div>
        <div>
          <h3 data-no-translate>{c.title}</h3>
          <div className="m" data-no-translate>{c.locality} · {c.landmark}</div>
        </div>
      </div>
      <ProgressBar status={c.status} />
      <div className="row">
        {role === "citizen" ? (
          <SupportButton id={c.id} count={c.supports} voted={c.has_voted} />
        ) : (
          <span className="m">Supporters: {c.supports}</span>
        )}
        {c.is_owner && c.status === "resolved" && <OwnerActions id={c.id} />}
        <Link className="btn" href={`/ticket/${c.id}`}>Open ticket</Link>
      </div>
      <div className="m" style={{ marginTop: 8 }}>
        <span data-no-translate>{c.ticket} · @{c.department}</span> · {c.affected} affected
        {issuePhotos.length > 1 ? ` · ${issuePhotos.length} photos` : ""}
        {c.is_owner ? " · You filed this" : c.is_member ? " · You joined this" : ""}
      </div>
      {c.latest && <div className="m"><span>Latest:</span> <span data-no-translate>{c.latest}</span></div>}
    </div>
  );
}
