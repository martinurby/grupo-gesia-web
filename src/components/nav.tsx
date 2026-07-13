"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { GesiaMark } from "./icons";
import { Magnetic } from "./motion-bits";
import { cn } from "@/lib/utils";

const LINKS: [string, string][] = [
  ["#nosotros", "nav_about"],
  ["#grupo", "nav_group"],
  ["#marcas", "nav_brands"],
  ["#sectores", "nav_sectors"],
  ["#contacto", "nav_contact"],
];

export function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setW(h > 0 ? (scrollY / h) * 100 : 0);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div
      className="fixed left-0 top-0 z-[100] h-[3px] bg-gradient-to-r from-green to-[#5fce54] transition-[width] duration-100"
      style={{ width: `${w}%` }}
    />
  );
}

function LangToggle() {
  const { lang, setLang } = useI18n();
  return (
    <div className="flex overflow-hidden rounded-full border border-line-2 font-display text-xs font-semibold">
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={cn(
            "px-[11px] py-1.5 uppercase tracking-wide transition-colors",
            lang === l ? "bg-navy-800 text-white" : "text-muted hover:text-navy-800"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 10);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header
        className={cn(
          "sticky top-0 z-50 border-b backdrop-blur-md transition-colors",
          scrolled ? "border-line bg-paper/90" : "border-transparent bg-paper/70"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-7">
          <a href="#top" className="flex items-center gap-[11px]" aria-label="Grupo GESIA">
            <GesiaMark className="h-[34px] w-[34px]" />
            <span className="font-display text-xl font-bold leading-none tracking-wide text-navy-800">
              GESIA
              <span className="mt-[-3px] block text-[8.5px] font-medium tracking-[0.34em] text-muted">
                INDUSTRIAL GROUP
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-[34px] md:flex">
            {LINKS.map(([href, key]) => (
              <a
                key={href}
                href={href}
                className="relative py-1 text-[14.5px] font-normal text-navy-700 after:absolute after:-bottom-px after:left-0 after:h-[1.5px] after:w-0 after:bg-green after:transition-all after:duration-300 hover:after:w-full"
              >
                {t(key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <LangToggle />
            <Magnetic
              href="#contacto"
              className="hidden rounded-full bg-navy-800 px-[22px] py-3 font-display text-[14.5px] font-semibold text-white shadow-[0_2px_10px_rgba(22,34,63,.22)] transition-colors hover:bg-navy-900 sm:inline-block"
            >
              {t("nav_cta")}
            </Magnetic>
          </div>
        </div>
      </header>
    </>
  );
}
