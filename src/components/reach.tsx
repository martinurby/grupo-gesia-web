"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./motion-bits";
import { IcPin, IcHub, IcGlobe } from "./icons";
import type { SVGProps, ReactElement } from "react";

const TIERS: { Icon: (p: SVGProps<SVGSVGElement>) => ReactElement; h: string; p: string }[] = [
  { Icon: IcPin, h: "r1h", p: "r1p" },
  { Icon: IcHub, h: "r2h", p: "r2p" },
  { Icon: IcGlobe, h: "r3h", p: "r3p" },
];

export function Reach() {
  const { t } = useI18n();
  return (
    <section id="alcance" className="bg-gradient-to-b from-[#EBEDF2] to-paper py-[72px] md:py-[118px]">
      <div className="mx-auto max-w-[1200px] px-7">
        <Reveal className="mb-14 max-w-[660px]">
          <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-green-600">
            {t("reach_eye")}
          </span>
          <h2 className="my-3.5 font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] text-navy-800">
            {t("reach_h")}
          </h2>
          <p className="text-[17px] text-muted">{t("reach_p")}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.h} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-[18px] border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[var(--shadow-md)]">
                <span className="absolute right-6 top-6 font-display text-[40px] font-bold leading-none text-paper-2 transition-colors group-hover:text-green-050">
                  0{i + 1}
                </span>
                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-white transition-all duration-300 group-hover:-rotate-6 group-hover:bg-green">
                  <tier.Icon className="h-7 w-7" />
                </div>
                <h3 className="relative mb-2.5 font-display text-xl font-semibold tracking-tight text-navy-800">
                  {t(tier.h)}
                </h3>
                <p className="relative text-[14.5px] text-muted">{t(tier.p)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
