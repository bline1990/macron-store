import Link from "next/link";
import Image from "next/image";
import NewsletterForm from "@/_components/footer/NewsletterForm";

function ColTitle({ children }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
      {children}
    </p>
  );
}

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-sm text-white/80 hover:text-white transition"
    >
      {children}
    </Link>
  );
}

export default function Footer({ lang = "en", dict }) {
  const year = new Date().getFullYear();

  const t = dict?.footer || {};
  const n = t.newsletter || {};
  const cols = t.columns || {};
  const shop = t.shop || {};
  const help = t.help || {};
  const legal = t.legal || {};
  const social = t.social || {};
  const bottom = t.bottom || {};

  return (
    <footer className="relative overflow-hidden text-white">
      {/* background */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-neutral-950 via-neutral-900 to-black" />
      <div className="absolute -top-56 -left-55 -z-10 w-130 h-130 rounded-full bg-white/6 blur-3xl" />
      <div className="absolute -bottom-65 -right-60 -z-10 w-140 h-140 rounded-full bg-white/5 blur-3xl" />

      <div className="border-t border-white/10" />

      <div className="max-w-7xl mx-auto px-5 py-14">
        {/* NEWSLETTER */}
        <div className="rounded-3xl border border-white/12 bg-white/6 p-7 md:p-10 text-center">
          <div className="mx-auto relative w-44 h-11 md:w-52 md:h-12">
            <Image
              src="/macron-zagreb-logo.jpg"
              alt={t.brand_alt || "Macron Zagreb"}
              fill
              className="object-contain"
              sizes="220px"
            />
          </div>

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
            {n.eyebrow}
          </p>

          <h3 className="mt-2 text-2xl md:text-3xl font-semibold">{n.title}</h3>

          <p className="mt-3 text-sm md:text-[15px] text-white/80 leading-7 max-w-2xl mx-auto">
            {n.description}{" "}
            <span className="text-white/60">{n.placeholder}</span>
          </p>

          <NewsletterForm lang={lang} dict={dict} />

          <p className="mt-3 text-[11px] text-white/55 leading-5">
            {n.consent_prefix}{" "}
            <Link
              href={`/${lang}/privacy`}
              className="text-white/75 hover:text-white underline underline-offset-4"
            >
              {n.privacy_link}
            </Link>
            . <span className="text-white/60">{n.placeholder}</span>
          </p>
        </div>

        {/* LINKS GRID */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* SOCIAL */}
          <div>
            <ColTitle>{cols.social}</ColTitle>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={social.instagram_href || "#"}
                className="rounded-xl border border-white/15 bg-white/6 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 hover:text-white hover:border-white/25 transition"
              >
                {social.instagram}
              </a>
              <a
                href={social.facebook_href || "#"}
                className="rounded-xl border border-white/15 bg-white/6 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 hover:text-white hover:border-white/25 transition"
              >
                {social.facebook}
              </a>
            </div>
          </div>

          {/* SHOP */}
          <div>
            <ColTitle>{cols.shop}</ColTitle>
            <div className="mt-5 space-y-3">
              <FooterLink href={`/${lang}/category/new`}>{shop.new}</FooterLink>
              <FooterLink href={`/${lang}/category/sale`}>
                {shop.sale}
              </FooterLink>
              <FooterLink href={`/${lang}/club-shop`}>{shop.club}</FooterLink>
              <FooterLink href={`/${lang}/teamwear`}>
                {shop.teamwear}
              </FooterLink>
              <FooterLink href={`/${lang}/essentials`}>
                {shop.essentials}
              </FooterLink>
              <FooterLink href={`/${lang}/jnr-teamwear`}>
                {shop.jnr_teamwear}
              </FooterLink>
              <FooterLink href={`/${lang}/jnr-essentials`}>
                {shop.jnr_essentials}
              </FooterLink>
            </div>
          </div>

          {/* HELP */}
          <div>
            <ColTitle>{cols.help}</ColTitle>
            <div className="mt-5 space-y-3">
              <FooterLink href={`/${lang}/shipping`}>
                {help.shipping}
              </FooterLink>
              <FooterLink href={`/${lang}/returns`}>{help.returns}</FooterLink>
              <FooterLink href={`/${lang}/faq`}>{help.faq}</FooterLink>
              <FooterLink href={`/${lang}/contact`}>{help.contact}</FooterLink>
            </div>
          </div>

          {/* LEGAL */}
          <div>
            <ColTitle>{cols.legal}</ColTitle>
            <div className="mt-5 space-y-3">
              <FooterLink href={`/${lang}/privacy`}>{legal.privacy}</FooterLink>
              <FooterLink href={`/${lang}/terms`}>{legal.terms}</FooterLink>
              <FooterLink href={`/${lang}/cookies`}>{legal.cookies}</FooterLink>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[11px] text-white/55">
            © {year} {bottom.copyright}{" "}
            <span className="text-white/45">{bottom.placeholder}</span>
          </p>

          <div className="flex gap-x-5 gap-y-2 text-[11px]">
            <Link
              href={`/${lang}/privacy`}
              className="text-white/60 hover:text-white transition"
            >
              {legal.privacy}
            </Link>
            <Link
              href={`/${lang}/terms`}
              className="text-white/60 hover:text-white transition"
            >
              {legal.terms}
            </Link>
            <Link
              href={`/${lang}/shipping`}
              className="text-white/60 hover:text-white transition"
            >
              {help.shipping}
            </Link>
            <Link
              href={`/${lang}/returns`}
              className="text-white/60 hover:text-white transition"
            >
              {help.returns}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
