"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/_lib/supabase/client";
import Link from "next/link";

function safeNext(nextUrl, lang) {
  // ✅ samo internal rute (sprječava open redirect)
  if (!nextUrl || typeof nextUrl !== "string") return `/${lang}/my-account`;
  if (!nextUrl.startsWith("/")) return `/${lang}/my-account`;
  return nextUrl;
}

export default function LoginForm({ lang, nextUrl }) {
  const router = useRouter();
  const supabase = createSupabaseBrowser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const finalNext = safeNext(nextUrl, lang);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    // ✅ refresh server components + redirect
    router.refresh();
    router.replace(finalNext);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          Email
        </label>
        <input
          className="mt-2 w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          type="email"
          required
        />
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          Password
        </label>
        <input
          className="mt-2 w-full border border-neutral-300 rounded-md px-3 py-3 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          type="password"
          required
        />
      </div>

      {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className={[
          "w-full text-[11px] font-semibold uppercase tracking-[0.18em] py-3 rounded transition border border-black",
          loading
            ? "bg-neutral-200 text-neutral-500 border-neutral-200 cursor-not-allowed"
            : "bg-black text-white hover:bg-white hover:text-black",
        ].join(" ")}
      >
        {loading ? "Signing in…" : "Sign in"}
      </button>

      <div className="pt-4 border-t border-neutral-200">
        <Link
          href={`/${lang}/auth/register?next=${encodeURIComponent(finalNext)}`}
          className="text-sm font-semibold text-neutral-700 hover:text-black hover:underline underline-offset-4"
        >
          Create account
        </Link>
      </div>
    </form>
  );
}
