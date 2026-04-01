import LanguageSwitcher from "@/_components/header/LanguageSwitcher";
import HeaderAuthStatus from "@/_components/header/HeaderAuthStatus";

export default function TopBar({ lang, dict }) {
  return (
    <div className="bg-black text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 py-2 flex items-center justify-between">
        {/* LEFT */}
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em]">
          <HeaderAuthStatus lang={lang} dict={dict} />
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          <LanguageSwitcher />

          <div className="hidden md:flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            <span className="text-white/25">|</span>
            <a className="hover:text-white" href="tel:+385000000000">
              {dict?.topbar?.phone || "+385 00 000 000"}
            </a>
            <span className="text-white/25">|</span>
            <a
              className="hover:text-white"
              href="https://maps.google.com/?q=Zagreb"
              target="_blank"
              rel="noreferrer"
            >
              {dict?.topbar?.store || "Zagreb Store, Ilica 1"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
