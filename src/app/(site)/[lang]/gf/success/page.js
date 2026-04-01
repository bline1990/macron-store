// src/app/(site)/[lang]/gf/success/page.js
import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";

function money(v) {
  const n = Number(v || 0);
  return `€${n.toFixed(2)}`;
}

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const sp = await searchParams;
  const orderId = sp?.order;
  if (!orderId) redirect(`/${lang}/gf-shop`);

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data?.user)
    redirect(`/${lang}/auth/login?next=/${lang}/gf/success?order=${orderId}`);

  // server sync (da odmah povuče status)
  await fetch(
    `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/gf/orders/sync`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
      cache: "no-store",
    },
  );

  const { data: order } = await supabase
    .from("orders")
    .select(
      "id, market, woo_order_id, created_at, status, payment_status, currency, subtotal, total, shipping, billing",
    )
    .eq("id", orderId)
    .eq("user_id", data.user.id)
    .single();

  if (!order || order.market !== "gf") redirect(`/${lang}/gf-shop`);

  return (
    <main className="max-w-3xl mx-auto px-5 py-14">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        GF order confirmed
      </p>
      <h1 className="mt-3 text-3xl font-semibold">Thank you!</h1>

      <div className="mt-6 border border-neutral-200 rounded-2xl bg-white p-6">
        <p className="text-sm text-neutral-700">
          Woo Order: <span className="font-mono">{order.woo_order_id}</span>
        </p>
        <p className="text-xs text-neutral-500 mt-1">
          {new Date(order.created_at).toLocaleString()}
        </p>

        <div className="mt-5 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-neutral-500">Status</span>
            <span className="font-semibold">
              {order.status} / {order.payment_status}
            </span>
          </div>

          <div className="pt-3 mt-3 border-t border-neutral-200" />

          <div className="flex items-center justify-between">
            <span className="text-neutral-900 font-semibold">Total</span>
            <span className="text-neutral-900 font-semibold">
              {money(order.total)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link
          href={`/${lang}/gf-shop`}
          className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
        >
          Back to GF shop
        </Link>

        <Link
          href={`/${lang}/my-account`}
          className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-neutral-300 rounded-xl hover:border-black transition text-center"
        >
          My account
        </Link>
      </div>
    </main>
  );
}
