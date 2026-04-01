import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ lang, product }) {
  return (
    <div className="group border border-neutral-200 rounded-lg overflow-hidden bg-white">
      <Link href={`/${lang}/products/${product.slug}`} className="block">
        <div className="relative aspect-4/5 bg-neutral-50">
          {product.badge && (
            <span className="absolute top-3 left-3 z-10 text-[11px] font-semibold tracking-wider px-2 py-1 bg-black text-white rounded">
              {product.badge}
            </span>
          )}

          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-[1.02] transition"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          />
        </div>

        <div className="p-4">
          <p className="text-sm font-semibold line-clamp-2">{product.name}</p>

          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-sm font-bold">
              {Number(product.price).toFixed(2)}
            </p>

            {product.oldPrice && (
              <p className="text-xs text-neutral-500 line-through">
                €{Number(product.oldPrice).toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
