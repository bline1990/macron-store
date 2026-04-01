import Link from "next/link";

export default function Breadcrumbs({ lang, items = [] }) {
  return (
    <nav className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href={`/${lang}`} className="hover:text-black">
            Home
          </Link>
        </li>

        {items.map((it, idx) => (
          <li key={it.href || it.label} className="flex items-center gap-2">
            <span className="text-neutral-300">/</span>
            {it.href ? (
              <Link href={it.href} className="hover:text-black">
                {it.label}
              </Link>
            ) : (
              <span className="text-neutral-700">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
