import PdpClient from "@/_components/products/PdpClient";
import { getPdpProduct } from "@/_lib/products/getPdpProduct";
import Image from "next/image";
import Link from "next/link";

const TEXT = {
  hr: {
    notFound: "Proizvod nije pronađen",
    slug: "Slug",
    backToProducts: "Natrag na proizvode",
    shop: "Shop",
    variableProduct: "Varijabilni proizvod",
    product: "Proizvod",
    onSale: "Na akciji",
    noShortDescription: "Nema kratkog opisa.",
    stock: "Zaliha",
    inStock: "Na zalihi",
    outOfStock: "Nema na zalihi",
    category: "Kategorija",
    backToList: "Natrag na listu",
    details: "Detalji",
  },
  en: {
    notFound: "Product not found",
    slug: "Slug",
    backToProducts: "Back to products",
    shop: "Shop",
    variableProduct: "Variable product",
    product: "Product",
    onSale: "On sale",
    noShortDescription: "No short description.",
    stock: "Stock",
    inStock: "In stock",
    outOfStock: "Out of stock",
    category: "Category",
    backToList: "Back to list",
    details: "Details",
  },
};

function moneyFromCents(price, currency = "EUR") {
  const n = Number(price || 0) / 100;
  return new Intl.NumberFormat("hr-HR", { style: "currency", currency }).format(
    n,
  );
}

export default async function Page({ params, searchParams }) {
  const { lang, slug } = await params;
  const t = TEXT[lang] || TEXT.hr;

  const sp = await searchParams;
  const club = String(sp?.club || "");
  const backHref = club
    ? `/${lang}/shop?club=${encodeURIComponent(club)}`
    : `/${lang}/shop`;

  const { product, options } = await getPdpProduct(slug);

  if (!product) {
    return (
      <main className="max-w-5xl mx-auto px-5 py-16">
        <h1 className="text-2xl font-semibold">{t.notFound}</h1>
        <p className="mt-3 text-neutral-600">
          {t.slug}: {slug}
        </p>
        <Link className="mt-6 inline-block underline" href={backHref}>
          {t.backToProducts}
        </Link>
      </main>
    );
  }

  const img = product?.images?.[0]?.src || "/placeholder.jpg";
  const price = moneyFromCents(
    product?.prices?.price,
    product?.prices?.currency_code || "EUR",
  );

  return (
    <main className="max-w-6xl mx-auto px-5 py-12">
      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
        <Link href={backHref} className="hover:underline">
          {t.shop}
        </Link>{" "}
        <span className="text-neutral-300">/</span>{" "}
        <span className="text-neutral-900">{product.name}</span>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* image */}
        <div className="relative aspect-4/5 rounded-3xl overflow-hidden bg-neutral-50 border border-neutral-200">
          <Image
            src={img}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        {/* info */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            {product.type === "variable" ? t.variableProduct : t.product}
          </p>

          <h1 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight">
            {product.name}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <p className="text-lg font-semibold">{price}</p>
            {product.on_sale && (
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-black text-white">
                {t.onSale}
              </span>
            )}
          </div>

          {product.short_description ? (
            <div
              className="mt-6 text-sm text-neutral-700 leading-7 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
            />
          ) : (
            <p className="mt-6 text-sm text-neutral-600 leading-7">
              {t.noShortDescription}
            </p>
          )}

          <PdpClient lang={lang} product={product} options={options} />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t.stock}
              </p>
              <p className="mt-2 text-sm text-neutral-800">
                {product.stock_availability?.text ||
                  (product.is_in_stock ? t.inStock : t.outOfStock)}
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t.category}
              </p>
              <p className="mt-2 text-sm text-neutral-800">
                {product.categories?.[0]?.name || "—"}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href={`/${lang}/shop`}
              className="px-7 py-3 rounded-xl text-[11px] font-semibold uppercase tracking-[0.18em] border border-black hover:bg-black hover:text-white transition text-center"
            >
              {t.backToList}
            </Link>
          </div>

          {product.description ? (
            <div className="mt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                {t.details}
              </p>
              <div
                className="mt-3 text-sm text-neutral-700 leading-7 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
