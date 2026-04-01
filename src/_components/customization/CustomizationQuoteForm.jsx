"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { submitCustomisationRequest } from "@/app/actions/submitCustomisationRequest";
import { attachCustomisationLogo } from "@/app/actions/attachCustomisationLogo";
import { uploadCustomisationLogo } from "@/_lib/storage/uploadLogo";
import { createSupabaseBrowser } from "@/_lib/supabase/client";

const COPY = {
  hr: {
    methods: [
      { value: "embroidery", label: "Vez" },
      { value: "vinyl", label: "Vinyl tisak" },
      { value: "dtf", label: "DTF tisak" },
      { value: "unsure", label: "Nisam siguran — predložite vi" },
    ],
    success:
      "✅ Zahtjev je primljen. Javit ćemo se naknadno nakon pregleda zahtjeva na broj telefona s vašeg profila.",
    uploadFallback:
      "✅ Zahtjev je spremljen, ali upload loga nije uspio. Logo možete poslati naknadno.",
    method: "Metoda",
    logoUpload: "Upload loga (PNG/JPG/PDF/AI)",
    logoHelp: "Logo se sprema u vaš profil i vezan je uz zahtjev.",
    placement: "Pozicija (npr. prsa/rukav/leđa)",
    placementPlaceholder: "Lijeva prsa / Rukav / Leđa…",
    qty: "Količina",
    qtyPlaceholder: "npr. 20",
    garment: "Artikli (npr. dres, trenerka…)",
    garmentPlaceholder: "Dres / Polo / Hoodie…",
    garmentColor: "Boja artikla",
    garmentColorPlaceholder: "Crna / Bijela / Plava…",
    logoFormat: "Format loga (AI/PDF/EPS/PNG/JPG)",
    logoFormatPlaceholder: "AI / PDF / EPS / PNG / JPG…",
    notes: "Napomena",
    notesPlaceholder: "Napiši detalje: veličina tiska/veza, boje, rok…",
    submit: "Pošalji zahtjev",
    submitting: "Slanje...",
    savedInProfile: "Nakon slanja, zahtjev će biti spremljen u vašem profilu",
  },
  en: {
    methods: [
      { value: "embroidery", label: "Embroidery" },
      { value: "vinyl", label: "Vinyl print" },
      { value: "dtf", label: "DTF print" },
      { value: "unsure", label: "Not sure — please recommend" },
    ],
    success:
      "✅ Your request has been received. We will contact you after reviewing it using the phone number from your profile.",
    uploadFallback:
      "✅ Your request has been saved, but the logo upload failed. You can send the logo later.",
    method: "Method",
    logoUpload: "Logo upload (PNG/JPG/PDF/AI)",
    logoHelp: "The logo is stored in your profile and linked to this request.",
    placement: "Placement (e.g. chest/sleeve/back)",
    placementPlaceholder: "Left chest / Sleeve / Back…",
    qty: "Quantity",
    qtyPlaceholder: "e.g. 20",
    garment: "Garments (e.g. jersey, tracksuit…)",
    garmentPlaceholder: "Jersey / Polo / Hoodie…",
    garmentColor: "Garment color",
    garmentColorPlaceholder: "Black / White / Blue…",
    logoFormat: "Logo format (AI/PDF/EPS/PNG/JPG)",
    logoFormatPlaceholder: "AI / PDF / EPS / PNG / JPG…",
    notes: "Notes",
    notesPlaceholder: "Write details: print/embroidery size, colors, deadline…",
    submit: "Send request",
    submitting: "Sending...",
    savedInProfile:
      "After submission, the request will be saved in your profile",
  },
};

const DRAFT_KEY = "customization_draft";

