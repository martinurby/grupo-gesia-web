"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./motion-bits";
import { IcHub, IcPortfolio, IcShield, IcGlobe } from "./icons";
import type { SVGProps, ReactElement } from "react";

const PILLARS: { Icon: (p: SVGProps<SVGSVGElement>) => ReactElement; h: string; p: string }[] = [
  { Icon: IcHub, h: "p1h", p: "p1p" },
  { Icon: IcPortfolio, h: "p2h", p: "p2p" },
  { Icon: IcShield, h: "p3h", p: "p3p" },
  { Icon: IcGlobe, h: "p4h", p: "p4p" },
];

export function Value() {
  const { t } = useI18n();
  return (
    <section id="nosotros" className="py-[72px] md:py-[118px]">
      <div className="mx-auto max-w-[1200px] px-7">
        <Reveal className="mb-14 max-w-[640px]">
          <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-green-600">
            {t("why_eye")}
          </span>
          <h2 className="my-3.5 font-display text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] text-navy-800">
            {t("why_h")}
          </h2>
          <p className="text-[17px] text-muted">{t("why_p")}</p>
        </Reveal>

        <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pl, i) => (
            <Reveal key={pl.h} delay={i * 0.08}>
              <div className="group h-full rounded-[18px] border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[var(--shadow-mid)]">
                <div className="mb-[18px] flex h-12 w-12 items-center justify-center rounded-[13px] bg-navy-800 text-white transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-green">
                  <pl.Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold tracking-tight text-navy-800">{t(pl.h)}</h3>
                <p className="text-sm text-muted">{t(pl.p)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
