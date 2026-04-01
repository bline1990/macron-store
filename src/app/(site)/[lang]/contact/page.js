export default async function Page() {
  return (
    <main className="bg-white">
      <div className="max-w-3xl mx-auto px-5 py-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          Help
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Contact</h1>

        <div className="mt-10 border border-neutral-200 rounded-2xl p-6">
          <p className="text-sm text-neutral-700 leading-7">
            Placeholder contact details. Replace with real store contacts.
          </p>

          <div className="mt-6 space-y-2 text-sm text-neutral-800">
            <p>
              <span className="font-semibold">Email:</span>{" "}
              support@fundus-sport.com
            </p>
            <p>
              <span className="font-semibold">Phone:</span> +385 xx xxx xxxx
            </p>
            <p>
              <span className="font-semibold">Hours:</span> Mon–Fri, 09:00–17:00
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
