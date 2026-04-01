///src/_lib/orders/getOrderById.js

import { createSupabaseServer } from "@/_lib/supabase/server";

export async function getOrderById(orderId) {
  const supabase = await createSupabaseServer();
  const { data: userRes } = await supabase.auth.getUser();
  const user = userRes?.user;

  if (!user) return null;

  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .select(
      "id,user_id,status,currency,subtotal,discount_total,total,created_at,billing,shipping",
    )
    .eq("id", orderId)
    .single();

  if (orderErr) throw new Error(orderErr.message);

  // extra safety (even if RLS already prevents)
  if (order.user_id !== user.id) return null;

  const { data: items, error: itemsErr } = await supabase
    .from("order_items")
    .select("id,product_id,product_name,qty,unit_price,line_total")
    .eq("order_id", orderId)
    .order("id", { ascending: true });

  if (itemsErr) throw new Error(itemsErr.message);

  return { order, items: items || [] };
}
