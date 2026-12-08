"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const digits = (s: string) => s.replace(/\D/g, "").slice(-10);

// DEMO MODE: set NEXT_PUBLIC_DEMO_OTP=123456 (any 6 digits) to skip real emails and accept this
// fixed code for every account. Delete the variable and redeploy to switch back to real email OTP.
const DEMO_OTP = (process.env.NEXT_PUBLIC_DEMO_OTP || "").trim();
const demoOn = () => /^\d{6}$/.test(DEMO_OTP);

// Finds the email behind an email, phone number or username.
// The result never goes back to the browser, so nobody can use this
// form to discover which emails or phone numbers are registered.
async function resolveEmail(identifier: string): Promise<string | null> {
  const id = identifier.trim().toLowerCase();
  if (!id) return null;
  const col = id.includes("@") ? "email" : /^[+\d\s-]{8,}$/.test(id) ? "phone" : "username";
  const val = col === "phone" ? digits(id) : id;
  const admin = createAdminClient();
  const { data } = await admin.from("profiles").select("email").eq(col, val).maybeSingle();
  return data?.email ?? null;
}

function friendly(msg: string) {
  if (/rate|seconds|too many/i.test(msg)) return "Please wait a minute before asking for another code.";
  return "We couldn’t send the code. Please try again.";
}

type SendInput = {
  mode: "login" | "register";
  identifier?: string;
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
};

export async function sendOtp(input: SendInput): Promise<{ ok: boolean; error?: string }> {
  const supabase = await createClient();

  if (input.mode === "login") {
    const email = await resolveEmail(input.identifier || "");
    // Same answer whether or not the account exists.
    if (email && !demoOn()) {
      const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
      if (error) return { ok: false, error: friendly(error.message) };
    }
    return { ok: true };
  }

  const name = (input.name || "").trim();
  const username = (input.username || "").trim().toLowerCase();
  const email = (input.email || "").trim().toLowerCase();
  const phone = digits(input.phone || "");
  if (name.length < 2) return { ok: false, error: "Enter your full name." };
  if (!/^[a-z0-9_]{3,20}$/.test(username))
    return { ok: false, error: "Username: 3 to 20 letters, numbers or underscores." };
  if (!/^[^\s@,()]+@[^\s@,()]+\.[^\s@,()]+$/.test(email)) return { ok: false, error: "Enter a valid email." };
  if (phone.length !== 10) return { ok: false, error: "Enter a 10-digit phone number." };

  const admin = createAdminClient();
  const [a, b, c] = await Promise.all([
    admin.from("profiles").select("id").eq("email", email).maybeSingle(),
    admin.from("profiles").select("id").eq("username", username).maybeSingle(),
    admin.from("profiles").select("id").eq("phone", phone).maybeSingle(),
  ]);
  if (a.data) return { ok: false, error: "That email is already registered. Try logging in." };
  if (b.data) return { ok: false, error: "That username is taken." };
  if (c.data) return { ok: false, error: "That phone number is already registered." };

  if (demoOn()) {
    const { error: ce } = await admin.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: { full_name: name, username, phone },
    });
    if (ce) return { ok: false, error: "We couldn’t create the account. Please try again." };
    return { ok: true };
  }

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, data: { full_name: name, username, phone } },
  });
  if (error) return { ok: false, error: friendly(error.message) };
  return { ok: true };
}

export async function verifyCode(input: {
  mode: "login" | "register";
  identifier?: string;
  email?: string;
  token: string;
}): Promise<{ ok: boolean; error?: string; role?: string }> {
  const bad = { ok: false, error: "That code didn’t work. Check it and try again." };
  const email =
    input.mode === "login" ? await resolveEmail(input.identifier || "") : (input.email || "").trim().toLowerCase();
  if (!email || !/^\d{6,8}$/.test(input.token.trim())) return bad;

  const supabase = await createClient();
  let data: { user: { id: string } | null };
  if (demoOn()) {
    // Demo sign-in: no email is sent. We mint a one-time login token on the server
    // and use it straight away, but only when the fixed demo code was typed.
    if (input.token.trim() !== DEMO_OTP) return bad;
    const admin = createAdminClient();
    const { data: link, error: le } = await admin.auth.admin.generateLink({ type: "magiclink", email });
    const hash = link?.properties?.hashed_token;
    if (le || !hash) return bad;
    const r = await supabase.auth.verifyOtp({ token_hash: hash, type: "magiclink" });
    if (r.error || !r.data.user) return bad;
    data = r.data;
  } else {
    const r = await supabase.auth.verifyOtp({ email, token: input.token.trim(), type: "email" });
    if (r.error || !r.data.user) return bad;
    data = r.data;
  }

  const { data: p } = await supabase.from("profiles").select("role").eq("id", data.user!.id).maybeSingle();
  return { ok: true, role: p?.role ?? "citizen" };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function updateName(formData: FormData) {
  const name = String(formData.get("name") || "").trim().slice(0, 80);
  if (name.length < 2) return;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;
  await supabase.from("profiles").update({ full_name: name }).eq("id", user.id);
  revalidatePath("/", "layout");
}
