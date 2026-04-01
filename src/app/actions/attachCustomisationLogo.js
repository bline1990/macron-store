"use server";

import { createSupabaseServer } from "@/_lib/supabase/server";

export async function attachCustomisationLogo({ requestId, logoPath }) {
  const supabase = await createSupabaseServer();
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes?.user;
  if (!user) return { ok: false, error: "Not authenticated" };

  // update samo own request (RLS + dodatna provjera)
  const { data: req, error: reqErr } = await supabase
    .from("customisation_requests")
    .select("id,user_id")
    .eq("id", requestId)
    .single();

  if (reqErr || !req) return { ok: false, error: "Request not found" };
  if (req.user_id !== user.id) return { ok: false, error: "Forbidden" };

  const { error } = await supabase
    .from("customisation_requests")
    .update({ logo_path: logoPath })
    .eq("id", requestId);

  if (error) {
    console.error("CUSTOMISATION_LOGO_UPDATE_ERROR:", error);
    return { ok: false, error: "Failed to attach logo" };
  }

  return { ok: true };
}
