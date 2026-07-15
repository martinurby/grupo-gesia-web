"use client";

import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n";
import { BRANDS } from "@/lib/brands";
import { Magnetic, Reveal, CountUp } from "./motion-bits";
import { Constellation } from "./constellation";

const WORDS: Record<"es" | "en", [string, boolean][]> = {
  es: [["Innovación", false], ["y", false], ["eficiencia", false], ["para", true], ["la", true], ["industria", true]],
  en: [["Innovation", false], ["&", false], ["efficiency", false], ["for", true], ["industry", true]],
};

export function Hero() {
  const { t, lang } = useI18n();
  const words = WORDS[lang];

  return (
    <section className="relative overflow-hidden pb-20 pt-24">
      <div
        className="absolute inset-0 -z-30"
        style={{
          background:
            "radial-gradient(1100px 520px at 80% -10%, rgba(55,160,46,.12), transparent 60%), radial-gradient(900px 620px at 6% 6%, rgba(22,34,63,.06), transparent 55%)",
        }}
      />
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-[0.05] mix-blend-luminosity"
        style={{ backgroundImage: "url('/brands/hex-texture.jpg')" }}
      />

      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-7 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <Reveal>
            <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-green-600">
              {t("hero_eyebrow")}
            </span>
          </Reveal>

          <h1 className="my-5 font-display text-[clamp(40px,6vw,72px)] font-bold leading-[1.05] text-navy-800">
            {words.map(([w, green], i) => (
              <motion.span
                key={`${lang}-${i}`}
                className={green ? "inline-block text-green-600" : "inline-block"}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.08 }}
              >
                {w}
                {i < words.length - 1 ? " " : ""}
              </motion.span>
            ))}
          </h1>

          <Reveal delay={0.1}>
            <p className="mb-8 max-w-[540px] text-[19px] text-muted">
              {t("hero_lead").replace("{n}", String(BRANDS.length))}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex flex-wrap gap-3.5">
              <Magnetic
                href="#contacto"
                className="inline-flex items-center gap-2.5 rounded-full bg-navy-800 px-[22px] py-3 font-display text-[14.5px] font-semibold text-white shadow-[0_2px_10px_rgba(22,34,63,.22)] transition-colors hover:bg-navy-900"
              >
                {t("hero_cta1")} <span aria-hidden>→</span>
              </Magnetic>
              <Magnetic
                href="#marcas"
                className="inline-flex items-center rounded-full border border-line-2 bg-transparent px-[22px] py-3 font-display text-[14.5px] font-semibold text-navy-800 transition-colors hover:border-navy-700 hover:bg-white"
              >
                {t("hero_cta2")}
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-[50px] flex flex-wrap gap-10">
              {[
                { n: BRANDS.length, l: "stat1" },
                { n: 8, l: "stat2" },
                { n: 1, l: "stat3" },
              ].map((s) => (
                <div key={s.l}>
                  <CountUp to={s.n} className="font-display text-[38px] font-bold leading-none tracking-tight text-navy-800" />
                  <div className="mt-1.5 text-[13.5px] text-muted">{t(s.l)}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="flex flex-col items-center gap-5" y={0}>
          <div id="grupo" />
          <Constellation />
          <p className="max-w-[340px] text-center text-sm text-muted">
            {t("hub_cap1")} <b className="font-semibold text-navy-800">{t("hub_cap2").replace("{n}", String(BRANDS.length))}</b>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
