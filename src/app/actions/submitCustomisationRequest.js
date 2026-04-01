"use server";

import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";

export async function submitCustomisationRequest(prevState, formData) {
  const supabase = await createSupabaseServer();
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes?.user;

  const lang = String(formData.get("lang") || "hr");

  // ✅ samo logirani mogu
  if (!user) {
    redirect(`/${lang}/auth/login?next=/${lang}/customization?resume=1`);
  }

  const method = String(formData.get("method") || "").trim();
  const placement = String(formData.get("placement") || "").trim() || null;

  const qtyRaw = String(formData.get("qty") || "").trim();
  const qty = qtyRaw ? Number(qtyRaw) : null;

  const garment = String(formData.get("garment") || "").trim() || null;
  const garment_color =
    String(formData.get("garment_color") || "").trim() || null;
  const logo_format = String(formData.get("logo_format") || "").trim() || null;
  const notes = String(formData.get("notes") || "").trim() || null;

  if (!method) {
    return { ok: false, error: "Odaberi metodu." };
  }

  const { data, error } = await supabase
    .from("customisation_requests")
    .insert({
      user_id: user.id,
      method,
      placement,
      qty,
      garment,
      garment_color,
      logo_format,
      notes,
      status: "new",
    })
    .select("id")
    .single();

  if (error) {
    console.error("CUSTOMISATION_INSERT_ERROR:", error);
    return { ok: false, error: "Greška pri spremanju zahtjeva." };
  }

  // ✅ Vrati ID da client može uploadati logo
  return { ok: true, requestId: data.id };
}
