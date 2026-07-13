import type { SVGProps } from "react";

const S = (props: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});
const G = "#37A02E";

export const IcHub = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <circle cx="12" cy="12" r="2.6" fill={G} stroke="none" />
    <circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="12" cy="20" r="2" />
    <path d="M10.3 10.6 6.4 7.4M13.7 10.6l3.9-3.2M12 14.6v3.4" />
  </svg>
);
export const IcPortfolio = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" fill={G} stroke="none" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
  </svg>
);
export const IcShield = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M12 3l7 2.5v5.5c0 5-3 8-7 9.5-4-1.5-7-4.5-7-9.5V5.5z" />
    <path d="M8.7 12l2.3 2.3L15.5 10" stroke={G} />
  </svg>
);
export const IcGlobe = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.4 2.6 15.6 0 18M12 3c-2.6 2.4-2.6 15.6 0 18" />
    <circle cx="17.5" cy="7.5" r="1.4" fill={G} stroke="none" />
  </svg>
);
export const IcMail = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2.4" />
    <path d="M3.5 6.5 12 12.5 20.5 6.5" stroke={G} />
  </svg>
);
export const IcPhone = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M6.5 3h11a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3Z" />
    <path d="M10 18h4" stroke={G} />
  </svg>
);
export const IcPin = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M12 21.5c4.2-4 7-7.2 7-11a7 7 0 1 0-14 0c0 3.8 2.8 7 7 11Z" />
    <circle cx="12" cy="10.2" r="2.4" fill={G} stroke="none" />
  </svg>
);
export const IcCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}><path d="M5 12.5 10 17.5 19.5 7" /></svg>
);
export const IcFactory = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M3 21V11l5 3.2V11l5 3.2V7h6v14z" />
    <path d="M16 11h2M16 15h2" stroke={G} />
  </svg>
);
export const IcCrane = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M6 21V5M6 5h13M6 5 3 8M19 5v3.5" />
    <path d="M6 8h5" stroke={G} />
    <path d="M19 8.5v4M17.5 20h3" />
  </svg>
);
export const IcEnergy = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}><path d="M13 2 5 13h5l-1 9 9-12h-5z" fill={G} stroke={G} /></svg>
);
export const IcAgro = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M12 21V9" />
    <path d="M12 12c-3 0-5-1.6-5-4.5C10 7.5 12 9 12 12ZM12 12c3 0 5-1.6 5-4.5C14 7.5 12 9 12 12Z" stroke={G} />
    <path d="M12 9c0-2.6 1.6-4.4 4-5-.2 2.6-1.6 4.4-4 5Z" />
  </svg>
);
export const IcTrade = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" />
    <path d="M3.7 7.2 12 12l8.3-4.8M12 12v9.5" stroke={G} />
  </svg>
);
export const IcGem = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <path d="M6 3h12l3 5-9 13L3 8z" />
    <path d="M3 8h18M9 3 6 8l6 13 6-13-3-5" stroke={G} />
  </svg>
);
export const IcPeople = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 20c0-3.3 2.5-5.4 5.5-5.4s5.5 2.1 5.5 5.4" />
    <circle cx="17" cy="9" r="2.4" stroke={G} />
    <path d="M15.5 14.6c3 .1 5 2.2 5 5.4" stroke={G} />
  </svg>
);
export const IcStar = (p: SVGProps<SVGSVGElement>) => (
  <svg {...S(p)}><path d="M4 8l3.5 4L12 4l4.5 8L20 8v10H4z" fill={G} stroke={G} /></svg>
);

export const GesiaMark = ({ white = false, ...p }: SVGProps<SVGSVGElement> & { white?: boolean }) => (
  <svg viewBox="0 0 100 100" {...p}>
    <path d="M50 6 a44 44 0 1 0 30 76 l-13-14 a25 25 0 1 1 -17-44 z" fill={white ? "#fff" : "#16223F"} />
    <path d="M50 6 a44 44 0 0 1 30 12 l-15 15 a25 25 0 0 0 -15-6 z" fill="#37A02E" />
    <path d="M67 32 a25 25 0 0 1 8 18 h-25 z" fill="#37A02E" opacity=".92" />
  </svg>
);
