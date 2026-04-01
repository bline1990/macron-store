import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";
import { getProfile } from "@/_lib/profile/getProfile";
import { getOrdersForUser } from "@/_lib/orders/getOrders";
import { getCustomisationRequestsForUser } from "@/_lib/customization/getCustomisationRequestsForUser";

function money(v) {
  const n = Number(v || 0);
  return `€${n.toFixed(2)}`;
}

export default async function Page({ params }) {
  const { lang } = await params;

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  const customisations = await getCustomisationRequestsForUser();

  if (!data?.user) {
    redirect(`/${lang}/auth/login?next=/${lang}/my-account`);
  }

  const profile = await getProfile();
  const orders = await getOrdersForUser();

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">My Account</h1>
          <p className="text-sm text-neutral-500 mt-1">
            Logged in as{" "}
            <span className="font-semibold">
              {profile?.email || data.user.email}
            </span>
          </p>
        </div>

        <div className="text-sm">
          <span className="text-neutral-500">Discount: </span>
          <span className="font-semibold">
            {Math.round(Number(profile?.discount_rate || 0) * 100)}%
          </span>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT: profile */}
        <div className="border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Profile
          </p>

          <div className="mt-5 space-y-2 text-sm">
            <Row label="Type" value={profile?.role || "b2c"} />
            <Row label="Company" value={profile?.company_name || "—"} />
            <Row label="VAT" value={profile?.vat_id || "—"} />
            <Row label="Name" value={profile?.full_name || "—"} />
            <Row label="Phone" value={profile?.phone || "—"} />
          </div>
        </div>

        {/* RIGHT: orders */}
        <div className="lg:col-span-2 border border-neutral-200 rounded-xl bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
              Orders
            </p>
            <p className="text-xs text-neutral-500">{orders.length} total</p>
          </div>

          <div className="mt-5 divide-y divide-neutral-200">
            {orders.length === 0 ? (
              <p className="text-sm text-neutral-600 py-6">No orders yet.</p>
            ) : (
              orders.map((o) => (
                <div
                  key={o.id}
                  className="py-4 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      Order{" "}
                      <span className="font-mono">
                        {String(o.id).slice(0, 8)}
                      </span>
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Status: <span className="font-semibold">{o.status}</span>{" "}
                      • {new Date(o.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold">{money(o.total)}</p>
                    <Link
                      href={`/${lang}/my-account/orders/${o.id}`}
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-black hover:underline underline-offset-4"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-2 border border-neutral-200 rounded-xl bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
              Customisation requests
            </p>
            <p className="text-xs text-neutral-500">
              {customisations.length} total
            </p>
          </div>

          <div className="mt-5 divide-y divide-neutral-200">
            {customisations.length === 0 ? (
              <p className="text-sm text-neutral-600 py-6">No requests yet.</p>
            ) : (
              customisations.map((r) => (
                <div
                  key={r.id}
                  className="py-4 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      Request{" "}
                      <span className="font-mono">
                        {String(r.id).slice(0, 8)}
                      </span>
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Status:{" "}
                      <span className="font-semibold">
                        {r.status || "submitted"}
                      </span>{" "}
                      • {new Date(r.created_at).toLocaleString()}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Method: <span className="font-semibold">{r.method}</span>
                    </p>
                  </div>

                  <div className="text-right">
                    <Link
                      href={`/${lang}/my-account/customization/${r.id}`}
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-black hover:underline underline-offset-4"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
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
