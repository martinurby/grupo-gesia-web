"use client";

import { useI18n } from "@/lib/i18n";
import { GesiaMark } from "./icons";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-navy-900 px-0 pb-8 pt-16 text-[#AEB8CA]">
      <div className="mx-auto max-w-[1200px] px-7">
        <div className="grid grid-cols-2 gap-8 border-b border-white/[0.08] pb-11 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-[11px]">
              <GesiaMark white className="h-[34px] w-[34px]" />
              <span className="font-display text-xl font-bold leading-none tracking-wide text-white">
                GESIA
                <span className="mt-[-3px] block text-[8.5px] font-medium tracking-[0.34em] text-[#6E7A92]">
                  INDUSTRIAL GROUP
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-[280px] text-sm text-[#8B95A9]">{t("foot_blurb")}</p>
          </div>

          <FootCol title={t("foot_brands")} links={[
            ["LARALAG", "https://www.laralag.com"],
            ["INNOBOT", "https://innobot.com.mx"],
            ["CIG", "https://cimaig.com"],
            ["The Majestic Marble", "https://www.themajesticmarble.com"],
            ["Escobar Cigars", "https://www.escobarcigars.com"],
          ]} />

          <FootCol title={t("foot_more")} links={[
            ["SOLARA", "#marcas"],
            ["CLIMARAC", "#marcas"],
            ["CORASA", "#marcas"],
            ["ESCOBEDO", "https://escobedo.com.mx"],
            ["Poliestireno del Norte", "https://poliestirenodelnorte.com"],
          ]} />

          <FootCol title={t("foot_contact")} links={[
            ["contacto@grupogesia.com", "mailto:contacto@grupogesia.com"],
            [t("foot_form"), "#contacto"],
            [t("nav_sectors"), "#sectores"],
          ]} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[13px] text-[#6E7A92]">
          <span>© 2026 Grupo GESIA · Industrial Group</span>
          <span>{t("foot_tag")}</span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="mb-4 font-display text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#6E7A92]">
        {title}
      </h4>
      {links.map(([label, href]) => {
        const ext = href.startsWith("http");
        return (
          <a
            key={label + href}
            href={href}
            target={ext ? "_blank" : undefined}
            rel={ext ? "noopener noreferrer" : undefined}
            className="block py-[5px] text-sm text-[#AEB8CA] transition-all hover:pl-1 hover:text-white"
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
