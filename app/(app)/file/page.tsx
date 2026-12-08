import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/session";
import ComplaintForm from "@/components/ComplaintForm";

export default async function FilePage() {
  const profile = await getProfile();
  if (profile.role !== "citizen") redirect("/dashboard");
  const supabase = await createClient();
  const [{ data: departments }, { data: localities }] = await Promise.all([
    supabase.from("departments").select("*").order("name"),
    supabase.from("localities").select("*").order("name"),
  ]);
  return <ComplaintForm departments={departments ?? []} localities={localities ?? []} />;
}
