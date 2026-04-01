"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

function getYouTubeId(url) {
  try {
    const u = new URL(url);

    if (u.hostname.includes("youtu.be")) return u.pathname.replace("/", "");

    const v = u.searchParams.get("v");
    if (v) return v;

    const parts = u.pathname.split("/").filter(Boolean);
    const embedIdx = parts.indexOf("embed");
    if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1];
  } catch {}
  return "";
}

export default function HomeVideoHero({
  videoUrl,
  title = "Macron Zagreb video",
  autoPlayOnView = true,
  threshold = 0.35,
  // local asset u /public (npr: /macron-zagreb-logo.jpg ili /macron-logo-white.png)
  logoSrc = "/macron-zagreb-logo.jpg",
  slogan = "WORK HARD. PLAY HARD.",
}) {
  const [loaded, setLoaded] = useState(false); // iframe mounted
  const [shouldPlay, setShouldPlay] = useState(false); // autoplay param
  const [userStarted, setUserStarted] = useState(false); // click to start if autoplay blocked

  const wrapRef = useRef(null);

  const vid = useMemo(() => getYouTubeId(videoUrl), [videoUrl]);

  // Autoload when visible
  useEffect(() => {
    if (!autoPlayOnView) return;
    const el = wrapRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setLoaded(true);
          setShouldPlay(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [autoPlayOnView, threshold]);

  const embedSrc = useMemo(() => {
    if (!vid) return "";

    // IMPORTANT: autoplay + mute + playsinline for iOS/Safari policy
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
      autoplay: shouldPlay ? "1" : "0",
      mute: "1",
      controls: "1",
      // NOTE: YouTube overlay UI (share/title) se ne moze 100% maknut u embedu.
      // Za “cist” player treba self-hosted video ili premium player rjesenje.
    });

    return `https://www.youtube-nocookie.com/embed/${vid}?${params.toString()}`;
  }, [vid, shouldPlay]);

  if (!vid) return null;

  function handleStart() {
    // mount iframe + force autoplay attempt
    setLoaded(true);
    setShouldPlay(true);
    setUserStarted(true);
  }

  const showOverlay = !loaded || !userStarted; // iOS može blokirat autoplay → ostavi overlay dok user ne klikne

  return (
    <section className="bg-black border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div
          ref={wrapRef}
          className="relative w-full aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
        >
          {/* VIDEO */}
          {loaded && (
            <iframe
              src={embedSrc}
              title={title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}

          {/* NOSCRIPT fallback */}
          <noscript>
            <iframe
              src={embedSrc}
              title={title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </noscript>

          {/* ENTERPRISE OVERLAY (dok se ne ucita / dok user ne klikne) */}
          {showOverlay && (
            <button
              type="button"
              onClick={handleStart}
              className="absolute inset-0 w-full h-full text-left"
              aria-label="Play video"
            >
              {/* premium dark gradient */}
              <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_30%_20%,rgba(255,255,255,0.10),transparent_60%),radial-gradient(900px_circle_at_70%_60%,rgba(255,255,255,0.07),transparent_55%)]" />
              <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/55 to-black/80" />

              {/* content */}
              <div className="relative z-10 h-full w-full flex items-center justify-center p-6">
                <div className="w-full max-w-2xl text-center">
                  <div className="mx-auto w-44 sm:w-52 md:w-60">
                    <div className="relative w-full h-12 sm:h-14 md:h-16">
                      <Image
                        src={logoSrc}
                        alt="Macron Zagreb"
                        fill
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>

                  <p className="mt-5 text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.35em] opacity-90">
                    {slogan}
                  </p>

                  <h2 className="mt-3 text-white text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
                    Official Store Experience
                  </h2>

                  {/* Play pill */}
                  <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 ring-1 ring-white/15 backdrop-blur">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black font-bold">
                      ▶
                    </span>
                    <span className="text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
                      Tap to play
                    </span>
                  </div>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
