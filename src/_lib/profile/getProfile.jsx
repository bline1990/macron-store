import { createSupabaseServer } from "@/_lib/supabase/server";

export async function getProfile() {
  const supabase = await createSupabaseServer();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // ✅ safe: ne puca ako nema reda
  const { data, error } = await supabase
    .from("profiles")
    .select(
      "email, full_name, role, discount_rate, company_name, vat_id, phone",
    )
    .eq("id", user.id)
    .maybeSingle(); // <--- BITNO

  if (error) {
    console.error("Profile fetch error:", error.message);
    return null;
  }

  return {
    email: data?.email || user.email || "",
    full_name: data?.full_name || "",
    role: data?.role || "b2c",
    discount_rate: Number(data?.discount_rate) || 0,
    company_name: data?.company_name || "",
    vat_id: data?.vat_id || "",
    phone: data?.phone || "",
  };
}
