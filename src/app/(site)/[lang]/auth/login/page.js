import LoginForm from "@/_components/auth/LoginForm";

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const sp = await searchParams;

  const next = typeof sp?.next === "string" && sp.next ? sp.next : null;

  // ✅ bolji default: account (ne checkout)
  const fallbackNext = `/${lang}/my-account`;

  return (
    <div className="max-w-md mx-auto px-5 py-14">
      <h1 className="text-3xl font-semibold">Sign in</h1>
      <p className="mt-2 text-sm text-neutral-500">Sign in to continue.</p>

      <div className="mt-8 border border-neutral-200 rounded-xl bg-white p-6">
        <LoginForm lang={lang} nextUrl={next || fallbackNext} />
      </div>
    </div>
  );
}
