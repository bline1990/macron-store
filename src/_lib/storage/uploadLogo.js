"use client";

import { createSupabaseBrowser } from "@/_lib/supabase/client";

function safeFileName(name) {
  return String(name || "logo")
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function uploadCustomisationLogo({ userId, requestId, file }) {
  if (!file) return { path: null };

  const supabase = createSupabaseBrowser();

  const fileName = safeFileName(file.name);
  const path = `${userId}/${requestId}/${Date.now()}-${fileName}`;

  const { error } = await supabase.storage
    .from("customisation-logos")
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "image/png",
    });

  if (error) throw error;

  return { path };
}
