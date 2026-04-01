"use client";

import { useState } from "react";

export default function CampSignupForm({ lang }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [msg, setMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setErrorMsg("");
    setMsg("");

    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await fetch("/api/gf/camps/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          parent_name: payload.parent_name,
          phone: payload.phone,
          email: payload.email,
          child_name: payload.child_name,
          age: payload.age,
          note: payload.note || "",
        }),
      });

      const json = await res.json();

      if (!json?.ok) {
        setLoading(false);
        setErrorMsg(json?.error || "Something went wrong. Please try again.");
        return;
      }

      setSuccess(true);
      setMsg("Application received. Redirecting to payment…");

      // ✅ odmah vodi na Monri (GF WP)
      window.location.href = json.payment_url;
    } catch (err) {
      setLoading(false);
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          name="parent_name"
          required
          placeholder="Parent full name"
          className="h-11 px-4 rounded-xl border border-neutral-300 bg-white text-sm"
        />
        <input
          name="phone"
          required
          placeholder="Phone"
          className="h-11 px-4 rounded-xl border border-neutral-300 bg-white text-sm"
        />
      </div>

      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        className="h-11 w-full px-4 rounded-xl border border-neutral-300 bg-white text-sm"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          name="child_name"
          required
          placeholder="Child full name"
          className="h-11 px-4 rounded-xl border border-neutral-300 bg-white text-sm"
        />
        <input
          name="age"
          required
          placeholder="Age"
          className="h-11 px-4 rounded-xl border border-neutral-300 bg-white text-sm"
        />
      </div>

      <textarea
        name="note"
        placeholder="Note (optional)"
        rows={4}
        className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm"
      />

      <button
        type="submit"
        disabled={loading}
        className={[
          "w-full h-11 rounded-xl text-[11px] font-semibold uppercase tracking-[0.18em] border transition",
          loading
            ? "bg-neutral-200 text-neutral-500 border-neutral-200 cursor-not-allowed"
            : "bg-black text-white border-black hover:bg-white hover:text-black",
        ].join(" ")}
      >
        {loading ? "Submitting…" : "Submit application & pay"}
      </button>

      {success && (
        <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4">
          <p className="text-sm font-semibold text-green-900">
            Prijava je zaprimljena ✅
          </p>
          <p className="mt-1 text-sm text-green-800">
            Preusmjeravamo vas na plaćanje…
          </p>
        </div>
      )}

      {errorMsg && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-semibold text-red-900">Greška</p>
          <p className="mt-1 text-sm text-red-800">{errorMsg}</p>
        </div>
      )}

      {msg ? <p className="text-xs text-neutral-600">{msg}</p> : null}
    </form>
  );
}
