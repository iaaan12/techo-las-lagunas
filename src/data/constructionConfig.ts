/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL — Construcción Colectiva Las Lagunas
 * ============================================================
 *
 *  Este es el ÚNICO archivo que necesitás editar para adaptar la
 *  página a una nueva construcción. Cambiá los datos acá y se
 *  reflejan en toda la web.
 *
 *  Convención de placeholders:
 *    - Cualquier dato entre corchetes [ASÍ] o marcado con
 *      "placeholder" es un dato que DEBE confirmarse antes de
 *      compartir la web. No inventes datos sensibles
 *      (direcciones, teléfonos, horarios exactos).
 * ============================================================
 */

export interface DateInfo {
  /** Fecha en formato ISO (YYYY-MM-DD) */
  iso: string;
  /** Etiqueta corta, ej: "Viernes" */
  dayName: string;
  /** Etiqueta larga, ej: "Viernes 14 de agosto" */
  fullLabel: string;
}

export interface ScheduleBlock {
  time: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ScheduleDay {
  id: string;
  dayName: string;
  dateLabel: string;
  theme: string;
  /** true si los horarios son placeholders no confirmados */
  timesPlaceholder?: boolean;
  blocks: ScheduleBlock[];
}

export interface RoleInfo {
  id: string;
  name: string;
  short: string;
  icon: string;
  color: string;
  purpose: string;
  turnTo: string;
  resolves: string[];
}

export interface PackingItem {
  id: string;
  label: string;
  hint?: string;
  /** Marca como obligatorio para destacar visualmente */
  required?: boolean;
}

export interface PackingCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  items: PackingItem[];
}

export interface SafetyRule {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: "obligatoria" | "recomendada";
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { id: string; label: string; correct: boolean }[];
  explanation: string;
}

