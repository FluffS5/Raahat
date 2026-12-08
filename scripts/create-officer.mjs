// Creates an officer account. Run:
//   npm run create-officer -- officer@example.com "Officer Patil" ROADS01 roads 9000000001
// department must be one of: roads, water, garbage, streetlights
import { createClient } from "@supabase/supabase-js";

const [email, name, employeeId, department, phone] = process.argv.slice(2);
if (!email || !name || !employeeId || !department) {
  console.error('Usage: npm run create-officer -- <email> "<full name>" <employee id> <department> [phone]');
  process.exit(1);
}
const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const { data, error } = await admin.auth.admin.createUser({
  email,
  email_confirm: true,
  user_metadata: { full_name: name, username: employeeId.toLowerCase(), phone: phone || "" },
  app_metadata: { role: "officer" },
});
if (error) { console.error("Could not create the user:", error.message); process.exit(1); }

const { error: e2 } = await admin
  .from("profiles")
  .update({ role: "officer", department_id: department, employee_id: employeeId.toLowerCase() })
  .eq("id", data.user.id);
if (e2) { console.error("User created, but the profile update failed:", e2.message); process.exit(1); }
console.log(`Officer created: ${name} (${employeeId}) for ${department}. They can now log in with ${email}, ${employeeId.toLowerCase()}${phone ? " or " + phone : ""}.`);
