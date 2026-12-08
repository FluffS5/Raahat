"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/actions/auth";

export default function Nav({ role }: { role: string }) {
  const path = usePathname();
  const links =
    role === "officer"
      ? [["/dashboard", "Dashboard"], ["/feed", "Public feed"], ["/profile", "Profile"]]
      : [["/feed", "Feed"], ["/mine", "My complaints"], ["/file", "File a complaint"], ["/share", "Resolved & share"], ["/profile", "Profile"]];
  return (
    <nav className="nav">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className={path === href ? "on" : ""}>
          {label}
        </Link>
      ))}
      <form action={signOut}>
        <button className="icon-btn" aria-label="Sign out" title="Sign out">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
          </svg>
        </button>
      </form>
    </nav>
  );
}
