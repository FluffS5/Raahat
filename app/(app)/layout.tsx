import Link from "next/link";
import { redirect } from "next/navigation";
import Nav from "@/components/Nav";
import { getProfile } from "@/lib/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (!profile) redirect("/login");
  return (
    <main className="wrap">
      <header className="top">
        <Link href="/" className="logo">Raahat</Link>
        <Nav role={profile.role} />
      </header>
      {children}
    </main>
  );
}
