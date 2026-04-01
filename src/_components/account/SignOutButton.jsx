"use client";

import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/_lib/supabase/client";

export default function SignOutButton({ lang }) {
  const router = useRouter();
  const supabase = createSupabaseBrowser();

  async function onSignOut() {
    await supabase.auth.signOut();
    router.refresh();
    router.push(`/${lang}`);
  }

  return (
    <button
      type="button"
      onClick={onSignOut}
      className="text-[11px] font-semibold uppercase tracking-[0.18em]
      border border-black bg-black text-white px-4 py-2 rounded
      hover:bg-white hover:text-black transition"
    >
      Sign out
    </button>
  );
}
