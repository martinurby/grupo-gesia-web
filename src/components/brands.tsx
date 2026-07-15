"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRANDS, CAT_LABEL, FILTERS, type Category } from "@/lib/brands";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./motion-bits";
import { cn } from "@/lib/utils";

export function Brands() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<"all" | Category>("all");
  const filtered = BRANDS.filter((b) => active === "all" || b.cat === active);

  return (
    <section id="marcas" className="bg-gradient-to-b from-paper to-[#EBEDF2] py-[72px] md:py-[118px]">
      <div className="mx-auto max-w-[1200px] px-7">
        <Reveal className="mb-14 max-w-[640px]">
          <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-green-600">
            {t("br_eye")}
          </span>
          <h2 className="my-3.5 font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] text-navy-800">
            {t("br_h").replace("{n}", String(BRANDS.length))}
          </h2>
          <p className="text-[17px] text-muted">{t("br_p")}</p>
        </Reveal>

        <div className="mb-9 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f.f}
              onClick={() => setActive(f.f)}
              className={cn(
                "rounded-full border px-4 py-2 font-display text-[13.5px] font-medium transition-all",
                active === f.f
                  ? "border-navy-800 bg-navy-800 text-white"
                  : "border-line-2 bg-white text-navy-700 hover:border-navy-700"
              )}
            >
              {t(f.key)}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((b) => (
              <motion.a
                key={b.k}
                layout
                href={b.url}
                target={b.url !== "#" ? "_blank" : undefined}
                rel={b.url !== "#" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ "--accent": b.accent } as CSSProperties}
                className={cn(
                  "group relative overflow-hidden rounded-[18px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-[6px] hover:border-line-2 hover:shadow-[var(--shadow-big)]",
                  "sm:col-span-2 lg:col-span-2",
                  b.feat && "lg:col-span-3"
                )}
              >
                <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-y-100" />
                <div className="mb-4 flex items-center gap-3.5">
                  <div
                    className={cn(
                      "flex h-14 w-[74px] shrink-0 items-center justify-center rounded-xl border p-2.5 transition-transform duration-300 group-hover:scale-105",
                      b.tile === "dark" ? "border-navy-700 bg-navy-800" : "border-line bg-paper"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/brands/${b.logo}`} alt={b.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <span
                    className="inline-block rounded-md px-2.5 py-1 font-display text-[10.5px] font-semibold uppercase tracking-wide"
                    style={{ color: b.accent, background: `color-mix(in srgb, ${b.accent} 12%, #fff)` }}
                  >
                    {CAT_LABEL[b.cat][lang]}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-navy-800">{b.name}</h3>
                <p className="my-2 mb-4 text-[13.5px] text-muted">{b.role[lang]}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {b.tags[lang].map((tg) => (
                    <li key={tg} className="rounded-[7px] border border-line bg-paper px-2.5 py-1 text-xs text-navy-700">
                      {tg}
                    </li>
                  ))}
                </ul>
                <span className="absolute bottom-[22px] right-[22px] flex h-[34px] w-[34px] -translate-x-1.5 items-center justify-center rounded-full border border-line-2 text-navy-700 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] group-hover:opacity-100">
                  →
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
