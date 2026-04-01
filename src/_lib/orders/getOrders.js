///src/_lib/orders/getOrders.js

import { createSupabaseServer } from "@/_lib/supabase/server";

export async function getOrdersForUser() {
  const supabase = await createSupabaseServer();
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes?.user;

  if (!user) return [];

  const { data, error } = await supabase
    .from("orders")
    .select("id,status,currency,subtotal,discount_total,total,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}
