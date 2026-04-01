//app/(site)/[lang]/checkout/page.js

import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/_lib/supabase/server";
import { getProfile } from "@/_lib/profile/getProfile";
import CheckoutClient from "@/_components/checkout/CheckoutClient";
import { getDict } from "@/_lib/i18n/config";

function t(dict, key, fallback = "") {
  return key.split(".").reduce((a, k) => a?.[k], dict) ?? fallback;
}

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);

  const supabase = await createSupabaseServer();
  const { data } = await supabase.auth.getUser();

  if (!data?.user) {
    redirect(`/${lang}/auth/login?next=/${lang}/checkout`);
  }

  const profile = await getProfile();

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-semibold">
        {t(dict, "checkout.title", "Checkout")}
      </h1>

      <div className="mt-8">
        <CheckoutClient lang={lang} profile={profile} dict={dict} />
      </div>
    </div>
  );
}
