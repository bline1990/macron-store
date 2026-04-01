import CartClient from "@/_components/cart/CartClient";
import { getDict } from "@/_lib/i18n/config";

export default async function Page({ params }) {
  const { lang } = await params;
  const dict = await getDict(lang);

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">
      <div className="flex items-end justify-between gap-6">
        <h1 className="text-3xl font-semibold">{dict.cart.page.title}</h1>
        <p className="text-sm text-neutral-500">{dict.cart.page.subtitle}</p>
      </div>

      <div className="mt-8">
        <CartClient lang={lang} dict={dict} />
      </div>
    </div>
  );
}
