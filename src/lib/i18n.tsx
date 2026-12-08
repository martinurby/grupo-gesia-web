"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Lang } from "./brands";

type Dict = Record<string, Record<Lang, string>>;

export const DICT: Dict = {
  nav_about: { es: "Nosotros", en: "About" },
  nav_group: { es: "El grupo", en: "The group" },
  nav_brands: { es: "Marcas", en: "Brands" },
  nav_sectors: { es: "Sectores", en: "Sectors" },
  nav_contact: { es: "Contacto", en: "Contact" },
  nav_cta: { es: "Solicitar información", en: "Request information" },

  hero_eyebrow: { es: "Comercializadora global · Marca paraguas", en: "Global distributor · Umbrella brand" },
  hero_lead: {
    es: "Grupo GESIA reúne {n} marcas aliadas bajo un mismo sello: un solo punto de contacto para toda tu operación industrial, de la automatización y la energía a la construcción, los maquinados y los servicios especializados. Raíz regional en La Laguna, con capacidad nacional e internacional.",
    en: "Grupo GESIA brings together {n} allied brands under one name: a single point of contact for your entire industrial operation, from automation and energy to construction, machining and specialized services. Rooted in La Laguna, with national and international reach.",
  },
  hero_cta1: { es: "Solicitar información", en: "Request information" },
  hero_cta2: { es: "Conocer las marcas", en: "Explore the brands" },
  stat1: { es: "Marcas aliadas", en: "Allied brands" },
  stat2: { es: "Sectores atendidos", en: "Sectors served" },
  stat3: { es: "Punto de contacto", en: "Point of contact" },
  hub_cap1: { es: "Una sola solicitud conecta con", en: "A single request connects you to" },
  hub_cap2: { es: "las {n} marcas del grupo.", en: "all {n} brands in the group." },

  strip_lbl: { es: "Marcas que integran el grupo", en: "Brands within the group" },

  why_eye: { es: "Por qué GESIA", en: "Why GESIA" },
  why_h: { es: "La ventaja de un solo aliado industrial", en: "The advantage of one industrial partner" },
  why_p: {
    es: "En lugar de negociar con múltiples proveedores, tratas con un equipo que coordina todo el portafolio. Menos fricción, más resultados.",
    en: "Instead of negotiating with multiple suppliers, you deal with one team that coordinates the entire portfolio. Less friction, more results.",
  },
  p1h: { es: "Un solo punto de contacto", en: "A single point of contact" },
  p1p: { es: "Coordinamos marcas y proveedores por ti. Tú tratas con un único equipo, de principio a fin.", en: "We coordinate brands and suppliers for you. You deal with one team, start to finish." },
  p2h: { es: "Portafolio integral", en: "Integrated portfolio" },
  p2p: { es: "Del acero y el HVAC a la robótica, la energía y los minerales: soluciones que se complementan.", en: "From steel and HVAC to robotics, energy and minerals: solutions that complement each other." },
  p3h: { es: "Respaldo y trayectoria", en: "Proven backing" },
  p3p: { es: "Marcas con operación real y experiencia comprobada en cada especialidad.", en: "Brands with real operations and demonstrated expertise in each specialty." },
  p4h: { es: "Alcance internacional", en: "International reach" },
  p4p: { es: "Exportación, certificaciones y relaciones comerciales globales a través de nuestra división CIG.", en: "Export, certifications and global trade relationships through our CIG division." },

  reach_eye: { es: "Alcance", en: "Reach" },
  reach_h: { es: "Un grupo sólido, con alcance que crece contigo", en: "A solid group, with reach that grows with you" },
  reach_p: { es: "Raíz regional, ejecución nacional y capacidad internacional.", en: "Regional roots, national execution, international capacity." },
  r1h: { es: "Raíz regional", en: "Regional roots" },
  r1p: { es: "Operamos desde la Comarca Lagunera, cerca de tu planta y tu operación.", en: "We operate from the Comarca Lagunera, close to your plant and operations." },
  r2h: { es: "Capacidad nacional", en: "National capacity" },
  r2p: { es: "Proyectos, suministro y servicio en planta en todo México.", en: "Projects, supply and in-plant service across Mexico." },
  r3h: { es: "Alcance internacional", en: "International reach" },
  r3p: { es: "Exportación, certificaciones y relaciones comerciales globales a través de CIG.", en: "Export, certifications and global trade relationships through CIG." },

  br_eye: { es: "Nuestras marcas aliadas", en: "Our allied brands" },
  br_h: { es: "{n} especialistas, un mismo estándar", en: "{n} specialists, one standard" },
  br_p: { es: "Filtra por sector para encontrar la solución que necesitas.", en: "Filter by sector to find the solution you need." },
  f_all: { es: "Todas", en: "All" },
  f_ind: { es: "Industria y construcción", en: "Industry & construction" },
  f_ene: { es: "Energía y tecnología", en: "Energy & technology" },
  f_com: { es: "Comercio y logística", en: "Trade & logistics" },
  f_dig: { es: "Software", en: "Software" },
  f_ser: { es: "Servicios", en: "Services" },
  f_ali: { es: "Alimentos", en: "Food" },
  f_pre: { es: "Premium", en: "Premium" },

  se_eye: { es: "Sectores que atendemos", en: "Sectors we serve" },
  se_h: { es: "Soluciones para toda la cadena industrial", en: "Solutions across the industrial chain" },
  sec1: { es: "Manufactura y automatización", en: "Manufacturing & automation" },
  sec2: { es: "Construcción e infraestructura", en: "Construction & infrastructure" },
  sec3: { es: "Energía y sustentabilidad", en: "Energy & sustainability" },
  sec4: { es: "Agroindustria", en: "Agribusiness" },
  sec5: { es: "Comercio exterior y logística", en: "Foreign trade & logistics" },
  sec6: { es: "Minería y minerales", en: "Mining & minerals" },
  sec7: { es: "Capital humano y capacitación", en: "Human capital & training" },
  sec8: { es: "Corporativo y premium", en: "Corporate & premium" },

  co_eye: { es: "Hablemos", en: "Let's talk" },
  co_h: { es: "Cuéntanos qué necesitas", en: "Tell us what you need" },
  co_p: {
    es: "Describe tu proyecto y te conectamos con la marca o el equipo indicado dentro del grupo. Respondemos en menos de 24 horas hábiles.",
    en: "Describe your project and we'll connect you with the right brand or team within the group. We reply within 24 business hours.",
  },
  ci_mail: { es: "Correo", en: "Email" },
  ci_phone: { es: "Teléfono", en: "Phone" },
  ci_loc: { es: "Ubicación", en: "Location" },
  ci_locv: { es: "Región La Laguna, México", en: "La Laguna region, Mexico" },
  l_name: { es: "Nombre*", en: "Name*" },
  l_company: { es: "Empresa", en: "Company" },
  l_email: { es: "Correo*", en: "Email*" },
  l_phone: { es: "Teléfono", en: "Phone" },
  l_interest: { es: "Marca o área de interés", en: "Brand or area of interest" },
  l_msg: { es: "Mensaje", en: "Message" },
  ph_msg: { es: "¿Qué necesitas resolver?", en: "What do you need to solve?" },
  l_send: { es: "Enviar solicitud", en: "Send request" },
  l_note: { es: "* Campos obligatorios. Prototipo de demostración — el envío aún no está conectado.", en: "* Required fields. Demo prototype — submission is not connected yet." },
  opt_general: { es: "Consulta general", en: "General inquiry" },
  ok_h: { es: "¡Solicitud recibida!", en: "Request received!" },
  ok_p: { es: "Gracias. Un asesor de GESIA te contactará muy pronto.", en: "Thank you. A GESIA advisor will contact you shortly." },

  foot_blurb: { es: "Comercializadora global que agrupa marcas aliadas para ofrecer soluciones integrales a la industria.", en: "A global distributor grouping allied brands to deliver integrated solutions for industry." },
  foot_brands: { es: "Marcas", en: "Brands" },
  foot_more: { es: "Más marcas", en: "More brands" },
  foot_contact: { es: "Contacto", en: "Contact" },
  foot_form: { es: "Solicitar información", en: "Request information" },
  foot_tag: { es: "Innovación y eficiencia para la industria", en: "Innovation and efficiency for industry" },
};

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const s = localStorage.getItem("gesia_lang") as Lang | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (s === "en" || s === "es") setLangState(s);
    } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("gesia_lang", l); } catch {}
    if (typeof document !== "undefined") document.documentElement.lang = l;
  }, []);

  const t = useCallback((key: string) => DICT[key]?.[lang] ?? key, [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n must be used within I18nProvider");
  return c;
}
