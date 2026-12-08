import { STATUSES, STATUS_LABEL } from "@/lib/util";

export default function ProgressBar({ status }: { status: string }) {
  const i = (STATUSES as readonly string[]).indexOf(status);
  return (
    <div className="bar" title={STATUS_LABEL[status]}>
      {STATUSES.map((s, k) => (
        <i key={s} className={k <= i ? "f" : ""} />
      ))}
    </div>
  );
}
