import { createSupabaseServer } from "@/_lib/supabase/server";

export async function getCustomisationRequestsForUser() {
  const supabase = await createSupabaseServer();
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes?.user;
  if (!user) return [];

  const { data, error } = await supabase
    .from("customisation_requests")
    .select("id, method, placement, qty, garment, status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}
