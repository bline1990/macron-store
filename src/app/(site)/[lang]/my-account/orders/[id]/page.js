import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";
import { getOrderById } from "@/_lib/orders/getOrderById";

function money(v) {
  const n = Number(v || 0);
  return `€${n.toFixed(2)}`;
}

function formatAddress(addr) {
  if (!addr) return null;
  const parts = [
    [addr.first_name, addr.last_name].filter(Boolean).join(" "),
    addr.company,
    addr.address_1,
    addr.address_2,
    [addr.postcode, addr.city].filter(Boolean).join(" "),
    addr.state,
    addr.country,
  ].filter(Boolean);

  return parts;
}

export default async function Page({ params }) {
  const { lang, id } = await params;

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data?.user) redirect(`/${lang}/auth/login?next=/${lang}/my-account`);

  const res = await getOrderById(id);
  if (!res) notFound();

  const { order, items } = res;

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Order</h1>
          <p className="text-sm text-neutral-500 mt-1">
            <span className="font-mono">{order.id}</span> •{" "}
            {new Date(order.created_at).toLocaleString()}
          </p>
        </div>

        <Link
          href={`/${lang}/my-account`}
          className="text-xs font-semibold uppercase tracking-[0.18em] border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition"
        >
          Back
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Items
          </p>

          <div className="mt-5 divide-y divide-neutral-200">
            {items.length === 0 ? (
              <p className="text-sm text-neutral-600 py-6">No items.</p>
            ) : (
              items.map((it) => (
                <div
                  key={it.id}
                  className="py-4 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {it.product_name}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Qty: {it.qty} × {money(it.unit_price)}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Product ID:{" "}
                      <span className="font-mono">{it.product_id}</span>
                    </p>

                    {/* ako imaš size kolonu u DB i vraća se iz getOrderById */}
                    {it.size ? (
                      <p className="text-xs text-neutral-500 mt-1">
                        Size: <span className="font-semibold">{it.size}</span>
                      </p>
                    ) : null}
                  </div>

                  <p className="text-sm font-semibold">
                    {money(it.line_total)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Summary
          </p>

          <div className="mt-5 space-y-3 text-sm">
            <Row label="Status" value={order.status} />
            <Row label="Currency" value={order.currency} />
            <div className="pt-3 mt-3 border-t border-neutral-200" />
            <Row label="Subtotal" value={money(order.subtotal)} />
            <Row label="Discount" value={`- ${money(order.discount_total)}`} />
            <Row
              label="Total"
              value={
                <span className="font-semibold">{money(order.total)}</span>
              }
            />
          </div>
        </div>
        <div className="border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Shipping
          </p>

          <div className="mt-5 text-sm text-neutral-800">
            {formatAddress(order.shipping)?.length ? (
              <div className="space-y-1">
                {formatAddress(order.shipping).map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-600">No shipping address.</p>
            )}
          </div>

          {/* opcionalno: ako želiš i kontakt */}
          {order.shipping?.phone ? (
            <p className="mt-3 text-sm text-neutral-700">
              <span className="font-semibold">Phone:</span>{" "}
              {order.shipping.phone}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
        {label}
      </p>
      <p className="text-sm text-neutral-800 text-right">{value}</p>
    </div>
  );
}
