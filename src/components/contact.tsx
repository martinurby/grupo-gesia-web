"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./motion-bits";
import { IcMail, IcPhone, IcPin, IcCheck } from "./icons";
import { BRANDS } from "@/lib/brands";

export function Contact() {
  const { t, lang } = useI18n();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = (f.elements.namedItem("nombre") as HTMLInputElement)?.value.trim();
    const email = (f.elements.namedItem("email") as HTMLInputElement)?.value.trim();
    if (!name || !email) {
      f.reportValidity();
      return;
    }
    setSent(true);
  };

  const fieldCls =
    "w-full rounded-[11px] border border-line-2 bg-paper px-3.5 py-3 text-[14.5px] text-ink outline-none transition focus:border-green focus:bg-white focus:shadow-[0_0_0_3px_rgba(55,160,46,.12)]";
  const labelCls = "mb-1.5 block font-display text-[12.5px] font-semibold tracking-wide text-navy-700";

  const info = [
    { Icon: IcMail, l: "ci_mail", v: "contacto@grupogesia.com" },
    { Icon: IcPhone, l: "ci_phone", v: "+52 —— (por confirmar)" },
    { Icon: IcPin, l: "ci_loc", v: t("ci_locv") },
  ];

  return (
    <section id="contacto" className="relative overflow-hidden bg-navy-800 py-[72px] text-white md:py-[118px]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(760px 420px at 88% 0%, rgba(55,160,46,.22), transparent 60%), radial-gradient(600px 400px at 0% 100%, rgba(120,140,180,.14), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1200px] items-start gap-14 px-7 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <span className="font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#67D65A]">
            {t("co_eye")}
          </span>
          <h2 className="my-4 font-display text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.05] text-white">
            {t("co_h")}
          </h2>
          <p className="mb-9 max-w-[420px] text-[17px] text-[#C4CCDA]">{t("co_p")}</p>
          <div className="flex flex-col gap-[18px]">
            {info.map((c) => (
              <div key={c.l} className="flex items-center gap-3.5">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[11px] border border-white/10 bg-white/[0.08] text-white">
                  <c.Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-xs font-semibold uppercase tracking-wide text-[#93A0B5]">
                    {t(c.l)}
                  </div>
                  <div className="mt-0.5 text-[15.5px] text-white">{c.v}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[22px] bg-white p-8 shadow-[var(--shadow-big)]">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="py-9 text-center"
              >
                <div className="mx-auto mb-4 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-green text-white">
                  <IcCheck className="h-[30px] w-[30px]" strokeWidth={2.4} />
                </div>
                <h3 className="mb-2 font-display text-[22px] text-navy-800">{t("ok_h")}</h3>
                <p className="text-[14.5px] text-muted">{t("ok_p")}</p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="mb-[15px]">
                    <label className={labelCls}>{t("l_name")}</label>
                    <input required type="text" name="nombre" className={fieldCls} />
                  </div>
                  <div className="mb-[15px]">
                    <label className={labelCls}>{t("l_company")}</label>
                    <input type="text" name="empresa" className={fieldCls} />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="mb-[15px]">
                    <label className={labelCls}>{t("l_email")}</label>
                    <input required type="email" name="email" className={fieldCls} />
                  </div>
                  <div className="mb-[15px]">
                    <label className={labelCls}>{t("l_phone")}</label>
                    <input type="tel" name="telefono" className={fieldCls} />
                  </div>
                </div>
                <div className="mb-[15px]">
                  <label className={labelCls}>{t("l_interest")}</label>
                  <select name="interes" className={fieldCls}>
                    <option>{t("opt_general")}</option>
                    {BRANDS.map((b) => (
                      <option key={b.k}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-[15px]">
                  <label className={labelCls}>{t("l_msg")}</label>
                  <textarea name="mensaje" placeholder={t("ph_msg")} className={`${fieldCls} min-h-24 resize-y`} />
                </div>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-navy-800 py-3 font-display text-[14.5px] font-semibold text-white transition-colors hover:bg-navy-900"
                >
                  {t("l_send")} <span aria-hidden>→</span>
                </motion.button>
                <p className="mt-1 text-xs text-muted">{t("l_note")}</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
