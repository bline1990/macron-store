export default function HomeTrustBar({ dict }) {
  const t = dict?.homeTrustBar || {};

  const items = [
    {
      k: "delivery",
      t: t.delivery?.title || "Fast delivery",
      d: t.delivery?.desc || "2–5 working days",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 7h13v10H3z" />
          <path d="M16 10h4l1 2v5h-5z" />
          <circle cx="7.5" cy="19" r="1.5" />
          <circle cx="17.5" cy="19" r="1.5" />
        </svg>
      ),
    },
    {
      k: "returns",
      t: t.returns?.title || "Easy returns",
      d: t.returns?.desc || "14-day return policy",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M4 7h11a4 4 0 010 8H9" />
          <path d="M9 15l-4-4 4-4" />
        </svg>
      ),
    },
    {
      k: "secure",
      t: t.secure?.title || "Secure checkout",
      d: t.secure?.desc || "SSL & trusted payments",
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="4" y="11" width="16" height="9" rx="2" />
          <path d="M8 11V7a4 4 0 018 0v4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-5 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {items.map((it) => (
            <div key={it.k} className="flex items-start gap-4 md:gap-5">
              <div className="text-neutral-900">{it.icon}</div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  {it.t}
                </p>
                <p className="mt-1 text-sm text-neutral-700">{it.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
