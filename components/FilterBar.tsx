"use client";

// Search and filter form. It reloads the page with the choices in the address bar.
export default function FilterBar({
  path, f, q, loc, sort, p, tabs, localities, showPriority, sorts,
}: {
  path: string; f: string; q: string; loc: string; sort: string; p?: string;
  tabs: [string, string][]; localities: any[]; showPriority?: boolean; sorts: [string, string][];
}) {
  const submit = (e: any) => e.currentTarget.form?.requestSubmit();
  return (
    <form method="get" action={path}>
      <div className="row">
        <input name="q" defaultValue={q} placeholder="Search title, place or ticket ID" aria-label="Search" />
        <select name="f" defaultValue={f} onChange={submit} aria-label="Show">
          {tabs.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select name="loc" defaultValue={loc} onChange={submit} aria-label="Locality">
          <option value="">All localities</option>
          {localities.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        {showPriority && (
          <select name="p" defaultValue={p ?? ""} onChange={submit} aria-label="Priority">
            <option value="">All priorities</option>
            <option value="h">Critical</option>
            <option value="m">High</option>
            <option value="l">Normal</option>
          </select>
        )}
        <select name="sort" defaultValue={sort} onChange={submit} aria-label="Sort">
          {sorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <button className="btn pri">Apply</button>
      </div>
    </form>
  );
}
