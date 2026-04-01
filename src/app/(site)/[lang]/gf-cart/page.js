// src/app/(site)/[lang]/gf-cart/page.js
import GfCartClient from "@/_components/gf/GfCartClient";
import { getDict } from "@/_lib/i18n/config";

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            GF Merch
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Your cart</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Items in your GF Merch cart are billed on the GF company checkout.
          </p>
        </div>
      </div>

      <div className="mt-8">
        <GfCartClient lang={lang} dict={dict} />
      </div>
    </div>
  );
}
