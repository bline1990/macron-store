import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";
import { getCustomisationRequestById } from "@/_lib/customization/getCustomisationRequestById";

export const runtime = "nodejs";

export default async function Page({ params }) {
  const { lang, id } = await params;

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data?.user) redirect(`/${lang}/auth/login?next=/${lang}/my-account`);

  const req = await getCustomisationRequestById(id);
  if (!req) notFound();

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Customisation request</h1>
          <p className="text-sm text-neutral-500 mt-1">
            <span className="font-mono">{req.id}</span> •{" "}
            {new Date(req.created_at).toLocaleString()}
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
            Details
          </p>

          <div className="mt-5 space-y-3 text-sm">
            <Row label="Status" value={req.status || "submitted"} />
            <Row label="Name" value={req.profile.full_name || "—"} />
            <Row label="Email" value={req.profile.email || "—"} />
            <Row label="Phone" value={req.profile.phone || "—"} />
            <Row label="Garment" value={req.garment || "—"} />
            <Row label="Color" value={req.garment_color || "—"} />
            <Row label="Qty" value={req.qty || "—"} />
            <Row label="Placement" value={req.placement || "—"} />
          </div>

          <div className="pt-5 mt-5 border-t border-neutral-200" />

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Notes
          </p>
          <p className="mt-3 text-sm text-neutral-700 leading-7 whitespace-pre-wrap">
            {req.notes || "—"}
          </p>
        </div>

        <div className="border border-neutral-200 rounded-xl bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-700">
            Logo
          </p>

          {req.logoUrl ? (
            <div className="mt-4">
              <div className="relative aspect-square rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50">
                <Image
                  src={req.logoUrl}
                  alt="Uploaded logo"
                  fill
                  className="object-contain"
                  sizes="320px"
                />
              </div>

              <a
                href={req.logoUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] underline underline-offset-4"
              >
                Open logo →
              </a>
            </div>
          ) : (
            <p className="mt-3 text-sm text-neutral-600">No logo uploaded.</p>
          )}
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
