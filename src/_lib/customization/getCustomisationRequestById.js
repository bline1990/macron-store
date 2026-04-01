import "server-only";
import { createSupabaseServer } from "@/_lib/supabase/server";

export async function getCustomisationRequestById(id) {
  const supabase = await createSupabaseServer();
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes?.user;
  if (!user) return null;

  const { data, error } = await supabase
    .from("customisation_requests")
    .select(
      "id,user_id,created_at,status,method,placement,qty,garment,garment_color,logo_format,notes,logo_path",
    )
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  if (data.user_id !== user.id) return null;

  // Signed URL for private bucket
  let logoUrl = null;
  if (data.logo_path) {
    const { data: signed, error: signErr } = await supabase.storage
      .from("customisation-logos")
      .createSignedUrl(data.logo_path, 60 * 10);

    if (!signErr) logoUrl = signed?.signedUrl || null;
  }

  // Profile (email/phone/name)
  const { data: profile } = await supabase
    .from("profiles")
    .select("email, full_name, phone, company_name, vat_id")
    .eq("id", user.id)
    .single();

  return {
    ...data,
    logoUrl,
    profile: profile || null,
  };
}
