export default async function Page() {
  const faqs = [
    { q: "How long does delivery take?", a: "2–5 working days (placeholder)." },
    { q: "Can I return an item?", a: "Yes, within 14 days (placeholder)." },
    { q: "Do clubs get discounts?", a: "Yes, B2B pricing (placeholder)." },
  ];

  return (
    <main className="bg-white">
      <div className="max-w-3xl mx-auto px-5 py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Help
        </p>
        <h1 className="mt-3 text-3xl font-semibold">FAQ</h1>

        <div className="mt-10 space-y-4">
          {faqs.map((x) => (
            <div
              key={x.q}
              className="border border-neutral-200 rounded-2xl p-6"
            >
              <p className="text-sm font-semibold text-neutral-900">{x.q}</p>
              <p className="mt-2 text-sm text-neutral-700 leading-7">{x.a}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
