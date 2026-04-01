"use client";

import { useState } from "react";

export default function NewsletterForm({ lang, dict }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | ok | err

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("idle");

    const value = email.trim();
    if (!value || !value.includes("@")) {
      setStatus("err");
      return;
    }

    // placeholder: kasnije spoji na /api/newsletter ili Mailchimp/Sendgrid
    setStatus("ok");
    setEmail("");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-7 mx-auto w-full max-w-xl space-y-3"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={dict?.newsletter?.placeholder || "Email address"}
        className={[
          "w-full",
          "rounded-xl bg-white/7 border border-white/15",
          "px-4 py-3 text-sm text-white placeholder:text-white/40",
          "focus:outline-none focus:ring-2 focus:ring-white/25 focus:border-white/25",
        ].join(" ")}
      />

      <button
        type="submit"
        className={[
          "w-full",
          "rounded-xl px-6 py-3",
          "text-[11px] font-semibold uppercase tracking-[0.18em]",
          "bg-white text-black border border-white",
          "hover:bg-transparent hover:text-white transition",
        ].join(" ")}
      >
        {dict?.newsletter?.cta || "Subscribe"}
      </button>

      {/* status */}
      {status === "ok" && (
        <p className="text-[11px] text-white/70">
          {dict?.newsletter?.success || "Subscribed (placeholder)."}
        </p>
      )}

      {status === "err" && (
        <p className="text-[11px] text-white/70">
          {dict?.newsletter?.error || "Please enter a valid email."}
        </p>
      )}
    </form>
  );
}
