export type Lang = "es" | "en";
export type Category = "energia" | "industria" | "comercio" | "servicios" | "premium" | "alimentos" | "digital";

export interface Brand {
  k: string;
  name: string;
  logo: string;
  tile: "light" | "dark";
  cat: Category;
  accent: string;
  url: string;
  feat?: boolean;
  role: Record<Lang, string>;
  tags: Record<Lang, string[]>;
}

export const BRANDS: Brand[] = [
  {
    k: "innobot", name: "INNOBOT", logo: "innobot.png", tile: "light", cat: "energia",
    accent: "#37A02E", url: "https://innobot.com.mx", feat: true,
    role: {
      es: "Automatización, robots colaborativos, accionadores, IA y suministros industriales.",
      en: "Automation, collaborative robots, actuators, AI and industrial supplies.",
    },
    tags: { es: ["Automatización", "Cobots", "IA", "Suministros"], en: ["Automation", "Cobots", "AI", "Supplies"] },
  },
  {
    k: "alpha", name: "Alpha Control y Automatización", logo: "alpha.png", tile: "light", cat: "energia",
    accent: "#E0A500", url: "#",
    role: {
      es: "Integrador de automatización y control: diseña, fabrica, programa y mantiene maquinaria y equipo, con servicio en sitio.",
      en: "Automation and control integrator: designs, builds, programs and maintains machinery and equipment, with on-site service.",
    },
    tags: { es: ["Automatización", "Control", "Maquinaria"], en: ["Automation", "Control", "Machinery"] },
  },
  {
    k: "corasa", name: "CORASA", logo: "corasa.png", tile: "light", cat: "industria",
    accent: "#2F80ED", url: "#", feat: true,
    role: {
      es: "Estructura metálica, mantenimiento industrial, obra civil y maquinaria.",
      en: "Metal structures, industrial maintenance, civil works and machinery.",
    },
    tags: { es: ["Estructura metálica", "Mantenimiento", "Obra civil"], en: ["Steel structures", "Maintenance", "Civil works"] },
  },
  {
    k: "jml", name: "JML Construcciones", logo: "jml.png", tile: "light", cat: "industria",
    accent: "#F2A900", url: "#",
    role: {
      es: "Construcción, mantenimiento industrial, proyectos y ampliaciones dentro de planta: obra civil, estructura metálica e instalaciones de servicios.",
      en: "Construction, industrial maintenance, in-plant projects and expansions: civil works, steel structures and utility installations.",
    },
    tags: { es: ["Obra civil", "Estructura metálica", "Mantenimiento"], en: ["Civil works", "Steel structures", "Maintenance"] },
  },
  {
    k: "merum", name: "Merum", logo: "merum.png", tile: "light", cat: "industria",
    accent: "#64899B", url: "https://www.merum.mx",
    role: {
      es: "Maquinados y manufactura de precisión CNC: cotización ágil desde el modelo del cliente, taller automatizado.",
      en: "CNC precision machining and manufacturing: fast quoting from the client's model, automated shop.",
    },
    tags: { es: ["Maquinados CNC", "Precisión", "Manufactura"], en: ["CNC machining", "Precision", "Manufacturing"] },
  },
  {
    k: "solara", name: "SOLARA", logo: "solara.png", tile: "light", cat: "energia",
    accent: "#FF6B00", url: "https://solaraenergy.mx",
    role: {
      es: "Soluciones energéticas: sistemas solares, obra electromecánica, mantenimiento industrial y código de red.",
      en: "Energy solutions: solar systems, electromechanical works, industrial maintenance and grid-code compliance.",
    },
    tags: { es: ["Sistemas solares", "Electromecánica", "Mantenimiento"], en: ["Solar systems", "Electromechanical", "Maintenance"] },
  },
  {
    k: "climarac", name: "CLIMARAC", logo: "climarac.png", tile: "light", cat: "industria",
    accent: "#2F80ED", url: "#",
    role: {
      es: "Ingeniería de proyectos HVAC, ventilación y extracción, instalación y mantenimiento.",
      en: "HVAC project engineering, ventilation and extraction, installation and maintenance.",
    },
    tags: { es: ["HVAC", "Ventilación"], en: ["HVAC", "Ventilation"] },
  },
  {
    k: "poliestireno", name: "Poliestireno del Norte", logo: "poliestireno.png", tile: "light", cat: "industria",
    accent: "#EAB700", url: "https://poliestirenodelnorte.com",
    role: {
      es: "Empaque de EPS, líneas de producción exclusivas y productos para construcción. Subsidiaria de BES.",
      en: "EPS packaging, exclusive production lines and construction products. A BES subsidiary.",
    },
    tags: { es: ["EPS", "Líneas de producción"], en: ["EPS", "Production lines"] },
  },
  {
    k: "atomo", name: "Átomo", logo: "atomo.png", tile: "light", cat: "industria",
    accent: "#0891B2", url: "#",
    role: {
      es: "Fabricante y comercializadora de químicos para la industria: procesos, limpieza y mantenimiento.",
      en: "Manufacturer and distributor of industrial chemicals: processes, cleaning and maintenance.",
    },
    tags: { es: ["Químicos", "Procesos", "Mantenimiento"], en: ["Chemicals", "Processes", "Maintenance"] },
  },
  {
    k: "cig", name: "CIG", logo: "cig.png", tile: "dark", cat: "comercio",
    accent: "#3E5C86", url: "https://cimaig.com",
    role: {
      es: "Exportaciones, relaciones internacionales, certificaciones y comercialización global.",
      en: "Exports, international relations, certifications and global trade.",
    },
    tags: { es: ["Exportación", "Certificaciones"], en: ["Export", "Certifications"] },
  },
  {
    k: "escobedo", name: "ESCOBEDO", logo: "escobedo.png", tile: "light", cat: "comercio",
    accent: "#E0A312", url: "https://escobedo.com.mx",
    role: {
      es: "Renta de autos y autobuses, flotillas y servicio de chofer.",
      en: "Car and bus rental, fleets and chauffeur service.",
    },
    tags: { es: ["Flotillas", "Chofer"], en: ["Fleets", "Chauffeur"] },
  },
  {
    k: "laralag", name: "LARALAG", logo: "laralag.png", tile: "dark", cat: "industria",
    accent: "#37A02E", url: "https://www.laralag.com",
    role: {
      es: "Agroquímicos, fertilizantes, sal industrial y sal grado alimenticio.",
      en: "Agrochemicals, fertilizers, industrial salt and food-grade salt.",
    },
    tags: { es: ["Agroquímicos", "Sal industrial"], en: ["Agrochemicals", "Industrial salt"] },
  },
  {
    k: "ubuntu", name: "UBUNTU", logo: "ubuntu.png", tile: "light", cat: "servicios",
    accent: "#B98A4E", url: "#",
    role: {
      es: "Capacitación, consultoría en salud emocional y mental, cursos, talleres y coaching de liderazgo.",
      en: "Training, emotional and mental health consulting, courses, workshops and leadership coaching.",
    },
    tags: { es: ["Capacitación", "Coaching"], en: ["Training", "Coaching"] },
  },
  {
    k: "empathy", name: "Empathy Marketing", logo: "empathy.png", tile: "light", cat: "digital",
    accent: "#047CB4", url: "https://empathymarketing.com.mx",
    role: {
      es: "SaaS, desarrollo web y de software a la medida, y sistemas comerciales digitales.",
      en: "SaaS, web and custom software development, and digital commercial systems.",
    },
    tags: { es: ["SaaS", "Desarrollo web", "Software"], en: ["SaaS", "Web development", "Software"] },
  },
  {
    k: "chilchota", name: "Chilchota", logo: "chilchota.png", tile: "light", cat: "alimentos",
    accent: "#D42E24", url: "https://chilchota.mx",
    role: {
      es: "Alimentos y lácteos: quesos, leche, yoghurts, cremas, mantequillas y bebidas.",
      en: "Food & dairy: cheeses, milk, yogurts, creams, butters and beverages.",
    },
    tags: { es: ["Quesos", "Lácteos", "Alimentos"], en: ["Cheese", "Dairy", "Food"] },
  },
  {
    k: "majestic", name: "The Majestic Marble", logo: "majestic-white.png", tile: "dark", cat: "premium",
    accent: "#C9A24B", url: "https://www.themajesticmarble.com",
    role: {
      es: "Minerales no metálicos: suministro de mármol, granito, ónix y cuarzo.",
      en: "Non-metallic minerals: supply of marble, granite, onyx and quartz.",
    },
    tags: { es: ["Mármol", "Granito", "Ónix"], en: ["Marble", "Granite", "Onyx"] },
  },
  {
    k: "escobar", name: "Escobar Cigars", logo: "escobar.png", tile: "dark", cat: "premium",
    accent: "#C9A24B", url: "https://www.escobarcigars.com",
    role: {
      es: "Puros premium internacionales para directores y gerentes.",
      en: "Premium international cigars for directors and managers.",
    },
    tags: { es: ["Puros premium"], en: ["Premium cigars"] },
  },
];

export const CAT_LABEL: Record<Category, Record<Lang, string>> = {
  energia: { es: "Energía y tecnología", en: "Energy & technology" },
  industria: { es: "Industria y construcción", en: "Industry & construction" },
  comercio: { es: "Comercio y logística", en: "Trade & logistics" },
  servicios: { es: "Servicios", en: "Services" },
  premium: { es: "Premium", en: "Premium" },
  alimentos: { es: "Alimentos y consumo", en: "Food & consumer" },
  digital: { es: "Software y desarrollo", en: "Software & development" },
};

export const FILTERS: { f: "all" | Category; key: string }[] = [
  { f: "all", key: "f_all" },
  { f: "industria", key: "f_ind" },
  { f: "energia", key: "f_ene" },
  { f: "comercio", key: "f_com" },
  { f: "digital", key: "f_dig" },
  { f: "servicios", key: "f_ser" },
  { f: "alimentos", key: "f_ali" },
  { f: "premium", key: "f_pre" },
];
