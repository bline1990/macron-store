"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/_lib/supabase/client";

export default function RegisterForm({ lang, nextUrl }) {
  const supabase = useMemo(() => createSupabaseBrowser(), []);
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [okMsg, setOkMsg] = useState("");

  const [role, setRole] = useState("b2c"); // b2c | b2b
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [vatId, setVatId] = useState("");
  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setOkMsg("");

    if (!email || !password) return setErr("Email and password are required.");
    if (!fullName.trim()) return setErr("Full name is required.");
    if (role === "b2b" && !companyName.trim())
      return setErr("Company name is required for B2B.");

    setLoading(true);

    try {
      // ✅ IMPORTANT: where the confirm-email link should bring user back
      // (you can change this path if you already have /auth/callback)
      const emailRedirectTo =
        typeof window !== "undefined"
          ? `${window.location.origin}/${lang}/auth/callback?next=${encodeURIComponent(
              nextUrl || `/${lang}/my-account`,
            )}`
          : undefined;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/${lang}/auth/callback?next=${encodeURIComponent(nextUrl || `/${lang}/my-account`)}`,
          data: {
            role,
            full_name: fullName.trim(),
            company_name: role === "b2b" ? companyName.trim() : null,
            vat_id: role === "b2b" ? (vatId || "").trim() : null,
            phone: (phone || "").trim() || null,
          },
        },
      });

      setLoading(false);

      if (error) {
        setErr(error.message);
        return;
      }

      // If Confirm Email is ON, user is typically not confirmed yet:
      setOkMsg(
        lang === "hr"
          ? "✅ Račun je kreiran. Provjeri email i klikni link za potvrdu (možda je u Spam/Promotions)."
          : "✅ Account created. Check your email and confirm your address (Spam/Promotions too).",
      );

      // optional refresh so server components pick up auth state if any
      router.refresh();
    } catch (e2) {
      setLoading(false);
      setErr("Network error.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {err && (
        <div className="border border-red-200 bg-red-50 text-red-700 rounded-lg p-3 text-sm">
          {err}
        </div>
      )}

      {okMsg && (
        <div className="border border-green-200 bg-green-50 text-green-800 rounded-lg p-3 text-sm">
          {okMsg}
        </div>
      )}

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          Account type
        </p>
        <div className="mt-2 flex gap-3">
          <TypeBtn active={role === "b2c"} onClick={() => setRole("b2c")}>
            B2C
          </TypeBtn>
          <TypeBtn active={role === "b2b"} onClick={() => setRole("b2b")}>
            B2B
          </TypeBtn>
        </div>
      </div>

      <Field label="Full name">
        <input
          className="w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          autoComplete="name"
          required
        />
      </Field>

      <Field label="Phone (optional)">
        <input
          className="w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
        />
      </Field>

      {role === "b2b" && (
        <>
          <Field label="Company name">
            <input
              className="w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              autoComplete="organization"
              required
            />
          </Field>

          <Field label="VAT ID / OIB (optional)">
            <input
              className="w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
              value={vatId}
              onChange={(e) => setVatId(e.target.value)}
            />
          </Field>
        </>
      )}

      <Field label="Email">
        <input
          type="email"
          className="w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
      </Field>

      <Field label="Password">
        <input
          type="password"
          className="w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        className={[
          "w-full text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded border transition",
          loading
            ? "border-neutral-300 text-neutral-400 cursor-not-allowed"
            : "border-black bg-black text-white hover:bg-white hover:text-black",
        ].join(" ")}
      >
        {loading ? "Creating…" : "Create account"}
      </button>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
        {label}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function TypeBtn({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] rounded border transition",
        active
          ? "border-black bg-black text-white"
          : "border-neutral-300 text-neutral-700 hover:border-black",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