export interface SelfCareTip {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface WeatherAlert {
  id: string;
  condition: string;
  icon: string;
  color: string;
  tips: string[];
  active: boolean;
}

export interface CommunityPair {
  do: string;
  dont: string;
}

export interface CoexistenceRule {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  id: string;
  role: string;
  name: string;
  phone?: string;
  whatsapp?: string;
  situations: string[];
  /** true si es un contacto placeholder no confirmado */
  placeholder?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: "general" | "construccion" | "logistica" | "cuidado";
}

export interface Scenario {
  id: string;
  situation: string;
  icon: string;
  options: { id: string; label: string; correct: boolean; feedback: string; turnTo: string }[];
}

export interface BarrioPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface ConstructionConfig {
  construction: {
    title: string;
    subtitle: string;
    slogan: string;
    housingCount: number;
    barrioName: string;
    sede: string;
    province: string;
    dates: DateInfo[];
    /** Fecha/hora de inicio en ISO para la cuenta regresiva */
    countdownTarget: string;
    heroImage: string;
    heroPhrase: string;
    organizer: string;
  };
  schedule: ScheduleDay[];
  school: {
    name: string;
    addressPlaceholder: string;
    mapsLink: string;
    notes: string;
  };
  meetingPoints: {
    title: string;
    description: string;
    mapsLink: string;
    notes: string;
  }[];
  contacts: ContactInfo[];
  emergencyPhones: { label: string; number: string }[];
  roles: RoleInfo[];
  packingCategories: PackingCategory[];
  notToBring: { id: string; label: string; reason: string; icon: string }[];
  safetyRules: SafetyRule[];
  safetyQuiz: QuizQuestion[];
  selfCare: SelfCareTip[];
  weatherAlerts: WeatherAlert[];
  communityDoDont: CommunityPair[];
  communityPrinciples: string[];
  coexistenceRules: CoexistenceRule[];
  barrio: {
    name: string;
    description: string;
    access: string;
    mobility: string[];
    mapsLink: string;
    photos: BarrioPhoto[];
  };
  whoToTurnTo: { situation: string; role: string; icon: string }[];
  faq: FAQItem[];
  scenarios: Scenario[];
  links: {
    whatsappGroup: string;
    shareUrl: string;
    instagram: string;
    facebook: string;
    website: string;
  };
  commitment: {
    text: string;
    badgeText: string;
  };
  testimonials: Testimonial[];
  glossary: GlossaryTerm[];
  achievements: Achievement[];
  preArrival: PreArrivalTask[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  construction: string;
  year: number;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: "rol" | "construccion" | "organizacion" | "territorio";
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Condición para desbloquear, evaluada por el hook */
  condition: "checklist_50" | "checklist_100" | "quiz_perfect" | "simulator_all" | "read_all" | "commitment" | "visit_roles" | "visit_safety";
}

export interface PreArrivalTask {
  id: string;
  task: string;
  detail?: string;
  icon: string;
  /** días antes del evento */
  daysBefore: number;
}

export const constructionConfig: ConstructionConfig = {
  construction: {
    title: "Construcción Colectiva Las Lagunas",
    subtitle: "14, 15 y 16 de agosto de 2026",
    slogan: "Tres días. Seis viviendas. Un barrio construyendo en colectivo.",
    housingCount: 6,
    barrioName: "Las Lagunas",
    sede: "Salta",
    province: "Salta Capital, Argentina",
    dates: [
      { iso: "2026-08-14", dayName: "Viernes", fullLabel: "Viernes 14 de agosto" },
      { iso: "2026-08-15", dayName: "Sábado", fullLabel: "Sábado 15 de agosto" },
      { iso: "2026-08-16", dayName: "Domingo", fullLabel: "Domingo 16 de agosto" },
    ],
    /** Inicio del operativo: Viernes 14 de agosto de 2026, 19:00 hs Argentina (UTC-03:00) */
    countdownTarget: "2026-08-14T19:00:00-03:00",
    heroImage: "/images/hero-construccion.png",
    heroPhrase: "No venimos a ayudar. Venimos a construir a la par.",
    organizer: "TECHO Argentina — Sede Salta — Jefatura de Trabajo",
  },

  schedule: [
    {
      id: "viernes",
      dayName: "Viernes",
      dateLabel: "14 de agosto",
      theme: "Encuentro y preparación",
      timesPlaceholder: false,
      blocks: [
        {
          time: "19:00",
          title: "Inicio del operativo / envío",
          description: "Comienza el fin de semana de construcción colectiva.",
          icon: "clipboard-check",
        },
        {
          time: "21:30",
          title: "Llegada a la escuela sede",
          description: "Llegada del voluntariado a la escuela sede. Acreditación y bienvenida.",
          icon: "users",
        },
        {
          time: "22:00",
          title: "Cena",
          description: "Cena compartida en la escuela sede.",
          icon: "utensils",
        },
        {
          time: "22:45",
          title: "Bienvenida general",
          description: "Espacio de bienvenida, presentación del fin de semana y dinámicas de integración.",
          icon: "shield",
        },
        {
          time: "23:20",
          title: "Espacio JCs / herramientas / organización",
          description: "Jefxs de Cuadrilla preparan herramientas y materiales para el sábado.",
          icon: "hard-hat",
        },
        {
          time: "00:00",
          title: "Reunión o espacio de roles",
          description: "Espacio por roles. Preparación para el día de construcción.",
          icon: "moon",
        },
      ],
    },
    {
      id: "sabado",
      dayName: "Sábado",
      dateLabel: "15 de agosto",
      theme: "Construcción",
      timesPlaceholder: false,
      blocks: [
        {
          time: "06:30",
          title: "Levantada",
          description: "Levantada del voluntariado en la escuela sede.",
          icon: "moon",
        },
        {
          time: "07:00",
          title: "Desayuno",
          description: "Desayuno comunitario en la escuela sede.",
          icon: "coffee",
        },
        {
          time: "07:30",
          title: "Armado / organización de cuadrillas",
          description: "Armado de cuadrillas, asignación de tareas y preparación de materiales.",
          icon: "users",
        },
        {
          time: "08:00",
          title: "Salida al barrio",
          description: "Salida al barrio Las Lagunas.",
          icon: "bus",
        },
        {
          time: "08:30",
          title: "Envío / llegada / repartida de cuadrillas",
          description: "Llegada al barrio, encuentro con las familias y distribución de cuadrillas.",
          icon: "hard-hat",
        },
        {
          time: "Durante el día",
          title: "Construcción por cuadrillas",
          description: "Construcción junto a las familias. Trabajo por cuadrillas según indicaciones de JC y Monitorxs.",
          icon: "hammer",
        },
        {
          time: "18:00",
          title: "Búsqueda / cierre progresivo de cuadrillas",
          description: "Cierre progresivo de la jornada en el barrio.",
          icon: "package",
        },
        {
          time: "18:30",
          title: "Salida del barrio",
          description: "Salida del barrio y regreso a la escuela sede.",
          icon: "bus",
        },
        {
          time: "18:45",
          title: "Merienda",
          description: "Merienda compartida en la escuela sede.",
          icon: "coffee",
        },
        {
          time: "19:15",
          title: "Charla / espacio general",
          description: "Espacio de reflexión y encuentro del voluntariado.",
          icon: "book-open",
        },
        {
          time: "20:00",
          title: "Formación",
          description: "Instancia de formación y evaluación del día.",
          icon: "book-open",
        },
        {
          time: "21:00",
          title: "Cena",
          description: "Cena compartida en la escuela sede.",
          icon: "utensils",
        },
        {
          time: "22:10",
          title: "Reunión de escuelas",
          description: "Reunión de equipos por escuela sede.",
          icon: "school",
        },
        {
          time: "23:00",
          title: "Espacios por roles",
          description: "Espacios de reunión por rol. Descanso.",
          icon: "moon",
        },
      ],
    },
    {
      id: "domingo",
      dayName: "Domingo",
      dateLabel: "16 de agosto",
      theme: "Cierre y encuentro",
      timesPlaceholder: false,
      blocks: [
        {
          time: "06:30",
          title: "Levantada",
          description: "Levantada del voluntariado en la escuela sede.",
          icon: "moon",
        },
        {
          time: "07:00",
          title: "Desayuno",
          description: "Desayuno comunitario en la escuela sede.",
          icon: "coffee",
        },
        {
          time: "07:30",
          title: "Rompehielo / preparación",
          description: "Dinámica de rompehielo y preparación para el último día de construcción.",
          icon: "users",
        },
        {
          time: "08:00",
          title: "Salida al barrio",
          description: "Salida al barrio Las Lagunas.",
          icon: "bus",
        },
        {
          time: "08:30",
          title: "Cuadrillas / construcción",
          description: "Continuación y terminaciones de las viviendas junto a las familias.",
          icon: "hammer",
        },
        {
          time: "Durante el día",
          title: "Continuación y terminaciones",
          description: "Avance final de cada vivienda según indicaciones de JC y Monitorxs.",
          icon: "paint-roller",
        },
        {
          time: "18:00",
          title: "Búsqueda / cierre de cuadrillas",
          description: "Cierre progresivo de la jornada en el barrio.",
          icon: "package",
        },
        {
          time: "18:30",
          title: "Salida del barrio",
          description: "Salida del barrio y regreso a la escuela sede.",
          icon: "bus",
        },
        {
          time: "19:00",
          title: "Regreso / cierre",
          description: "Regreso a la escuela y cierre emocional del fin de semana. Despedida y agradecimiento.",
          icon: "heart",
        },
      ],
    },
  ],

  school: {
    name: "Escuela N° 4811 «Crucero Ara Gral. Belgrano»",
    addressPlaceholder: "Barrio 2 de Mayo, Salta Capital",
    mapsLink: "https://www.google.com/maps/place/Escuela+N+%C2%B0+4811+Crucero+Ara+Gral+Belgrano+2+De+Mayo/@-24.8424446,-65.4009903,3161m/data=!3m1!1e3!4m10!1m2!2m1!1sescuelas!3m6!1s0x941bdcad493125f7:0x2f48a363988a905d!8m2!3d-24.842441!4d-65.3914615",
    notes:
      "La escuela sede es el punto de concentración, descanso y comedor durante el fin de semana. Allí se duerme, se desayuna y se organizan las salidas al barrio.",
  },

  meetingPoints: [
    {
      title: "Escuela sede — Los tres días",
      description: "Escuela N° 4811 «Crucero Ara Gral. Belgrano», Barrio 2 de Mayo, Salta Capital.",
      mapsLink: "https://www.google.com/maps/place/Escuela+N+%C2%B0+4811+Crucero+Ara+Gral+Belgrano+2+De+Mayo/@-24.8424446,-65.4009903,3161m/data=!3m1!1e3!4m10!1m2!2m1!1sescuelas!3m6!1s0x941bdcad493125f7:0x2f48a363988a905d!8m2!3d-24.842441!4d-65.3914615",
      notes: "Viernes 21:30 (llegada) · Sábado y domingo 06:30 (levantada) y 08:00 (salida al barrio).",
    },
  ],

  contacts: [
    {
      id: "jt",
      role: "Jefatura de Trabajo (JT)",
      name: "Ian · Mili",
      situations: ["Emergencias generales", "Decisiones de la construcción", "Situaciones que escapan a tu cuadrilla"],
      placeholder: false,
    },
    {
      id: "je",
      role: "Jefx de Escuela (JE)",
      name: "Luji Suárez · Martina Poma",
      situations: ["Situaciones con el voluntariado", "Convivencia en la escuela", "Organización interna"],
      placeholder: false,
    },
    {
      id: "jc",
      role: "Jefx de Cuadrilla (JC)",
      name: "Te lo informan el sábado a la mañana",
      situations: ["Dudas constructivas", "Tareas de tu cuadrilla", "Seguridad en obra"],
      placeholder: true,
    },
    {
      id: "monitorx",
      role: "Monitorxs",
      name: "Robu Joaquín · Eric Ponce",
      situations: ["Enseñanza de técnicas y herramientas", "Control de calidad de la construcción", "Dudas técnicas durante la obra"],
      placeholder: false,
    },
    {
      id: "logistica",
      role: "Logística",
      name: "Mari Valdez · Juampi Alsina · Fran Campos",
      situations: ["Materiales", "Descargas", "Herramientas faltantes"],
      placeholder: false,
    },
    {
      id: "intendencia",
      role: "Intendencia",
      name: "Equipo de Intendencia",
      situations: ["Comida", "Limpieza de la escuela", "Espacios de descanso"],
      placeholder: false,
    },
  ],

  emergencyPhones: [
    { label: "Emergencias médicas", number: "107" },
    { label: "Policía", number: "911" },
    { label: "Bomberos", number: "100" },
  ],

  roles: [
    {
      id: "jc",
      name: "Jefx de Cuadrilla",
      short: "JC",
      icon: "hard-hat",
      color: "#1B3A8C",
      purpose:
        "Coordina una cuadrilla de voluntarixs durante toda la construcción. Es quien conoce la etapa constructiva y guía el trabajo día a día.",
      turnTo: "Tu Jefx de Cuadrilla es tu primera parada para cualquier duda de obra.",
      resolves: [
        "Cómo realizar una tarea constructiva",
        "Si una etapa está bien hecha",
        "Distribución de tareas dentro de la cuadrilla",
        "Dudas sobre herramientas y materiales",
      ],
    },
    {
      id: "monitorx",
      name: "Monitorx",
      short: "MON",
      icon: "compass",
      color: "#F5B800",
      purpose:
        "Acompaña y enseña las tareas técnicas. Es la persona que sabe construir y transmite el oficio al voluntariado nuevo.",
      turnTo: "Acudí a tu Monitorx cuando necesites que te enseñen a usar una herramienta o hacer una tarea.",
      resolves: [
        "Enseñanza de técnicas y herramientas",
        "Control de calidad de la construcción",
        "Reemplazo del JC si no está disponible",
      ],
    },
    {
      id: "je",
      name: "Jefx de Escuela",
      short: "JE",
      icon: "school",
      color: "#0EA5E9",
      purpose:
        "Responsable de la escuela sede y de la convivencia del voluntariado. Cuida que todo funcione en los espacios de descanso y comida.",
      turnTo: "Acudí al JE para temas de convivencia, descanso, comida y organización interna.",
      resolves: [
        "Convivencia en la escuela",
        "Conflictos entre voluntarixs",
        "Espacios de descanso y comidas",
        "Horarios y organización general",
      ],
    },
    {
      id: "logistica",
      name: "Logística",
      short: "LOG",
      icon: "truck",
      color: "#0F766E",
      purpose:
        "Se encarga de que los materiales y herramientas lleguen al barrio y vuelvan a la escuela. Mueve todo lo que la construcción necesita.",
      turnTo: "Acudí a Logística si faltan materiales, herramientas o hay que mover algo pesado.",
      resolves: [
        "Materiales faltantes",
        "Descargas y cargas",
        "Traslado de herramientas",
        "Stock de insumos",
      ],
    },
    {
      id: "intendencia",
      name: "Intendencia",
      short: "INT",
      icon: "utensils",
      color: "#B45309",
      purpose:
        "Cuida la escuela sede: cocina, limpieza y espacios. Garantiza que tengamos comida, baños limpios y un lugar digno para descansar.",
      turnTo: "Acudí a Intendencia para temas de comida, limpieza y cuidado de la escuela.",
      resolves: [
        "Comidas y viandas",
        "Limpieza de baños y espacios",
        "Espacios para dormir",
        "Elementos de higiene",
      ],
    },
    {
      id: "jt",
      name: "Jefatura de Trabajo",
      short: "JT",
      icon: "shield",
      color: "#7C3AED",
      purpose:
        "Es la conducción general de la construcción. Toma las decisiones de mayor escala y coordina a todos los roles.",
      turnTo: "Acudí a la JT para emergencias, decisiones importantes y situaciones que escapan a tu cuadrilla.",
      resolves: [
        "Emergencias generales",
        "Decisiones que afectan toda la construcción",
        "Situaciones sensibles con familias",
        "Coordinación entre roles",
      ],
    },
  ],

  packingCategories: [
    {
      id: "vestimenta",
      title: "Vestimenta",
      icon: "shirt",
      description:
        "La manga larga no es un capricho: te protege del sol, los raspones, el polvo y los materiales. Vestite para construir, no para lucir.",
      items: [
        { id: "v1", label: "Remera de manga larga, preferentemente liviana", hint: "Protege del sol, polvo y raspones", required: true },
        { id: "v2", label: "Pantalón largo", required: true },
        { id: "v3", label: "Zapatillas cerradas o borcegos", hint: "Nada de ojotas ni sandalias", required: true },
        { id: "v4", label: "Gorra, sombrero o piluso" },
        { id: "v5", label: "Abrigo para la noche" },
        { id: "v6", label: "Campera impermeable si el pronóstico lo requiere" },
        { id: "v7", label: "Ropa de cambio" },
        { id: "v8", label: "Medias extra" },
      ],
    },
    {
      id: "proteccion",
      title: "Protección y salud",
      icon: "shield",
      description: "Cuidarte a vos es cuidar a tu cuadrilla. Traé lo necesario para estar entero los tres días.",
      items: [
        { id: "p1", label: "Protector solar", hint: "Reaplicá varias veces durante el día", required: true },
        { id: "p2", label: "Botella de agua reutilizable", hint: "Hidratarse es fundamental", required: true },
        { id: "p3", label: "Medicación habitual", hint: "Mantenela identificada y no la compartas" },
        { id: "p4", label: "Anteojos recetados si corresponde" },
        { id: "p5", label: "Elementos personales de higiene" },
        { id: "p6", label: "Alcohol en gel" },
        { id: "p7", label: "Curitas personales si suele necesitarlas" },
      ],
    },
    {
      id: "dormir",
      title: "Para dormir",
      icon: "bed",
      description: "Vas a dormir en la escuela sede, en el piso o colchoneta. Vení preparadx para descansar bien.",
      items: [
        { id: "d1", label: "Bolsa de dormir o equivalente adecuado", required: true },
        { id: "d2", label: "Aislante o colchoneta" },
        { id: "d3", label: "Almohada pequeña" },
        { id: "d4", label: "Manta si hace frío" },
        { id: "d5", label: "Linterna", hint: "Útil para la noche y para moverte sin despertar a otrxs" },
      ],
    },
    {
      id: "comer",
      title: "Para comer",
      icon: "utensils",
      description: "Compartimos comidas, pero cada unx trae su vajilla personal.",
      items: [
        { id: "c1", label: "Plato", required: true },
        { id: "c2", label: "Vaso o taza", required: true },
        { id: "c3", label: "Cubiertos", required: true },
        { id: "c4", label: "Vianda para la noche del viernes", required: true },
        { id: "c5", label: "Snacks personales" },
      ],
    },
    {
      id: "tecno",
      title: "Tecnología y documentación",
      icon: "smartphone",
      description: "Lo justo y necesario. El celular sirve para comunicarte, no para filmar todo.",
      items: [
        { id: "t1", label: "DNI", required: true },
        { id: "t2", label: "Celular" },
        { id: "t3", label: "Cargador" },
        { id: "t4", label: "Powerbank", hint: "Puede que no haya enchufes para todes" },
        { id: "t5", label: "Tarjeta SAETA cargada", hint: "Por si necesitás volver o trasladarte por transporte público" },
        { id: "t6", label: "Contactos importantes guardados", hint: "JC, JE, JT y emergencias" },
      ],
    },
  ],

  notToBring: [
    { id: "n1", label: "Ojotas o sandalias", reason: "Pies expuestos — riesgo de lesión en obra", icon: "ban" },
    { id: "n2", label: "Alpargatas", reason: "No protegen lo suficiente", icon: "ban" },
    { id: "n3", label: "Pantalón corto", reason: "Raspones, sol y materiales al descubierto", icon: "ban" },
    { id: "n4", label: "Ropa demasiado delicada", reason: "Se va a romper y ensuciar", icon: "ban" },
    { id: "n5", label: "Objetos de valor innecesarios", reason: "No los vas a necesitar y podés perderlos", icon: "ban" },
    { id: "n6", label: "Alcohol", reason: "Prohibido durante toda la actividad", icon: "wine" },
    { id: "n7", label: "Drogas", reason: "Prohibido. Poné en riesgo a toda la cuadrilla", icon: "ban" },
    { id: "n8", label: "Herramientas eléctricas personales", reason: "Solo usamos herramientas manuales", icon: "plug" },
    { id: "n9", label: "Parlantes grandes", reason: "Molestan al barrio y a las familias", icon: "volume-x" },
    { id: "n10", label: "Equipaje excesivo", reason: "Espacio limitado en la escuela", icon: "luggage" },
  ],

  safetyRules: [
    {
      id: "s1",
      title: "Usar guantes",
      description: "Siempre que manipules materiales, maderas o herramientas. Pedílos a tu JC.",
      icon: "hand",
      level: "obligatoria",
    },
    {
      id: "s2",
      title: "Calzado cerrado",
      description: "Zapatillas cerradas o borcegos. Sin excepciones. Nada de ojotas o sandalias.",
      icon: "footprints",
      level: "obligatoria",
    },
    {
      id: "s3",
      title: "No tocar cables eléctricos",
      description: "Si ves un cable cerca del terreno, avisá inmediatamente a tu JC o Monitorx.",
      icon: "zap",
      level: "obligatoria",
    },
    {
      id: "s4",
      title: "No usar herramientas eléctricas",
      description: "Solo herramientas manuales. Las eléctricas las maneja personal capacitado.",
      icon: "plug",
      level: "obligatoria",
    },
    {
      id: "s5",
      title: "No caminar solx por el barrio",
      description: "Movete siempre acompañadx. Si necesitás ir a algún lado, avisá a tu JC.",
      icon: "users",
      level: "obligatoria",
    },
    {
      id: "s6",
      title: "No alejarse de la cuadrilla",
      description: "Tu cuadrilla es tu unidad de trabajo y cuidado. No te disperses.",
      icon: "group",
      level: "obligatoria",
    },
    {
      id: "s7",
      title: "No construir descalzx",
      description: "Nunca. Ni siquiera para 'un ratito'. El riesgo es real.",
      icon: "footprints",
      level: "obligatoria",
    },
    {
      id: "s8",
      title: "No colgar herramientas de la tirantería",
      description: "La estructura puede ceder. Apoyá las herramientas en el piso o en lugares seguros.",
      icon: "wrench",
      level: "obligatoria",
    },
    {
      id: "s9",
      title: "Seguir indicaciones de JC y Monitorxs",
      description: "Ellxs conocen la etapa constructiva. Si dicen algo, hacé caso.",
      icon: "hard-hat",
      level: "obligatoria",
    },
    {
      id: "s10",
      title: "Avisar ante lesión o mareo",
      description: "Inmediatamente. No te bancés nada. Ocultar una lesión empeora todo.",
      icon: "alert-triangle",
      level: "obligatoria",
    },
    {
      id: "s11",
      title: "Hidratarse y usar protector solar",
      description: "Aunque no tengas sed. El sol de Salta es intenso y la deshidratación es un riesgo real.",
      icon: "droplet",
      level: "obligatoria",
    },
  ],

  safetyQuiz: [
    {
      id: "q1",
      question: "¿Podés salir solx de la cuadrilla para comprar algo?",
      options: [
        { id: "a", label: "Sí, si es cerca y volvés rápido", correct: false },
        { id: "b", label: "No, hay que moverse siempre acompañadx y avisando al JC", correct: true },
        { id: "c", label: "Sí, si le avisás a unx compañerx", correct: false },
      ],
      explanation:
        "Nunca te movés solx. Avisá a tu JC y buscá compañía. Es por seguridad y por respeto al barrio.",
    },
    {
      id: "q2",
      question: "¿Quién decide si una etapa constructiva está correctamente realizada?",
      options: [
        { id: "a", label: "Cada voluntarix según su criterio", correct: false },
        { id: "b", label: "La familia de la vivienda", correct: false },
        { id: "c", label: "El Jefx de Cuadrilla y/o Monitorx", correct: true },
      ],
      explanation:
        "El JC y los Monitorxs conocen la etapa constructiva. Si tenés dudas, preguntá antes de avanzar.",
    },
    {
      id: "q3",
      question: "¿Qué hacés si ves un cable eléctrico cerca del terreno?",
      options: [
        { id: "a", label: "Lo apartás con cuidado y seguís trabajando", correct: false },
        { id: "b", label: "Avisás inmediatamente a tu JC o Monitorx", correct: true },
        { id: "c", label: "No le das importancia si no está tirando chispa", correct: false },
      ],
      explanation:
        "Nunca toques cables. Avisá a tu JC o Monitorx de inmediato. Ellos evalúan y contactan a quien corresponda.",
    },
    {
      id: "q4",
      question: "¿Podés usar una herramienta eléctrica que trajiste de tu casa?",
      options: [
        { id: "a", label: "Sí, si sabés usarla", correct: false },
        { id: "b", label: "No, solo se usan herramientas manuales", correct: true },
        { id: "c", label: "Sí, si tu JC te lo permite", correct: false },
      ],
      explanation:
        "No se usan herramientas eléctricas personales. Solo herramientas manuales. Las eléctricas las maneja personal capacitado.",
    },
    {
      id: "q5",
      question: "Te sentís mareadx por el calor. ¿Qué hacés?",
      options: [
        { id: "a", label: "Te lo bancás y seguís para no parecer débil", correct: false },
        { id: "b", label: "Avisás a tu JC, te hidratás y descansás en sombra", correct: true },
        { id: "c", label: "Te vas solx a buscar aire fresco", correct: false },
      ],
      explanation:
        "Avisá siempre. Ocultar un mareo puede derivar en un desmayo. Hidratate, buscá sombra y descansá. Pedir relevo es cuidarse.",
    },
  ],

  selfCare: [
    {
      id: "sc1",
      title: "Dormí bien el jueves",
      description: "Van a ser tres días intensos. Llegá descansadx.",
      icon: "moon",
    },
    {
      id: "sc2",
      title: "Desayuná",
      description: "No salgas en ayunas. Necesitás energía para construir.",
      icon: "coffee",
    },
    {
      id: "sc3",
      title: "Hidratate aunque no tengas sed",
      description: "Para cuando tenés sed, ya estás deshidratadx. Tomá agua seguido.",
      icon: "droplet",
    },
    {
      id: "sc4",
      title: "Protector solar varias veces",
      description: "Una sola aplicación no alcanza. Reaplicá cada par de horas.",
      icon: "sun",
    },
    {
      id: "sc5",
      title: "Hacé pausas",
      description: "No es una carrera. Pausar es parte de construir bien.",
      icon: "pause",
    },
    {
      id: "sc6",
      title: "No ocultes dolor o lesiones",
      description: "Avisá. Una lesión atendida a tiempo evita complicaciones.",
      icon: "alert-triangle",
    },
    {
      id: "sc7",
      title: "Avisá condiciones médicas",
      description: "Alergias, medicación, asma, etc. Tu JC necesita saberlo para cuidarte.",
      icon: "heart-pulse",
    },
    {
      id: "sc8",
      title: "No te exijas para demostrar fuerza",
      description: "No es una competencia. Pedí ayuda si algo pesa mucho.",
      icon: "hand-heart",
    },
    {
      id: "sc9",
      title: "Pedí relevo cuando lo necesites",
      description: "Hay tareas para todes. Si una no podés, hacé otra.",
      icon: "refresh-cw",
    },
    {
      id: "sc10",
      title: "Cuidá manos, espalda y postura",
      description: "Levantá con las piernas, no con la espalda. Pedí que te enseñen.",
      icon: "activity",
    },
  ],

  weatherAlerts: [
    {
      id: "w1",
      condition: "Mucho sol",
      icon: "sun",
      color: "#F5B800",
      active: true,
      tips: [
        "Protector solar factor 30+ reaplicado cada 2 horas",
        "Gorra o piluso siempre",
        "Hidratación constante",
        "Buscar sombra en las pausas",
      ],
    },
    {
      id: "w2",
      condition: "Frío",
      icon: "thermometer-snowflake",
      color: "#0EA5E9",
      active: true,
      tips: [
        "Abrigo por capas para poder sacarlo al calor del mediodía",
        "Medias extra",
        "Manta para la noche en la escuela",
      ],
    },
    {
      id: "w3",
      condition: "Viento",
      icon: "wind",
      color: "#64748B",
      active: true,
      tips: [
        "Cuidado con el polvo en los ojos",
        "Sujetar materiales livianos",
        "Ante viento fuerte, seguir indicaciones del JC",
      ],
    },
    {
      id: "w4",
      condition: "Lluvia",
      icon: "cloud-rain",
      color: "#0F766E",
      active: true,
      tips: [
        "Campera impermeable",
        "Calzado que no resbale",
        "Ante lluvia intensa, la JT decide si se continúa",
      ],
    },
    {
      id: "w5",
      condition: "Barro",
      icon: "cloud-drizzle",
      color: "#78350F",
      active: false,
      tips: [
        "Cuidado al caminar, pisá firme",
        "Limpiate el calzado antes de entrar a la vivienda",
        "No arrastrar barro a los espacios de descanso",
      ],
    },
  ],

  communityDoDont: [
    {
      do: "Escuchar a la familia y construir decisiones junto a ellxs",
      dont: "Hacer promesas en nombre de TECHO o decidir por la familia",
    },
    {
      do: "Pedir permiso antes de sacar una foto",
      dont: "Publicar situaciones personales de la familia o el barrio",
    },
    {
      do: "Respetar nombres, identidades y decisiones",
      dont: "Hacer preguntas invasivas sobre la vivienda anterior o la vida privada",
    },
    {
      do: "Distribuir tareas sin estereotipos de género",
      dont: "Asumir que los varones hacen lo pesado y las mujeres cocinan o cuidan niñxs",
    },
    {
      do: "Hablar con respeto de los materiales y el proceso",
      dont: "Hablar mal de los materiales o criticar la vivienda anterior",
    },
    {
      do: "Avisar a JE o JT ante situaciones sensibles",
      dont: "Resolver solx situaciones que te superan o que involucran a la familia",
    },
  ],

  communityPrinciples: [
    "Estamos entrando al barrio y al hogar de una familia. Es un privilegio, no un derecho.",
    "La construcción es colectiva: se construye junto a las familias, no para las familias.",
    "No es una acción asistencialista. Es organización comunitaria y vivienda digna.",
    "El saber técnico se comparte. Nadie nace sabiendo construir: se aprende haciendo.",
    "El cuidado es mutuo. Cuidamos a la familia, al barrio, a la cuadrilla y a nosotrxs mismxs.",
  ],

  coexistenceRules: [
    {
      id: "co1",
      title: "Sin alcohol",
      description: "Cero alcohol durante toda la actividad. Sin excepciones.",
      icon: "wine",
    },
    {
      id: "co2",
      title: "Sin drogas",
      description: "Cero drogas. Ponen en riesgo a toda la cuadrilla y al barrio.",
      icon: "ban",
    },
    {
      id: "co3",
      title: "Sin sexo durante la actividad",
      description: "Por respeto al espacio compartido y a la convivencia.",
      icon: "heart-off",
    },
    {
      id: "co4",
      title: "Sin discriminación",
      description: "Cero tolerancia a cualquier forma de discriminación.",
      icon: "users",
    },
    {
      id: "co5",
      title: "Sin violencia",
      description: "Ni física, ni verbal, ni simbólica. El cuidado es la base.",
      icon: "shield-off",
    },
    {
      id: "co6",
      title: "No abandonar sin avisar",
      description: "No dejés la escuela o tu cuadrilla sin avisar a tu JC o JE.",
      icon: "log-out",
    },
    {
      id: "co7",
      title: "Respetar horarios de descanso",
      description: "Hay horarios para dormir. Respetalos para que todes puedan descansar.",
      icon: "moon",
    },
    {
      id: "co8",
      title: "Cuidar la escuela",
      description: "La escuela sede nos abre sus puertas. Cuidala como si fuera tuya.",
      icon: "school",
    },
    {
      id: "co9",
      title: "Orden y limpieza",
      description: "Mantené limpios los espacios. Lo que ensuciás, lo limpiás.",
      icon: "sparkles",
    },
    {
      id: "co10",
      title: "Respetar espacios habilitados",
      description: "No ingreses a zonas no autorizadas de la escuela o el barrio.",
      icon: "map",
    },
  ],

  barrio: {
    name: "Las Lagunas",
    description:
      "Las Lagunas es el territorio donde vamos a construir durante el fin de semana. Entramos al barrio como invitadxs: cuidamos los espacios, respetamos a las familias y seguimos las indicaciones del equipo.",
    access:
      "El barrio Las Lagunas está ubicado en el sur de Salta Capital. El traslado desde la escuela sede (Barrio 2 de Mayo) se hace en conjunto con toda la cuadrilla, coordinado por Logística. La distancia entre la escuela y el barrio es corta.",
    mobility: [
      "El traslado desde la escuela sede al barrio se hace en conjunto, coordinado por Logística",
      "Si vas en vehículo propio, coordinar el estacionamiento con Logística",
      "Tarjeta SAETA cargada por si necesitás moverte por tu cuenta",
    ],
    mapsLink: "https://www.google.com/maps/place/La+Laguna,+Salta/@-24.8461365,-65.3923688,790m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941bdcadcc87190d:0xa228a2fbf8571490!8m2!3d-24.8474003!4d-65.3892466!16s%2Fg%2F11y298t81n",
    photos: [
      {
        src: "/images/barrio-1.webp",
        alt: "Antes y después: vivienda precaria reemplazada por vivienda de madera construida con TECHO",
        caption: "Antes y después: lo que construimos en un fin de semana",
      },
      {
        src: "/images/barrio-2.webp",
        alt: "Vivienda de emergencia de madera construida con TECHO",
        caption: "Vivienda de emergencia: refugio digno e inmediato",
      },
    ],
  },

  whoToTurnTo: [
    { situation: "Duda constructiva", role: "Jefx de Cuadrilla / Monitorxs", icon: "hammer" },
    { situation: "Situación con el voluntariado", role: "Jefx de Escuela", icon: "school" },
    { situation: "Materiales o descarga", role: "Logística", icon: "truck" },
    { situation: "Escuela, comida o limpieza", role: "Intendencia", icon: "utensils" },
    { situation: "Situación sensible con una familia", role: "JE / JT", icon: "heart" },
    { situation: "Emergencia", role: "JT + contacto correspondiente", icon: "siren" },
  ],

  faq: [
    {
      id: "f1",
      question: "¿Necesito experiencia construyendo?",
      answer:
        "Para nada. La mayoría del voluntariado nuevo no tiene experiencia. Vas a estar en una cuadrilla con un Jefx de Cuadrilla y Monitorxs que te enseñan todo. Lo importante es la disposición a aprender y a cuidar.",
      category: "construccion",
    },
    {
      id: "f2",
      question: "¿Qué pasa si me equivoco?",
      answer:
        "Te equivocás, se avisa, se corrige y se sigue. Construir es un proceso colectivo donde los errores se resuelven juntos. Lo importante es preguntar antes de avanzar si tenés dudas.",
      category: "construccion",
    },
    {
      id: "f3",
      question: "¿Dónde vamos a dormir?",
      answer:
        "En la escuela sede, en el piso o sobre colchoneta/aislante. Por eso pedimos bolsa de dormir y abrigo. Es parte de la experiencia de convivencia del fin de semana.",
      category: "logistica",
    },
    {
      id: "f4",
      question: "¿Hay baños?",
      answer:
        "Sí, los baños de la escuela sede. En el barrio, consultá a tu JC sobre los espacios habilitados. Mantenelos limpios: lo que ensuciás, lo limpiás.",
      category: "logistica",
    },
    {
      id: "f5",
      question: "¿Qué pasa si tengo una alimentación especial?",
      answer:
        "Avisá con anticipación a tu JC o a Intendencia. Vegx, vegetarianx, celíacx, alergias: mientras antes avises, mejor podemos organizarnos.",
      category: "logistica",
    },
    {
      id: "f6",
      question: "¿Puedo ir solamente un día?",
      answer:
        "La construcción es un proceso de tres días y lo ideal es participar del fin de semana completo. Si por algún motivo no podés algún día, avisá con anticipación a la JT para evaluar cómo integrarte.",
      category: "general",
    },
    {
      id: "f7",
      question: "¿Qué pasa si llueve?",
      answer:
        "La JT evalúa las condiciones climáticas y decide si se continúa, se pausa o se reorganiza. Si llueve, seguí las indicaciones. Vení preparadx con campera impermeable por las dudas.",
      category: "logistica",
    },
    {
      id: "f8",
      question: "¿Puedo sacar fotos?",
      answer:
        "Solo con permiso. Nunca saques fotos a las familias ni al barrio sin pedir autorización. Y nunca publiques situaciones personales. El respeto a la privacidad es innegociable.",
      category: "general",
    },
    {
      id: "f9",
      question: "¿Quién me enseña a usar las herramientas?",
      answer:
        "Tu Jefx de Cuadrilla y los Monitorxs. No uses una herramienta que no te enseñaron a usar. Pedí que te expliquen siempre: es la forma correcta y segura.",
      category: "construccion",
    },
    {
      id: "f10",
      question: "¿Qué hago si me siento mal?",
      answer:
        "Avisá inmediatamente a tu JC. No te bancés nada. Si es algo grave, el JC contacta a la JT y se activa el protocolo de emergencia. Tu salud es prioridad.",
      category: "cuidado",
    },
    {
      id: "f11",
      question: "¿Tengo que llevar herramientas?",
      answer:
        "No. Las herramientas las provee la organización. No traigas herramientas eléctricas personales. Si querés traer algo manual (como un martillo), consultá antes con tu JC.",
      category: "construccion",
    },
    {
      id: "f12",
      question: "¿Qué sucede si no puedo realizar una tarea física?",
      answer:
        "Avisá a tu JC. Hay tareas para todes y no todas requieren esfuerzo físico intenso. No tenés que demostrar nada. Pedí relevo cuando lo necesites.",
      category: "cuidado",
    },
    {
      id: "f13",
      question: "¿Cómo se forman las cuadrillas?",
      answer:
        "Las cuadrillas se asignan el sábado a la mañana, cuando llegamos al barrio. Ahí te enterás quién es tu Jefx de Cuadrilla (JC) y con qué cuadrilla vas a trabajar. El JC te guía durante toda la construcción.",
      category: "general",
    },
  ],

  scenarios: [
    {
      id: "sim1",
      situation: "Te sentís mareadx por el calor durante la construcción.",
      icon: "thermometer-sun",
      options: [
        {
          id: "a",
          label: "Me lo bancó y sigo trabajando para no quedar mal",
          correct: false,
          feedback:
            "Ocultar un mareo puede derivar en desmayo y poner en riesgo a toda la cuadrilla. No es debilidad pedir pausa.",
          turnTo: "Jefx de Cuadrilla",
        },
        {
          id: "b",
          label: "Aviso a mi JC, me hidrato y descanso en sombra",
          correct: true,
          feedback:
            "Correcto. Avisar a tiempo, hidratarse y descansar en sombra es la forma de cuidarse. El JC evalúa si necesitás relevo.",
          turnTo: "Jefx de Cuadrilla",
        },
        {
          id: "c",
          label: "Me voy solx a buscar un lugar fresco",
          correct: false,
          feedback:
            "No te movás solx. Avisá a tu JC para que alguien te acompañe y sepa dónde estás.",
          turnTo: "Jefx de Cuadrilla",
        },
      ],
    },
    {
      id: "sim2",
      situation: "Una persona de tu cuadrilla quiere salir sola del terreno para comprar algo.",
      icon: "user-x",
      options: [
        {
          id: "a",
          label: "La dejo ir, es mayor y decide por sí misma",
          correct: false,
          feedback:
            "Aunque sea mayor, movernos solxs por el barrio no está permitido. Es por seguridad y por respeto al territorio.",
          turnTo: "Jefx de Cuadrilla",
        },
        {
          id: "b",
          label: "Le recuerdo que hay que avisar al JC y moverse acompañadx",
          correct: true,
          feedback:
            "Correcto. La norma es no moverse solx. Si necesita algo, se avisa al JC y se busca compañía.",
          turnTo: "Jefx de Cuadrilla",
        },
        {
          id: "c",
          label: "No me meto, no es mi responsabilidad",
          correct: false,
          feedback:
            "El cuidado es mutuo. Si ves una situación de riesgo, intervení o avisá al JC. Mirar para otro lado no es una opción.",
          turnTo: "Jefx de Cuadrilla",
        },
      ],
    },
    {
      id: "sim3",
      situation: "Alguien hace un comentario discriminatorio dentro de la cuadrilla.",
      icon: "message-circle-x",
      options: [
        {
          id: "a",
          label: "Lo dejo pasar para no generar conflicto",
          correct: false,
          feedback:
            "El silencio cómplice permite que la discriminación se normalice. Hay cero tolerancia.",
          turnTo: "Jefx de Escuela",
        },
        {
          id: "b",
          label: "Le marco que ese comentario no va, y si persiste aviso al JE",
          correct: true,
          feedback:
            "Correcto. Marcá el comentario con firmeza y respeto. Si la situación persiste o es grave, escalalo al JE.",
          turnTo: "Jefx de Escuela",
        },
        {
          id: "c",
          label: "Le respondo con otro comentario agresivo",
          correct: false,
          feedback:
            "La violencia no se combate con más violencia. Marcá el límite y avisá al JE si es necesario.",
          turnTo: "Jefx de Escuela",
        },
      ],
    },
    {
      id: "sim4",
      situation: "La familia pide cambiar algo importante de la vivienda durante la construcción.",
      icon: "home",
      options: [
        {
          id: "a",
          label: "Lo decido yo según mi criterio",
          correct: false,
          feedback:
            "Las decisiones técnicas las toman JC y Monitorxs junto a la familia. No decidís solx.",
          turnTo: "Jefx de Cuadrilla / Monitorx",
        },
        {
          id: "b",
          label: "Aviso a mi JC o Monitorx para que lo evalúen con la familia",
          correct: true,
          feedback:
            "Correcto. Escuchás a la familia y derivás la decisión al JC/Monitorx. La construcción se decide junto a la familia, no por encima de ella.",
          turnTo: "Jefx de Cuadrilla / Monitorx",
        },
        {
          id: "c",
          label: "Le digo que no se puede, sin consultar",
          correct: false,
          feedback:
            "No hagas promesas ni decisiones en nombre de TECHO. Derivá la consulta al JC.",
          turnTo: "Jefx de Cuadrilla / Monitorx",
        },
      ],
    },
    {
      id: "sim5",
      situation: "Encontrás un cable eléctrico cerca del terreno donde están trabajando.",
      icon: "zap",
      options: [
        {
          id: "a",
          label: "Lo aparto con cuidado para que no estorbe",
          correct: false,
          feedback:
            "Nunca toques cables. Es un riesgo real de electrocución.",
          turnTo: "Jefx de Cuadrilla",
        },
        {
          id: "b",
          label: "Aviso inmediatamente a mi JC o Monitorx",
          correct: true,
          feedback:
            "Correcto. Avisás de inmediato y te apartás del área. El JC evalúa y contacta a quien corresponda.",
          turnTo: "Jefx de Cuadrilla",
        },
        {
          id: "c",
          label: "No le doy importancia si no está tirando chispa",
          correct: false,
          feedback:
            "Un cable no necesita estar tirando chispa para ser peligroso. Avisá siempre.",
          turnTo: "Jefx de Cuadrilla",
        },
      ],
    },
    {
      id: "sim6",
      situation: "No entendés cómo realizar una tarea que te asignaron.",
      icon: "help-circle",
      options: [
        {
          id: "a",
          label: "La hago como puedo para no molestar",
          correct: false,
          feedback:
            "Hacer algo sin entenderlo puede romper material o causar un accidente. Preguntar no molesta.",
          turnTo: "Jefx de Cuadrilla / Monitorx",
        },
        {
          id: "b",
          label: "Le pido a mi Monitorx o JC que me explique de nuevo",
          correct: true,
          feedback:
            "Correcto. Preguntar es la forma correcta de construir. Los Monitorxs están para enseñar.",
          turnTo: "Jefx de Cuadrilla / Monitorx",
        },
        {
          id: "c",
          label: "Le paso la tarea a otro compañerx sin avisar",
          correct: false,
          feedback:
            "No reasignes tareas sin avisar. Avisá al JC que necesitás que te expliquen o que te reasigne.",
          turnTo: "Jefx de Cuadrilla / Monitorx",
        },
      ],
    },
    {
      id: "sim7",
      situation: "Unx compañerx quiere publicar una foto de la familia sin pedir permiso.",
      icon: "camera",
      options: [
        {
          id: "a",
          label: "Lo dejo, total ya la sacó",
          correct: false,
          feedback:
            "Publicar sin permiso vulnera la privacidad de la familia. No seas cómplice.",
          turnTo: "Jefx de Escuela / JT",
        },
        {
          id: "b",
          label: "Le pido que no la publique y que borre la foto si no tiene permiso",
          correct: true,
          feedback:
            "Correcto. Marcás el límite: sin permiso no se publica. Si la situación persiste, avisás al JE o JT.",
          turnTo: "Jefx de Escuela / JT",
        },
        {
          id: "c",
          label: "Le comento que se asegure de no etiquetar a la familia",
          correct: false,
          feedback:
            "No alcanza con no etiquetar. La foto de una familia en su hogar requiere permiso explícito.",
          turnTo: "Jefx de Escuela / JT",
        },
      ],
    },
  ],

  links: {
    whatsappGroup: process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL || "",
    shareUrl: "",
    instagram: "https://www.instagram.com/comunidadtecho_salta/",
    facebook: "",
    website: "https://argentina.techo.org/",
  },

  commitment: {
    text: "Leí las recomendaciones y me comprometo a cuidar a mi cuadrilla, a la familia, al barrio y a mí mismx.",
    badgeText: "Listx para Las Lagunas",
  },

  testimonials: [
    {
      id: "t1",
      quote:
        "Llegué sin saber agarrar un martillo. Me tocó una cuadrilla con un Jefx que tenía paciencia de oro. Al final del domingo, la familia nos invitó a compartir un locro. Ese locro pesó más que la casa.",
      author: "Lucía",
      role: "Voluntaria nueva",
      construction: "Construcción Colectiva — Salta",
      year: 2024,
    },
    {
      id: "t2",
      quote:
        "Lo que más me marcó fue el viernes a la noche, cuando nos juntamos todes en la escuela y entendí que no veníamos a 'ayudar'. Veníamos a construir a la par. Ese cambio de cabeza lo sentí acá, en el pecho.",
      author: "Mateo",
      role: "Voluntario — Jefatura de Escuela",
      construction: "Construcción Colectiva — Jujuy",
      year: 2023,
    },
    {
      id: "t3",
      quote:
        "Yo era de la familia. Al principio tenía miedo de que viniera gente que no conocía a mi casa. Pero mi Monitora me preguntaba todo: si quería la puerta acá, si el color iba así. Construimos entre todes. No me olvido más.",
      author: "Rosa",
      role: "Vecina del barrio",
      construction: "Construcción Colectiva — Salta",
      year: 2024,
    },
    {
      id: "t4",
      quote:
        "El sábado al mediodía, el calor apretaba y un compañero se marea. No dijo nada hasta que casi se desmaya. Ahí entendí que ocultar para no parecer débil es lo más peligroso. Pedir relevo es cuidar a la cuadrilla.",
      author: "Florencia",
      role: "Monitora",
      construction: "Construcción Colectiva — Tucumán",
      year: 2023,
    },
    {
      id: "t5",
      quote:
        "El domingo, cuando entregamos la vivienda, la señora lloraba y nos agradecía. Mi JC nos frenó y nos dijo: 'No le hicimos un favor. Construimos juntxs.' Esa frase me cambió para siempre cómo entiendo el voluntariado.",
      author: "Joaquín",
      role: "Voluntario — 3ra construcción",
      construction: "Construcción Colectiva — Salta",
      year: 2024,
    },
  ],

  glossary: [
    {
      id: "g1",
      term: "Cuadrilla",
      definition:
        "Equipo de voluntarixs que trabaja juntxs durante toda la construcción. Cada cuadrilla tiene un Jefx de Cuadrilla y, según el tamaño, Monitorxs.",
      category: "organizacion",
    },
    {
      id: "g2",
      term: "Jefx de Cuadrilla (JC)",
      definition:
        "Persona que coordina una cuadrilla y conoce la etapa constructiva. Es tu primera parada para dudas de obra.",
      category: "rol",
    },
    {
      id: "g3",
      term: "Monitorx",
      definition:
        "Persona que enseña las tareas técnicas de construcción. Transmite el oficio al voluntariado nuevo.",
      category: "rol",
    },
    {
      id: "g4",
      term: "Jefatura de Trabajo (JT)",
      definition:
        "Conducción general de la construcción. Toma decisiones de mayor escala y coordina a todos los roles.",
      category: "rol",
    },
    {
      id: "g5",
      term: "Jefx de Escuela (JE)",
      definition:
        "Responsable de la escuela sede y de la convivencia del voluntariado. Cuida los espacios de descanso y comida.",
      category: "rol",
    },
    {
      id: "g6",
      term: "Intendencia",
      definition:
        "Equipo que cuida la escuela sede: cocina, limpieza y espacios. Garantiza comida y un lugar digno para descansar.",
      category: "rol",
    },
    {
      id: "g7",
      term: "Logística",
      definition:
        "Equipo que mueve materiales y herramientas entre la escuela y el barrio.",
      category: "rol",
    },
    {
      id: "g8",
      term: "Construcción Colectiva",
      definition:
        "Fin de semana donde voluntarixs y familias construyen viviendas de emergencia juntos. No es asistencialismo: es organización comunitaria.",
      category: "organizacion",
    },
    {
      id: "g9",
      term: "Vivienda de emergencia",
      definition:
        "Vivienda construida con materiales nobles (madera, chapa, aislantes) que ofrece dignidad y refugio inmediato a una familia.",
      category: "construccion",
    },
    {
      id: "g10",
      term: "Tirantería",
      definition:
        "Estructura de madera que forma el esqueleto de la vivienda. Sobre ella se apoyan paredes, techo y aislantes.",
      category: "construccion",
    },
    {
      id: "g11",
      term: "Etapa constructiva",
      definition:
        "Cada fase de la construcción (ej: bases, tirantería, paredes, techo, terminaciones). Cada etapa la guía el JC y los Monitorxs.",
      category: "construccion",
    },
    {
      id: "g12",
      term: "Escuela sede",
      definition:
        "Escuela que abre sus puertas para que el voluntariado duerma, coma y se organice durante el fin de semana.",
      category: "organizacion",
    },
    {
      id: "g13",
      term: "Barrio",
      definition:
        "Territorio donde viven las familias con las que construimos. Entrar al barrio es entrar al hogar de alguien.",
      category: "territorio",
    },
    {
      id: "g14",
      term: "Familia",
      definition:
        "Familia del barrio con la que construimos la vivienda. No es 'beneficiaria': es parte activa de la construcción.",
      category: "territorio",
    },
    {
      id: "g15",
      term: "Implementadorx",
      definition:
        "Persona de TECHO que trabajó previamente con la familia y el barrio. Acompaña el vínculo durante la construcción.",
      category: "rol",
    },
    {
      id: "g16",
      term: "Relevo",
      definition:
        "Cambiar de tarea o descansar cuando una es demasiado exigente. Pedir relevo es cuidarse, no es debilidad.",
      category: "organizacion",
    },
  ],

  achievements: [
    {
      id: "a1",
      title: "Primeros pasos",
      description: "Visitaste la sección de roles y conocés cómo se organiza la construcción.",
      icon: "users",
      condition: "visit_roles",
    },
    {
      id: "a2",
      title: "Cuidadxs",
      description: "Leíste las normas de seguridad. Sabés cómo volver entero a casa.",
      icon: "shield",
      condition: "visit_safety",
    },
    {
      id: "a3",
      title: "Mochila en camino",
      description: "Completaste el 50% del checklist de qué llevar.",
      icon: "backpack",
      condition: "checklist_50",
    },
    {
      id: "a4",
      title: "Mochila lista",
      description: "Completaste el 100% del checklist. ¡No te falta nada!",
      icon: "package-check",
      condition: "checklist_100",
    },
    {
      id: "a5",
      title: "Mente segura",
      description: "Respondiste todas las preguntas del quiz de seguridad correctamente.",
      icon: "shield-check",
      condition: "quiz_perfect",
    },
    {
      id: "a6",
      title: "Saber actuar",
      description: "Completaste todas las situaciones del simulador.",
      icon: "clapperboard",
      condition: "simulator_all",
    },
    {
      id: "a7",
      title: "Guía recorrida",
      description: "Visitaste todas las secciones de la guía.",
      icon: "book-open",
      condition: "read_all",
    },
    {
      id: "a8",
      title: "Compromiso asumido",
      description: "Marcaste tu compromiso de cuidar a tu cuadrilla, a la familia, al barrio y a vos mismx.",
      icon: "heart",
      condition: "commitment",
    },
  ],

  preArrival: [
    {
      id: "pa1",
      task: "Dormí bien el jueves",
      detail: "Van a ser tres días intensos. Llegá descansadx.",
      icon: "moon",
      daysBefore: 1,
    },
    {
      id: "pa2",
      task: "Cargá la tarjeta SAETA",
      detail: "Para moverte en transporte público en Salta Capital.",
      icon: "credit-card",
      daysBefore: 1,
    },
    {
      id: "pa3",
      task: "Revisá el pronóstico del clima",
      detail: "Ajustá la mochila según lluvia, frío o sol intenso.",
      icon: "cloud-sun",
      daysBefore: 1,
    },
    {
      id: "pa4",
      task: "Revisá el último mensaje del grupo oficial",
      detail: "Chequeá horarios, punto de encuentro y cualquier actualización operativa antes de salir.",
      icon: "phone",
      daysBefore: 1,
    },
    {
      id: "pa5",
      task: "Comunicá condiciones de salud si corresponde",
      detail: "Si existe una situación de salud que pueda afectar tu seguridad durante la actividad, comunicala previamente por el canal definido por organización. No hace falta compartir detalles médicos con toda tu cuadrilla.",
      icon: "heart-pulse",
      daysBefore: 2,
    },
    {
      id: "pa6",
      task: "Avisá sobre alimentación especial",
      detail: "Vegx, vegetarianx, celíacx, alergias: avisá a Intendencia.",
      icon: "utensils",
      daysBefore: 2,
    },
    {
      id: "pa7",
      task: "Prepará la mochila",
      detail: "Usá el checklist de esta guía y marcá lo que ya tenés listo.",
      icon: "backpack",
      daysBefore: 1,
    },
    {
      id: "pa8",
      task: "Guardá contactos importantes",
      detail: "JC, JE, JT y emergencias en el celular.",
      icon: "smartphone",
      daysBefore: 1,
    },
    {
      id: "pa9",
      task: "Cargá el celular y el powerbank",
      detail: "Puede que no haya enchufes para todes en la escuela.",
      icon: "battery-charging",
      daysBefore: 0,
    },
    {
      id: "pa10",
      task: "Desayuná antes de salir",
      detail: "No llegues en ayunas. Necesitás energía para construir.",
      icon: "coffee",
      daysBefore: 0,
    },
  ],
};

export type { ConstructionConfig, DateInfo, ScheduleDay, RoleInfo, PackingCategory, SafetyRule, QuizQuestion, SelfCareTip, WeatherAlert, CommunityPair, CoexistenceRule, ContactInfo, FAQItem, Scenario, BarrioPhoto, Testimonial, GlossaryTerm, Achievement, PreArrivalTask };
