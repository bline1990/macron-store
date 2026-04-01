import Header from "@/_components/header/Header";
import Footer from "@/_components/footer/Footer";
import { getDict } from "@/_lib/i18n/config";
import { CartProvider } from "@/_components/cart/CartProvider";
import { GfCartProvider } from "@/_components/cart/GfCartProvider";

export const metadata = {
  title: {
    default: "Macron Store",
    template: "%s • Macron Store",
  },
  description: "Premium teamwear and essentials.",
  openGraph: {
    title: "Macron Store",
    description: "Premium teamwear and essentials.",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Macron Store" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDict(lang);

  return (
    <div className="min-h-screen flex flex-col">
      <CartProvider>
        <GfCartProvider>
          <Header lang={lang} dict={dict} />
          <main className="flex-1">{children}</main>
          <Footer lang={lang} dict={dict} />
        </GfCartProvider>
      </CartProvider>
    </div>
  );
}
