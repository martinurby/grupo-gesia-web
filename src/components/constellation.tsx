"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { BRANDS } from "@/lib/brands";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Constellation() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const n = BRANDS.length;
  const R = 39;
  const pts = BRANDS.map((b, i) => {
    const a = ((-90 + i * (360 / n)) * Math.PI) / 180;
    return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a), b, i };
  });

  return (
    <div ref={ref} className="relative aspect-square w-[min(460px,86vw)]">
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        {pts.map((p) => (
          <motion.line
            key={p.b.k}
            x1={50} y1={50} x2={p.x} y2={p.y}
            stroke="#233251" strokeWidth={0.4} strokeDasharray="2 2"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.28 } : {}}
            transition={{ duration: 0.8, delay: 0.3 + p.i * 0.05 }}
          />
        ))}
      </svg>

      <div className="absolute inset-[8%] rounded-full border border-dashed border-navy-700/15 animate-spin-slow" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-green/20 animate-spin-slow [animation-direction:reverse] [animation-duration:44s]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-green animate-pulse-ring" />

      {pts.map((p) => (
        <motion.div
          key={p.b.k}
          className="group absolute z-[4]"
          style={{ left: `${p.x}%`, top: `${p.y}%`, translateX: "-50%", translateY: "-50%" }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 + p.i * 0.06 }}
        >
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-md bg-navy-900 px-2.5 py-1 font-display text-[11px] font-semibold text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            {p.b.name}
          </span>
          <div
            className={cn(
              "flex h-[60px] w-[60px] items-center justify-center rounded-[15px] border p-2.5 shadow-[var(--shadow-mid)] transition-transform duration-300 animate-bob group-hover:scale-[1.16] group-hover:[animation-play-state:paused]",
              p.b.tile === "dark" ? "border-navy-700 bg-navy-800" : "border-line bg-white"
            )}
            style={{ animationDelay: `${p.i * 0.4}s` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/brands/${p.b.logo}`} alt={p.b.name} className="max-h-full max-w-full object-contain" />
          </div>
        </motion.div>
      ))}

      <div className="absolute left-1/2 top-1/2 z-[3] flex h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_34%_30%,#fff_0%,#eef0f4_46%,#dfe3ea_74%,#cdd3dc_100%)] shadow-[0_12px_40px_rgba(6,27,65,.22),inset_0_2px_8px_rgba(255,255,255,.7)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brands/gesia/iso-navy.png" alt="GESIA" className="h-[54px] w-auto" />
      </div>
    </div>
  );
}
