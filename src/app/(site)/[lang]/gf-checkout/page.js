// src/app/(site)/[lang]/gf-checkout/page.js
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";
import GfCheckoutClient from "@/_components/gf/GfCheckOutClient";

export default async function Page({ params }) {
  const { lang } = await params;

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data?.user) redirect(`/${lang}/auth/login?next=/${lang}/gf-checkout`);

  return (
    <main className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-semibold">GF Checkout</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Plaćanje ide kroz GF Woo (druga firma). Ovo je zasebno od glavnog shopa.
      </p>

      <div className="mt-8">
        <GfCheckoutClient lang={lang} />
      </div>
    </main>
  );
}
