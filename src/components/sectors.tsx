"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./motion-bits";
import { IcFactory, IcCrane, IcEnergy, IcAgro, IcTrade, IcGem, IcPeople, IcStar } from "./icons";
import type { SVGProps, ReactElement } from "react";

const SECTORS: { Icon: (p: SVGProps<SVGSVGElement>) => ReactElement; k: string }[] = [
  { Icon: IcFactory, k: "sec1" },
  { Icon: IcCrane, k: "sec2" },
  { Icon: IcEnergy, k: "sec3" },
  { Icon: IcAgro, k: "sec4" },
  { Icon: IcTrade, k: "sec5" },
  { Icon: IcGem, k: "sec6" },
  { Icon: IcPeople, k: "sec7" },
  { Icon: IcStar, k: "sec8" },
];

export function Sectors() {
  const { t } = useI18n();
  return (
    <section id="sectores" className="py-[72px] md:py-[118px]">
      <div className="mx-auto max-w-[1200px] px-7">
        <Reveal className="mb-14 max-w-[640px]">
          <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-green-600">
            {t("se_eye")}
          </span>
          <h2 className="my-3.5 font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] text-navy-800">
            {t("se_h")}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((s, i) => (
            <Reveal key={s.k} delay={(i % 4) * 0.05}>
              <div className="group flex h-full items-center gap-3.5 rounded-2xl border border-line bg-white px-5 py-[18px] transition-all duration-300 hover:-translate-y-1 hover:border-green hover:shadow-[var(--shadow-mid)]">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[11px] bg-green-050 text-green-600 transition-all duration-300 group-hover:-rotate-6 group-hover:bg-green group-hover:text-white">
                  <s.Icon className="h-6 w-6" />
                </div>
                <span className="text-[14.5px] font-medium text-navy-800">{t(s.k)}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