export default function CustomisationQuoteForm({ lang = "hr" }) {
  const t = COPY[lang] || COPY.hr;

  const router = useRouter();
  const searchParams = useSearchParams();
  const fileRef = useRef(null);

  const [logoFile, setLogoFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [doneMsg, setDoneMsg] = useState("");

  const [draft, setDraft] = useState(null);

  const [state, action, isPending] = useActionState(
    submitCustomisationRequest,
    { ok: false, error: null, requestId: null },
  );

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) setDraft(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (searchParams?.get("resume") !== "1") return;
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) setDraft(JSON.parse(raw));
    } catch {}
  }, [searchParams]);

  function saveDraft(e) {
    try {
      const fd = new FormData(e.currentTarget);
      const nextDraft = {
        method: String(fd.get("method") || ""),
        placement: String(fd.get("placement") || ""),
        qty: String(fd.get("qty") || ""),
        garment: String(fd.get("garment") || ""),
        garment_color: String(fd.get("garment_color") || ""),
        logo_format: String(fd.get("logo_format") || ""),
        notes: String(fd.get("notes") || ""),
      };
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(nextDraft));
    } catch {}
  }

  useEffect(() => {
    async function run() {
      if (!state?.ok || !state?.requestId) return;

      try {
        setDoneMsg("");

        if (logoFile) {
          setUploading(true);

          const supabase = createSupabaseBrowser();
          const { data } = await supabase.auth.getUser();
          const userId = data?.user?.id;
          if (!userId) throw new Error("Not logged in");

          const { path } = await uploadCustomisationLogo({
            userId,
            requestId: state.requestId,
            file: logoFile,
          });

          if (path) {
            const res = await attachCustomisationLogo({
              requestId: state.requestId,
              logoPath: path,
            });
            if (!res?.ok) throw new Error(res?.error || "Attach failed");
          }
        }

        setDoneMsg(t.success);

        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {}

        if (fileRef.current) fileRef.current.value = "";
        setLogoFile(null);

        router.push(`/${lang}/my-account`);
        router.refresh();
      } catch (e) {
        console.error(e);
        setDoneMsg(t.uploadFallback);
      } finally {
        setUploading(false);
      }
    }

    run();
  }, [state?.ok, state?.requestId]); // eslint-disable-line

  const busy = isPending || uploading;

  return (
    <form action={action} onSubmit={saveDraft} className="mt-6 space-y-4">
      <input type="hidden" name="lang" value={lang} />

      {doneMsg ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-900">
          {doneMsg}
        </div>
      ) : null}

      {state?.error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          {state.error}
        </div>
      ) : null}

      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          {t.method}
        </label>
        <select
          name="method"
          defaultValue={draft?.method || "embroidery"}
          className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm bg-white"
          disabled={busy}
          required
        >
          {t.methods.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          {t.logoUpload}
        </label>
        <input
          ref={fileRef}
          type="file"
          accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.svg"
          className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm bg-white"
          disabled={busy}
          onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
        />
        <p className="mt-2 text-xs text-neutral-500">{t.logoHelp}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
            {t.placement}
          </label>
          <input
            name="placement"
            defaultValue={draft?.placement || ""}
            placeholder={t.placementPlaceholder}
            className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm"
            disabled={busy}
          />
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
            {t.qty}
          </label>
          <input
            name="qty"
            type="number"
            min="1"
            defaultValue={draft?.qty || ""}
            placeholder={t.qtyPlaceholder}
            className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm"
            disabled={busy}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
            {t.garment}
          </label>
          <input
            name="garment"
            defaultValue={draft?.garment || ""}
            placeholder={t.garmentPlaceholder}
            className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm"
            disabled={busy}
          />
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
            {t.garmentColor}
          </label>
          <input
            name="garment_color"
            defaultValue={draft?.garment_color || ""}
            placeholder={t.garmentColorPlaceholder}
            className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm"
            disabled={busy}
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          {t.logoFormat}
        </label>
        <input
          name="logo_format"
          defaultValue={draft?.logo_format || ""}
          placeholder={t.logoFormatPlaceholder}
          className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm"
          disabled={busy}
        />
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          {t.notes}
        </label>
        <textarea
          name="notes"
          rows={5}
          defaultValue={draft?.notes || ""}
          placeholder={t.notesPlaceholder}
          className="mt-2 w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm"
          disabled={busy}
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="w-full h-11 rounded-xl border border-black bg-black text-white
                   text-[11px] font-semibold uppercase tracking-[0.18em]
                   hover:bg-white hover:text-black transition disabled:opacity-60"
      >
        {busy ? t.submitting : t.submit}
      </button>

      <p className="text-xs text-neutral-500 leading-6">
        {t.savedInProfile} ({`/${lang}/my-account`}).
      </p>
    </form>
  );
}
