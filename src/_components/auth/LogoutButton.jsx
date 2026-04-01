"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/_lib/supabase/client";
import { useState } from "react";

export default function LogoutButton({ lang }) {
  const supabase = createSupabaseBrowser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function signOut() {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);

    router.refresh();
    router.push(`/${lang}`);
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={loading}
      className={[
        "text-[11px] font-semibold uppercase tracking-[0.18em] px-5 py-3 rounded transition border",
        loading
          ? "border-neutral-300 text-neutral-400 cursor-not-allowed"
          : "border-black text-black bg-white hover:bg-black hover:text-white",
      ].join(" ")}
    >
      {loading ? "Signing out…" : "Sign out"}
    </button>
  );
}
