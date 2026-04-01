"use client";

export default function MacronLoader({ label = "Loading", fullScreen = true }) {
  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-9999 bg-black/95 text-white flex items-center justify-center"
          : "w-full py-10 flex items-center justify-center"
      }
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="flex flex-col items-center gap-4">
        {/* 3 Macron-like bars */}
        <div className="flex items-center gap-2">
          <span className="h-0.75 w-10 bg-white/90 animate-[macronPulse_1.1s_ease-in-out_infinite]" />
          <span className="h-0.75 w-10 bg-white/60 animate-[macronPulse_1.1s_ease-in-out_infinite_0.15s]" />
          <span className="h-0.75 w-10 bg-white/35 animate-[macronPulse_1.1s_ease-in-out_infinite_0.3s]" />
        </div>

        <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">
          {label}
        </p>
      </div>
    </div>
  );
}
