"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createSupabaseBrowser } from "@/_lib/supabase/client";
import { useRouter } from "next/navigation";

export default function HeaderAuthStatus({ lang, dict }) {
  const supabase = createSupabaseBrowser();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);
  const [name, setName] = useState("");

  const mountedRef = useRef(false);

  const load = useCallback(async () => {
    const { data } = await supabase.auth.getUser();
    const user = data?.user;

    if (!mountedRef.current) return;

    setIsAuthed(!!user);

    if (user?.id) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .single();

      if (!mountedRef.current) return;
      setName(profile?.full_name || user.email || "");
    } else {
      setName("");
    }

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    mountedRef.current = true;

    // ✅ defer initial load to avoid "setState synchronously within an effect"
    const t = setTimeout(() => {
      load();
    }, 0);

    const { data: sub } = supabase.auth.onAuthStateChange(() => {
      // auth event callback (ok to setState here)
      load();
      router.refresh();
    });

    return () => {
      mountedRef.current = false;
      clearTimeout(t);
      sub?.subscription?.unsubscribe();
    };
  }, [load, supabase, router]);

  async function signOut() {
    await supabase.auth.signOut();
    router.refresh();
    router.push(`/${lang}`);
  }

  const next = `/${lang}/checkout`;
  const registerHref = `/${lang}/auth/register?next=${encodeURIComponent(
    next
  )}`;
  const loginHref = `/${lang}/auth/login?next=${encodeURIComponent(next)}`;

  if (loading) return null;

  if (!isAuthed) {
    return (
      <div className="flex items-center gap-4">
        <Link
          href={registerHref}
          className="text-white/85 hover:text-white hover:underline underline-offset-4"
        >
          {dict?.auth?.createAccount || "Create Account"}
        </Link>
        <span className="text-white/25">|</span>
        <Link
          href={loginHref}
          className="text-white/85 hover:text-white hover:underline underline-offset-4"
        >
          {dict?.auth?.signIn || "Sign In"}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-white/70">
        {dict?.auth?.hi || "Hi"},{" "}
        <span className="text-white font-semibold">{shortName(name)}</span>
      </span>

      <span className="text-white/25">|</span>

      <Link
        href={`/${lang}/my-account`}
        className="text-white/85 hover:text-white hover:underline underline-offset-4"
      >
        {dict?.auth?.myAccount || "My account"}
      </Link>

      <span className="text-white/25">|</span>

      <button
        type="button"
        onClick={signOut}
        className="text-white/85 hover:text-white hover:underline underline-offset-4"
      >
        {dict?.auth?.signOut || "Sign out"}
      </button>
    </div>
  );
}

function shortName(v) {
  const s = String(v || "").trim();
  if (!s) return "";
  if (s.includes("@")) return s.split("@")[0];
  return s.split(" ")[0];
}
