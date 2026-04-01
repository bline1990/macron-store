import { getDict } from "@/_lib/i18n/config";
import RegisterForm from "@/_components/auth/RegisterForm";

export default async function Page({ params, searchParams }) {
  const { lang } = await params;
  const dict = getDict(lang);

  const next = (await searchParams)?.next || `/${lang}/my-account`;

  return (
    <div className="max-w-xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-semibold">Create account</h1>
      <p className="mt-2 text-sm text-neutral-600">
        Create your account to continue.
      </p>

      <div className="mt-8">
        <RegisterForm lang={lang} nextUrl={next} dict={dict} />
      </div>
    </div>
  );
}
