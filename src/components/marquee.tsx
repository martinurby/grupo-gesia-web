"use client";

import { BRANDS } from "@/lib/brands";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Marquee() {
  const { t } = useI18n();
  const seq = [...BRANDS, ...BRANDS];
  return (
    <div className="overflow-hidden border-y border-line bg-white py-[26px]">
      <div className="mx-auto max-w-[1200px] px-7">
        <div className="mb-[18px] text-center font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {t("strip_lbl")}
        </div>
      </div>
      <div className="relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {seq.map((b, i) => (
            <div
              key={i}
              className={cn(
                "flex h-14 w-[132px] shrink-0 items-center justify-center rounded-xl border p-3 opacity-60 grayscale transition-all duration-300 hover:-translate-y-[3px] hover:opacity-100 hover:shadow-[var(--shadow-mid)] hover:grayscale-0",
                b.tile === "dark" ? "border-navy-700 bg-navy-800" : "border-line bg-white"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brands/${b.logo}`} alt={b.name} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
