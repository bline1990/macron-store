import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";
import { getDict } from "@/_lib/i18n/config";
import OrderSyncClient from "@/_components/checkout/OrderSyncClient";

function t(dict, key, fallback = "") {
  return key.split(".").reduce((a, k) => a?.[k], dict) ?? fallback;
}

function money(v) {
  const n = Number(v || 0);
  return `€${n.toFixed(2)}`;
}

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const dict = await getDict(lang);

  const sp = await searchParams;
  const orderId = sp?.order;
  if (!orderId) redirect(`/${lang}/cart`);

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data?.user) redirect(`/${lang}/auth/login?next=/${lang}/checkout`);

  const { data: order, error } = await supabase
    .from("orders")
    .select(
      "id, woo_order_id, created_at, status, payment_status, currency, subtotal, discount_total, total, shipping_total, tax_total",
    )
    .eq("id", orderId)
    .eq("user_id", data.user.id)
    .single();

  if (error || !order) redirect(`/${lang}/my-account`);

  return (
    <main className="max-w-3xl mx-auto px-5 py-14">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        {t(dict, "orderConfirmed.kicker", "Order confirmed")}
      </p>

      <h1 className="mt-3 text-3xl font-semibold">
        {t(dict, "orderConfirmed.title", "Thank you!")}
      </h1>

      <div className="mt-6 border border-neutral-200 rounded-2xl bg-white p-6">
        <p className="text-sm text-neutral-700">
          {t(dict, "orderConfirmed.orderId", "Order ID")}{" "}
          <span className="font-mono">{order.woo_order_id}</span>
        </p>

        <p className="text-xs text-neutral-500 mt-1">
          {new Date(order.created_at).toLocaleString()}
        </p>

        <div className="mt-5 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-neutral-500">
              {t(dict, "orderConfirmed.subtotal", "Subtotal")}
            </span>
            <span className="font-semibold">{money(order.subtotal)}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-neutral-500">
              {t(dict, "orderConfirmed.discount", "Discount")}
            </span>
            <span className="font-semibold">
              - {money(order.discount_total)}
            </span>
          </div>

          <div className="pt-3 mt-3 border-t border-neutral-200" />

          <div className="flex items-center justify-between">
            <span className="text-neutral-900 font-semibold">
              {t(dict, "orderConfirmed.total", "Total")}
            </span>
            <span className="text-neutral-900 font-semibold">
              {money(order.total)}
            </span>
          </div>
        </div>

        <p className="mt-4 text-[11px] text-neutral-400">
          {t(dict, "orderConfirmed.note", "Totals are server-confirmed.")}
        </p>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link
          href={`/${lang}/my-account`}
          className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-black rounded-xl hover:bg-black hover:text-white transition text-center"
        >
          {t(dict, "orderConfirmed.goAccount", "Go to My Account")}
        </Link>

        <Link
          href={`/${lang}/shop`}
          className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] border border-neutral-300 rounded-xl hover:border-black transition text-center"
        >
          {t(dict, "orderConfirmed.continueShopping", "Continue shopping")}
        </Link>
        <OrderSyncClient orderId={orderId} lang={lang} />
      </div>
    </main>
  );
}
