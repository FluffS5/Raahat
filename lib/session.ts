import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

// Current signed-in profile (or null). Cached per request.
export const getProfile = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("profiles")
    .select("*, departments(name)")
    .eq("id", user.id)
    .maybeSingle();
  if (!data) return null;
  return { ...data, departmentName: (data as any).departments?.name ?? null } as any;
});
