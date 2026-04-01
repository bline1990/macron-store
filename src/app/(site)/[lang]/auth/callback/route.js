import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/_lib/supabase/server";

function safeNextUrl(lang, next) {
  const fallback = `/${lang}/my-account`;

  if (!next) return fallback;

  const raw = String(next).trim();

  // blokiraj full URL (open redirect)
  if (/^https?:\/\//i.test(raw)) return fallback;

  // mora biti interna ruta
  if (!raw.startsWith("/")) return fallback;

  return raw;
}

export async function GET(req, { params }) {
  const { lang } = params;

  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const next = safeNextUrl(lang, url.searchParams.get("next"));

  // Ako Supabase vraća error parametre
  const error = url.searchParams.get("error");
  const errorDesc = url.searchParams.get("error_description");

  if (error) {
    const loginUrl = new URL(`/${lang}/auth/login`, url.origin);
    loginUrl.searchParams.set("next", next);
    loginUrl.searchParams.set(
      "msg",
      errorDesc ? String(errorDesc) : "Auth error",
    );
    return NextResponse.redirect(loginUrl);
  }

  // Najvažniji dio: zamjena code -> session (cookie)
  if (code) {
    const supabase = await createSupabaseServer();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
