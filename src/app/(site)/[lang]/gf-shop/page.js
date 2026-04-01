// src/app/(site)/[lang]/gf-shop/page.js
import Link from "next/link";
import Image from "next/image";
import { getGfMerchProducts } from "@/_lib/gf/getGfProductsByCategory";
import { getDict } from "@/_lib/i18n/config";

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);
  const products = await getGfMerchProducts();

  return (
    <main className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            GF Merch
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Shop</h1>
        </div>

        <Link
          href={`/${lang}/gf-checkout`}
          className="px-5 h-11 inline-flex items-center justify-center rounded-xl border border-black bg-black text-white
                     text-[11px] font-semibold uppercase tracking-[0.18em]
                     hover:bg-white hover:text-black transition"
        >
          Checkout
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => {
          const img = p?.images?.[0];
          return (
            <Link
              key={p.id}
              href={`/${lang}/gf-products/${p.slug}`}
              className="group block border border-neutral-200 rounded-2xl bg-white overflow-hidden hover:border-black transition"
            >
              <div className="relative aspect-square bg-neutral-50">
                {img?.src ? (
                  <Image
                    src={img.src}
                    alt={img.alt || p.name || "Product"}
                    fill
                    className="object-contain p-6 group-hover:scale-[1.02] transition"
                    sizes="(max-width: 768px) 45vw, 25vw"
                  />
                ) : null}
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold line-clamp-2">{p.name}</p>
                <p className="mt-2 text-sm text-neutral-800 font-semibold">
                  €{Number(p.price || 0).toFixed(2)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
