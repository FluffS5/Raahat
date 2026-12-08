"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendOtp, verifyCode } from "@/app/actions/auth";

const DEMO_OTP = (process.env.NEXT_PUBLIC_DEMO_OTP || "").trim();
const demo = /^\d{6}$/.test(DEMO_OTP);

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const reg = mode === "register";
  const [step, setStep] = useState<1 | 2>(1);
  const [f, setF] = useState({ identifier: "", name: "", username: "", email: "", phone: "" });
  const [token, setToken] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });

  async function send() {
    setBusy(true);
    setErr("");
    const r = await sendOtp({ mode, ...f });
    setBusy(false);
    if (!r.ok) return setErr(r.error || "Something went wrong.");
    setStep(2);
    setWait(60);
  }

  async function verify() {
    setBusy(true);
    setErr("");
    const r = await verifyCode({ mode, identifier: f.identifier, email: f.email, token });
    setBusy(false);
    if (!r.ok) return setErr(r.error || "That code didn’t work.");
    router.push(r.role === "officer" ? "/dashboard" : "/feed");
    router.refresh();
  }

  return (
    <div className="auth">
      <div className="eyebrow">Raahat civic services</div>
      <h1>{step === 2 ? "Enter your OTP" : reg ? "Create your account" : "Welcome back"}</h1>
      <p className="m">
        {step === 2
          ? demo
            ? `Demo mode: no email is sent. Type ${DEMO_OTP} in the box below.`
            : "Type the 6-digit code from your email in the box below."
          : reg
          ? "Register to report and follow local civic issues. No password needed."
          : "Log in with a one-time code. No password needed."}
      </p>
      <div className="card">
        {step === 1 && !reg && (
          <>
            <label htmlFor="id">Email, phone number or username</label>
            <input id="id" value={f.identifier} onChange={set("identifier")} autoComplete="username" />
            <p className="m">The code is sent to the email on your account.</p>
          </>
        )}
        {step === 1 && reg && (
          <>
            <label htmlFor="n">Full name</label>
            <input id="n" value={f.name} onChange={set("name")} autoComplete="name" />
            <label htmlFor="u">Username</label>
            <input id="u" value={f.username} onChange={set("username")} placeholder="e.g. asha_m" autoComplete="off" />
            <label htmlFor="e">Email</label>
            <input id="e" type="email" value={f.email} onChange={set("email")} autoComplete="email" />
            <label htmlFor="p">Phone number</label>
            <input id="p" inputMode="numeric" value={f.phone} onChange={set("phone")} placeholder="10 digits" autoComplete="tel" />
            <p className="m">Officer accounts are created by the department admin, not here.</p>
          </>
        )}
        {step === 2 && (
          <>
            <label htmlFor="t">Type your 6-digit OTP here</label>
            <input
              id="t" className="otp-input" inputMode="numeric" maxLength={8} placeholder="000000" autoFocus
              autoComplete="one-time-code" value={token}
              onChange={(e) => setToken(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && verify()}
            />
          </>
        )}
        {err && <div className="err" role="alert">{err}</div>}
        <div className="row">
          {step === 1 ? (
            <button className="btn pri" disabled={busy} onClick={send}>{busy ? "Sending…" : "Continue with OTP"}</button>
          ) : (
            <>
              <button className="btn pri" disabled={busy || token.length < 6} onClick={verify}>
                {reg ? "Verify and register" : "Verify and log in"}
              </button>
              <button className="btn" disabled={busy || wait > 0} onClick={send}>{wait > 0 ? `Resend in ${wait}s` : "Resend OTP"}</button>
              <button className="btn" onClick={() => { setStep(1); setToken(""); setErr(""); }}>Back</button>
            </>
          )}
        </div>
        {step === 1 && (
          <p className="m center" style={{ marginTop: 18 }}>
            {reg ? (
              <>Already have an account? <Link href="/login" className="linkbtn">Log in</Link></>
            ) : (
              <>Don’t have an account? <Link href="/register" className="linkbtn">Sign up</Link></>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
