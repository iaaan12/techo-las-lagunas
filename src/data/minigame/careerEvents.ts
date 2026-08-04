/**
 * Eventos de carrera del minijuego — Construcción Colectiva Las Lagunas
 *
 * 20 eventos distribuidos en 4 capítulos del modo "career".
 * Tonos ligeros y cotidianos, sin temas sensibles.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 *
 * Capítulo 1 — Primer acercamiento (5 eventos)
 * Capítulo 2 — Preparación (5 eventos)
 * Capítulo 3 — Construcción (6 eventos)
 * Capítulo 4 — Seguimiento (4 eventos)
 *
 * Algunos eventos tienen `conditions` (requieren stat mínimo, rol o flag),
 * algunos son `once` (una sola vez por partida),
 * y algunas opciones usan `WeightedOutcome[]` para aleatorizar el resultado.
 */

import type { GameEvent } from "@/types/minigame";

export const CAREER_EVENTS: GameEvent[] = [
  /* ============================================================
   * CAPÍTULO 1 — PRIMER ACERCAMIENTO (5 eventos)
   * ============================================================ */
  {
    id: "c1-presentacion",
    chapter: 1,
    title: "Presentación del voluntariado",
    description:
      "Llegaste al primer encuentro. Hay caras nuevas por todos lados y un equipo de coordinación que arranca con la presentación. ¿Cómo te sumás?",
    options: [
      {
        id: "escuchar",
        label: "Escuchar antes de hablar",
        description: "Prestás atención a las presentaciones.",
        effects: {
          stats: { comunicacion: 6, vinculoTerritorial: 4, experiencia: 3 },
          achievements: ["escucha-activa"],
        },
        outcome: {
          type: "positive",
          text: "Anotaste nombres y roles. La primera impresión fue impecable.",
        },
      },
      {
        id: "presentarte-primero",
        label: "Presentarte vos primerx",
        description: "Rompés el hielo en tu mesa.",
        effects: { stats: { comunicacion: 8, liderazgo: 5, confianzaEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Te seguían tres personas más. Buena onda para arrancar.",
        },
      },
      {
        id: "observar",
        label: "Observar las dinámicas",
        description: "Identificás roles y agrupamientos.",
        effects: { stats: { organizacion: 6, experiencia: 5, trabajoEquipo: 3 } },
        outcome: {
          type: "neutral",
          text: "Mapeaste mentalmente a quién acudir para qué. Info valiosa.",
        },
      },
    ],
    once: true,
  },

  {
    id: "c1-motivacion",
    chapter: 1,
    title: "¿Por qué estás acá?",
    description:
      "Una coordinadora te pregunta: '¿Qué te trae a esta construcción?'. Es una pregunta simple pero clave. ¿Cómo respondés?",
    options: [
      {
        id: "motivo-concreto",
        label: "Contar un motivo concreto",
        description: "Algo que viviste o te mobilizó.",
        effects: { stats: { vinculoTerritorial: 8, comunicacion: 6, experiencia: 4 } },
        outcome: {
          type: "positive",
          text: "Tu respuesta fue honesta y breve. La coordinadora asintió con respeto.",
        },
      },
      {
        id: "motivo-aprender",
        label: "Decir que querés aprender",
        description: "Abrirte a lo nuevo.",
        effects: { stats: { experiencia: 8, trabajoEquipo: 4, comunicacion: 3 } },
        outcome: {
          type: "positive",
          text: "Te dijeron 'vas a aprender un montón'. Sonrisa de oreja a oreja.",
        },
      },
      {
        id: "motivo-amigxs",
        label: "Aclarar que viniste por amigxs",
        description: "No tenés muy claro aún el motivo.",
        effects: { stats: { confianzaEquipo: 6, comunicacion: 3, vinculoTerritorial: -2 } },
        outcome: {
          type: "mixed",
          text: "Estuvo bien decirlo. Te invitaron a charlar con un referente para conocer la propuesta.",
        },
      },
    ],
  },

  {
    id: "c1-eleccion-area",
    chapter: 1,
    title: "Elección de área",
    description:
      "Llegó el momento de elegir en qué área querés participar este fin de semana. ¿Por dónde arrancás?",
    options: [
      {
        id: "construccion",
        label: "Construcción",
        description: "Pared, mezcla, ladrillos.",
        effects: {
          stats: { experiencia: 5, energia: -3 },
          unlockRoles: ["construccion-voluntarix"],
          achievements: ["primera-actividad"],
          flags: { areaElegida: true, trackConstruccion: true },
        },
        outcome: {
          type: "positive",
          text: "Te asignaron a la cuadrilla de construcción. Manos a la obra.",
        },
      },
      {
        id: "logistica",
        label: "Logística",
        description: "Herramientas, materiales y distribución.",
        effects: {
          stats: { organizacion: 8, experiencia: 3 },
          unlockRoles: ["logistica-voluntarix"],
          achievements: ["primera-actividad"],
          flags: { areaElegida: true, trackLogistica: true },
        },
        outcome: {
          type: "positive",
          text: "Te sumaste al equipo de logística. El motor invisible.",
        },
      },
      {
        id: "intendencia",
        label: "Intendencia",
        description: "Alimentación y cuidado del espacio.",
        effects: {
          stats: { trabajoEquipo: 8, organizacion: 5 },
          unlockRoles: ["intendencia-voluntarix"],
          achievements: ["primera-actividad"],
          flags: { areaElegida: true, trackIntendencia: true },
        },
        outcome: {
          type: "positive",
          text: "Pasaste a intendencia. Sostenés la energía del voluntariado.",
        },
      },
      {
        id: "territorial",
        label: "Territorial",
        description: "Vínculo con familias y barrio.",
        effects: {
          stats: { vinculoTerritorial: 8, comunicacion: 5 },
          unlockRoles: ["territorial-voluntarix-relevamiento"],
          achievements: ["primera-actividad"],
          flags: { areaElegida: true, trackTerritorial: true },
        },
        outcome: {
          type: "positive",
          text: "Te sumaste al equipo territorial. A escuchar y acompañar.",
        },
      },
    ],
    once: true,
  },

  {
    id: "c1-primera-reunion",
    chapter: 1,
    title: "Primera reunión de cuadrilla",
    description:
      "Tu referente de cuadrilla cita a todo el equipo por primera vez. Hay que ponerse de acuerdo en cómo va a funcionar el finde. ¿Cómo participás?",
    options: [
      {
        id: "proponer-acuerdos",
        label: "Proponer acuerdos claros",
        description: "Horarios, roles, comunicación.",
        effects: { stats: { organizacion: 10, liderazgo: 6, trabajoEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "El equipo se llevó los acuerdos. Quedó claro quién hace qué.",
        },
      },
      {
        id: "preguntar-dudas",
        label: "Hacer preguntas sobre dudas",
        description: "No quedarte con nada.",
        effects: { stats: { comunicacion: 8, experiencia: 6, trabajoEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Tres personas te agradecieron la pregunta. Dudas que todos tenían.",
        },
      },
      {
        id: "ofrecer-ayuda",
        label: "Ofrecerte para ayudar con la logística",
        description: "Cargar agua, acomodar sillas, lo que haga falta.",
        effects: { stats: { trabajoEquipo: 8, energia: -4, confianzaEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "El referente te anotó mentalmente como 'alguien que se ofrece'.",
        },
      },
    ],
    once: true,
  },

  {
    id: "c1-expectativas",
    chapter: 1,
    title: "Expectativas para el fin de semana",
    description:
      "Antes de cerrar el primer encuentro, cada persona comparte una expectativa. ¿Cuál es la tuya?",
    options: [
      {
        id: "aprender-hacer",
        label: "Aprender a hacer algo concreto",
        description: "Una pared, una mezcla, una visita.",
        effects: { stats: { experiencia: 8, comunicacion: 4 } },
        outcome: {
          type: "positive",
          text: "Tu expectativa es clarísima. El finde te va a alcanzar para eso y más.",
        },
      },
      {
        id: "conocer-gente",
        label: "Conocer gente y hacer vínculos",
        description: "Sumar amistades del voluntariado.",
        effects: { stats: { confianzaEquipo: 8, comunicacion: 5, trabajoEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Esas expectativas suelen cumplirse con creces en TECHO.",
        },
      },
      {
        id: "aportar-algo",
        label: "Aportar algo concreto al barrio",
        description: "Dejar una huella útil.",
        effects: { stats: { vinculoTerritorial: 8, liderazgo: 4, experiencia: 4 } },
        outcome: {
          type: "positive",
          text: "Tu mirada está puesta en el colectivo. Eso se nota.",
        },
      },
    ],
  },

  /* ============================================================
   * CAPÍTULO 2 — PREPARACIÓN (5 eventos)
   * ============================================================ */
  {
    id: "c2-armado-equipo",
    chapter: 2,
    title: "Armado de equipo",
    description:
      "Hay que distribuir roles y responsabilidades para el finde. Tu referente pregunta quién quiere coordinar una tarea específica. ¿Te ofrecés?",
    options: [
      {
        id: "coordinar-pequeno",
        label: "Coordinar una pequeña tarea",
        description: "Algo acotado pero con responsabilidad.",
        effects: {
          stats: { liderazgo: 8, organizacion: 6, trabajoEquipo: 5 },
          energy: -3,
        },
        outcome: {
          type: "positive",
          text: "Tomaste la responsabilidad de una tarea. Empezás a perfilarte como referente.",
        },
      },
      {
        id: "apoyo-otrx",
        label: "Apoyar a otrx que se ofrezca",
        description: "Segundar a quien coordina.",
        effects: { stats: { trabajoEquipo: 8, comunicacion: 4, confianzaEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Ser el segundo de a bordo tiene su arte. Aprendiste mucho.",
        },
      },
      {
        id: "esperar-asignacion",
        label: "Esperar que te asignen algo",
        description: "Ir con la corriente.",
        effects: { stats: { experiencia: 3, organizacion: -2 } },
        outcome: {
          type: "neutral",
          text: "Te asignaron una tarea menor. La próxima, te animás a proponer.",
        },
      },
    ],
  },

  {
    id: "c2-materiales",
    chapter: 2,
    title: "Revisión de materiales",
    description:
      "Antes de salir al barrio, hay que revisar la lista de materiales. Faltan dos cosas y hay que decidir. ¿Qué hacés?",
    options: [
      {
        id: "completar-lista",
        label: "Completar la lista en el momento",
        description: "Ir a buscar lo que falta.",
        effects: {
          stats: { organizacion: 10, comunicacion: 5, trabajoEquipo: 4 },
          energy: -4,
          achievements: ["checklist-completo"],
          flags: { materialesCompletos: true },
        },
        outcome: {
          type: "positive",
          text: "Saliste con todo. La obra arrancó sin sobresaltos por falta de materiales.",
        },
      },
      {
        id: "delegar-compras",
        label: "Delegar las compras en logística",
        description: "Avisar al equipo de logística.",
        effects: { stats: { comunicacion: 6, organizacion: 4, trabajoEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Logística lo resolvió. Buena coordinación entre áreas.",
        },
      },
      {
        id: "improvisar-obra",
        label: "Improvisar en obra con lo que haya",
        description: "Adaptarse después.",
        effects: { stats: { experiencia: 3, organizacion: -3 } },
        outcome: [
          {
            outcome: {
              type: "positive",
              text: "Resultado sorprendente: el equipo de obra improvisó bien y todo fluyó.",
            },
            weight: 2,
          },
          {
            outcome: {
              type: "negative",
              text: "Faltó cemento a mitad de mañana y hubo que ir a buscar. Tiempo perdido.",
            },
            weight: 4,
          },
        ],
      },
    ],
    once: true,
  },

  {
    id: "c2-transporte",
    chapter: 2,
    title: "Coordinación de transporte",
    description:
      "Hay que definir cómo viaja el voluntariado al barrio. Hay un colectivo grande, pero no alcanza para todxs. ¿Cómo lo resolvés?",
    options: [
      {
        id: "lista-viaje",
        label: "Armar una lista de viaje",
        description: "Confirmar quién viaja en qué.",
        effects: { stats: { organizacion: 10, liderazgo: 5, comunicacion: 4 } },
        outcome: {
          type: "positive",
          text: "La lista evitó el caos. Todo el mundo sabía dónde subirse.",
        },
      },
      {
        id: "pedir-autos",
        label: "Pedir autos a voluntarixs con vehículo",
        description: "Completar cupo con autos particulares.",
        effects: { stats: { comunicacion: 8, organizacion: 6, trabajoEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Tres personas se ofrecieron con sus autos. La logística se multiplicó.",
        },
      },
      {
        id: "dejar-que-cada-quien",
        label: "Dejar que cada unx se arregle",
        description: "Sin coordinación central.",
        effects: { stats: { organizacion: -4, comunicacion: -3 } },
        outcome: [
          {
            outcome: {
              type: "negative",
              text: "Tres personas llegaron tarde al barrio. Lección de coordinación.",
            },
            weight: 4,
          },
          {
            outcome: {
              type: "neutral",
              text: "Milagrosamente llegaron todos. Pero fue una lotería.",
            },
            weight: 1,
          },
        ],
      },
    ],
  },

  {
    id: "c2-presupuesto",
    chapter: 2,
    title: "Presupuesto ajustado",
    description:
      "El responsable de logística te comenta que el presupuesto para el fin de semana está ajustado. Hay que decidir en qué ahorrar. ¿Qué sugerís?",
    options: [
      {
        id: "ahorrar-comida",
        label: "Ahorrar en comida (más simple, menos variedad)",
        description: "Menús más económicos.",
        effects: { stats: { organizacion: 6, comunicacion: 3, confianzaEquipo: -3 } },
        outcome: {
          type: "mixed",
          text: "El presupuesto cerró, pero algunes voluntarixs quedaron con hambre. Habrá que equilibrar.",
        },
      },
      {
        id: "ahorrar-materiales",
        label: "Ahorrar en materiales reutilizando",
        description: "Aprovechar lo que ya hay.",
        effects: { stats: { organizacion: 8, experiencia: 6, vinculoTerritorial: 3 } },
        outcome: {
          type: "positive",
          text: "Reutilizaron materiales y el presupuesto respiró. Además, más sustentable.",
        },
      },
      {
        id: "proponer-colecta",
        label: "Proponer una colecta entre el equipo",
        description: "Cada unx aporta lo que pueda.",
        effects: { stats: { liderazgo: 8, trabajoEquipo: 8, comunicacion: 5 } },
        outcome: {
          type: "positive",
          text: "La colecta sumó un montón. El equipo se sintió parte de la solución.",
        },
      },
    ],
    conditions: [{ type: "has_flag", flag: "areaElegida" }],
  },

  {
    id: "c2-pronostico-clima",
    chapter: 2,
    title: "Pronóstico del clima",
    description:
      "El pronóstico para el sábado dice 'posibles lluvias aisladas'. No es seguro, pero hay que prever. ¿Qué sugerís?",
    options: [
      {
        id: "plan-contingencia",
        label: "Armar un plan de contingencia",
        description: "Tareas bajo techo por si llueve.",
        effects: {
          stats: { organizacion: 10, liderazgo: 6, experiencia: 5 },
          flags: { planContingencia: true },
        },
        outcome: {
          type: "positive",
          text: "El plan B quedó armado. Si llueve, no se pierde tiempo.",
        },
      },
      {
        id: "cubrir-materiales",
        label: "Solo asegurar materiales",
        description: "Cobertores para cemento y herramientas.",
        effects: { stats: { organizacion: 6, experiencia: 4 } },
        outcome: {
          type: "neutral",
          text: "Materiales cubiertos. Tareas bajo techo no, pero al menos lo esencial está a salvo.",
        },
      },
      {
        id: "ignorar-pronostico",
        label: "Ignorar el pronóstico",
        description: "Si llueve, se ve en el momento.",
        effects: { stats: { organizacion: -4, experiencia: -2 } },
        outcome: {
          type: "negative",
          text: "Si llueve, va a ser caos. Jugada de riesgo.",
        },
      },
    ],
    once: true,
  },

  /* ============================================================
   * CAPÍTULO 3 — CONSTRUCCIÓN (6 eventos)
   * ============================================================ */
  {
    id: "c3-llegada-barrio",
    chapter: 3,
    title: "Llegada al barrio",
    description:
      "El colectivo llega al barrio. Hay familias esperando, otros grupos de voluntarixs y una escuela como base. ¿Cómo hacés el ingreso?",
    options: [
      {
        id: "saludar-familias",
        label: "Saludar a las familias",
        description: "Acercarte con respeto.",
        effects: {
          stats: { vinculoTerritorial: 10, comunicacion: 5, confianzaEquipo: 4 },
          achievements: ["mano-a-mano"],
        },
        outcome: {
          type: "positive",
          text: "Una familia te recibió con un café. El vínculo arrancó bien.",
        },
      },
      {
        id: "ubicar-obra",
        label: "Ubicar la obra y tu cuadrilla",
        description: "Reconocé el terreno.",
        effects: { stats: { organizacion: 8, experiencia: 6, trabajoEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Mapeaste la obra, los baños, la escuela y el punto de agua. Buena orientación.",
        },
      },
      {
        id: "ayudar-descarga",
        label: "Ayudar a descargar el colectivo",
        description: "Manos a la masa desde el minuto cero.",
        effects: { stats: { trabajoEquipo: 8, energia: -8, confianzaEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Descargaron todo en 15 minutos. Buena energía colectiva.",
        },
      },
    ],
    once: true,
  },

  {
    id: "c3-distribucion-tareas",
    chapter: 3,
    title: "Distribución de tareas",
    description:
      "El jefx de escuela convoca a cada cuadrilla para distribuir tareas del día. ¿Cómo te ubicás?",
    options: [
      {
        id: "pedir-tarea-desafiante",
        label: "Pedir una tarea desafiante",
        description: "Salir de la zona de comfort.",
        effects: {
          stats: { experiencia: 10, liderazgo: 5, energia: -6 },
          achievements: ["primera-pared"],
        },
        outcome: {
          type: "positive",
          text: "Te asignaron levantar una pared. Aprendiste un montón.",
        },
      },
      {
        id: "tarea-conocida",
        label: "Elegir una tarea que ya conocés",
        description: "Jugar seguro.",
        effects: { stats: { experiencia: 4, trabajoEquipo: 5, organizacion: 4 } },
        outcome: {
          type: "neutral",
          text: "Hiciste bien lo que ya sabías. Próxima vez, animate a más.",
        },
      },
      {
        id: "tarea-apoyo",
        label: "Elegir tarea de apoyo",
        description: "Asistir a quien coordina.",
        effects: { stats: { trabajoEquipo: 8, comunicacion: 5, confianzaEquipo: 6 } },
        outcome: {
          type: "positive",
          text: "Fuiste el segundo de cuadrilla. El referente te agradeció la proactividad.",
        },
      },
    ],
  },

  {
    id: "c3-progreso-obra",
    chapter: 3,
    title: "Progreso de obra",
    description:
      "Es mediodía y la pared va por la tercera hilada. El equipo está rindiendo. ¿Cómo capitalizás el buen momento?",
    options: [
      {
        id: "marcar-hito",
        label: "Marcar un hito colectivo",
        description: "Celebrar que llegaron a cierto punto.",
        effects: {
          stats: { liderazgo: 8, confianzaEquipo: 8, trabajoEquipo: 5 },
          energy: 4,
        },
        outcome: {
          type: "positive",
          text: "Marcaste 'tercera hilada completada' y el equipo lo festejó. Subió el ánimo.",
        },
      },
      {
        id: "anticipar-siguiente",
        label: "Anticipar la siguiente tarea",
        description: "Preparar materiales para después.",
        effects: { stats: { organizacion: 10, experiencia: 5, liderazgo: 4 } },
        outcome: {
          type: "positive",
          text: "Cuando terminaron la pared, lo siguiente ya estaba listo. Impecable.",
        },
      },
      {
        id: "seguir-trabajando",
        label: "Seguir trabajando sin parar",
        description: "Aprovechar el ritmo.",
        effects: { stats: { experiencia: 6, energia: -10, trabajoEquipo: 3 } },
        outcome: {
          type: "mixed",
          text: "Adelantaron mucho, pero algunes quedaron sin gas para la tarde.",
        },
      },
    ],
  },

  {
    id: "c3-imprevisto",
    chapter: 3,
    title: "Un imprevisto en obra",
    description:
      "A las 14 hs se rompe una mezcladora. No hay repuesto y hay que decidir rápido. ¿Qué proponés?",
    options: [
      {
        id: "mezclar-mano",
        label: "Mezclar a mano entre tres",
        description: "Volver a lo antiguo.",
        effects: {
          stats: { trabajoEquipo: 10, experiencia: 8, energia: -12 },
          achievements: ["plan-b"],
        },
        outcome: {
          type: "positive",
          text: "Mezclaron a mano y la obra siguió. Plan B bien ejecutado.",
        },
      },
      {
        id: "pedir-otra-mezcladora",
        label: "Pedir otra mezcladora prestada",
        description: "Coordinar con otra escuela.",
        effects: { stats: { comunicacion: 8, organizacion: 6, trabajoEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Apareció una mezcladora en 20 minutos. Buena red entre escuelas.",
        },
      },
      {
        id: "esperar-reparacion",
        label: "Esperar la reparación",
        description: "Técnico en camino.",
        effects: { stats: { energia: -4, organizacion: -2 } },
        outcome: [
          {
            outcome: {
              type: "neutral",
              text: "El técnico la arregló en 30 minutos. Pausa obligada, pero bien aprovechada para hidratarse.",
            },
            weight: 3,
          },
          {
            outcome: {
              type: "negative",
              text: "El técnico tardó 2 horas. Mucho tiempo perdido.",
            },
            weight: 2,
          },
        ],
      },
    ],
  },

  {
    id: "c3-conflicto",
    chapter: 3,
    title: "Conflicto en la cuadrilla",
    description:
      "Dos voluntarixs de tu cuadrilla están alzando la voz por cómo hacer una tarea. El ambiente se corta. ¿Cómo intervenís?",
    options: [
      {
        id: "mediar",
        label: "Mediar entre les dos",
        description: "Escuchar a cada unx por separado.",
        effects: {
          stats: { comunicacion: 12, liderazgo: 8, confianzaEquipo: 8, trabajoEquipo: 6 },
          achievements: ["gran-resolucion-conflicto"],
        },
        outcome: {
          type: "positive",
          text: "Cada unx se sintió escuchadx. Llegaron a un acuerdo y la cuadrilla siguió.",
        },
      },
      {
        id: "proponer-tercera",
        label: "Proponer una tercera opción",
        description: "Saltar el dilema.",
        effects: { stats: { liderazgo: 8, organizacion: 6, comunicacion: 6 } },
        outcome: {
          type: "positive",
          text: "Tu tercera opción convenció a ambos. Pensar afuera de la caja.",
        },
      },
      {
        id: "llamar-referente",
        label: "Llamar al referente de cuadrilla",
        description: "Escalar el conflicto.",
        effects: { stats: { comunicacion: 4, organizacion: 4, trabajoEquipo: -2 } },
        outcome: {
          type: "neutral",
          text: "El referente lo resolvió, pero te quedaste con la sensación de que pudiste haberlo hecho vos.",
        },
      },
      {
        id: "no-intervenir",
        label: "No intervenir, dejar que se resuelva solo",
        description: "No es tu problema.",
        effects: { stats: { comunicacion: -6, confianzaEquipo: -8, trabajoEquipo: -5 } },
        outcome: {
          type: "negative",
          text: "El conflicto escaló y la cuadrilla dejó de funcionar un rato. La próxima, intervení.",
        },
      },
    ],
  },

  {
    id: "c3-cierre-obra",
    chapter: 3,
    title: "Cierre de obra del día",
    description:
      "Llegó el final de la jornada de obra. Hay que limpiar, ordenar y dejar todo listo para el día siguiente. ¿Cómo contribuís?",
    options: [
      {
        id: "limpiar-espacio",
        label: "Hacerte cargo de la limpieza del espacio",
        description: "Barrer, juntar escombros.",
        effects: {
          stats: { trabajoEquipo: 8, organizacion: 6, energia: -6 },
          achievements: ["construccion-finalizada"],
        },
        outcome: {
          type: "positive",
          text: "El espacio quedó impecable. Mañana arrancan sin tener que limpiar antes.",
        },
      },
      {
        id: "inventario-herramientas",
        label: "Hacer el inventario de herramientas",
        description: "Contar y registrar.",
        effects: { stats: { organizacion: 10, comunicacion: 4, experiencia: 5 } },
        outcome: {
          type: "positive",
          text: "Todo cuadró. Faltaba una llave y la encontraste antes de irte.",
        },
      },
      {
        id: "cierre-emocional",
        label: "Hacer un cierre emocional con la cuadrilla",
        description: "Cada unx comparte algo del día.",
        effects: {
          stats: { confianzaEquipo: 12, comunicacion: 8, liderazgo: 6 },
          energy: 5,
        },
        outcome: {
          type: "positive",
          text: "El cierre emocional fue hermoso. Alguien se emocionó. Buen cierre de día.",
        },
      },
    ],
    once: true,
  },

  /* ============================================================
   * CAPÍTULO 4 — SEGUIMIENTO (4 eventos)
   * ============================================================ */
  {
    id: "c4-evaluacion",
    chapter: 4,
    title: "Evaluación del fin de semana",
    description:
      "El domingo a la tarde hay una evaluación colectiva. Cada persona comparte algo que le llevó y algo que se lleva. ¿Qué decís?",
    options: [
      {
        id: "compartir-aprendizaje",
        label: "Compartir un aprendizaje concreto",
        description: "Algo técnico o relacional.",
        effects: { stats: { experiencia: 8, comunicacion: 6, vinculoTerritorial: 4 } },
        outcome: {
          type: "positive",
          text: "Tu aprendizaje resonó. Varias personas asintieron.",
        },
      },
      {
        id: "agradecer-equipo",
        label: "Agradecer al equipo",
        description: "Reconocer el esfuerzo colectivo.",
        effects: { stats: { confianzaEquipo: 10, comunicacion: 6, liderazgo: 5 } },
        outcome: {
          type: "positive",
          text: "El agradecimiento fue genuino. El equipo se sintió reconocido.",
        },
      },
      {
        id: "proponer-mejora",
        label: "Proponer una mejora para la próxima",
        description: "Mirada crítica constructiva.",
        effects: { stats: { organizacion: 8, liderazgo: 6, comunicacion: 5 } },
        outcome: {
          type: "positive",
          text: "Tu propuesta quedó anotada. La próxima construcción puede incorporarla.",
        },
      },
    ],
    once: true,
  },

  {
    id: "c4-feedback",
    chapter: 4,
    title: "Feedback del referente",
    description:
      "Tu referente de cuadrilla te llama aparte para darte feedback. Te reconoce cosas y te marca algo a mejorar. ¿Cómo lo recibís?",
    options: [
      {
        id: "escuchar-anotar",
        label: "Escuchar y anotar",
        description: "Tomarte en serio el feedback.",
        effects: { stats: { experiencia: 10, comunicacion: 6, liderazgo: 5 } },
        outcome: {
          type: "positive",
          text: "Anotaste todo. El referente valoró tu actitud. Hay crecimiento.",
        },
      },
      {
        id: "pedir-ejemplos",
        label: "Pedir ejemplos concretos",
        description: "Para entender mejor.",
        effects: { stats: { comunicacion: 8, experiencia: 6, trabajoEquipo: 4 } },
        outcome: {
          type: "positive",
          text: "Los ejemplos ayudaron. Saliste con clarity de qué mejorar.",
        },
      },
      {
        id: "defenderte",
        label: "Defenderte de la crítica",
        description: "Justificar lo que hiciste.",
        effects: { stats: { comunicacion: -3, experiencia: 2, confianzaEquipo: -3 } },
        outcome: {
          type: "mixed",
          text: "El referente escuchó, pero la actitud no acompañó. Aprendizaje para la próxima.",
        },
      },
    ],
  },

  {
    id: "c4-nueva-responsabilidad",
    chapter: 4,
    title: "Propuesta de nueva responsabilidad",
    description:
      "Tu referente te propone asumir una responsabilidad mayor para la próxima actividad. ¿Cómo respondés?",
    options: [
      {
        id: "aceptar",
        label: "Aceptar con entusiasmo",
        description: "Asumir el desafío.",
        effects: {
          stats: { liderazgo: 12, experiencia: 8, comunicacion: 5 },
          energy: 5,
          achievements: ["referente-emergente"],
          flags: { aceptoNuevaResp: true },
        },
        outcome: {
          type: "positive",
          text: "Te comprometiste. La próxima actividad vas con más responsabilidad.",
        },
      },
      {
        id: "aceptar-condiciones",
        label: "Aceptar con condiciones",
        description: "Pedir apoyo o capacitación.",
        effects: { stats: { liderazgo: 6, comunicacion: 8, organizacion: 5 } },
        outcome: {
          type: "positive",
          text: "Pediste capacitación previa. Buena estrategia de cuidado.",
        },
      },
      {
        id: "rechazar-por-ahora",
        label: "Rechazar por ahora",
        description: "No te sentís listx.",
        effects: { stats: { comunicacion: 4, confianzaEquipo: 3, liderazgo: -2 } },
        outcome: {
          type: "neutral",
          text: "Estuvo bien ser honestx. La puerta queda abierta para más adelante.",
        },
      },
    ],
    conditions: [
      { type: "stat_min", stat: "liderazgo", value: 30 },
    ],
  },

  {
    id: "c4-despedida",
    chapter: 4,
    title: "Despedida del voluntariado",
    description:
      "Es la hora de irse. Hay abrazos, fotos, intercambio de contactos y promesas de volver. ¿Cómo cerrás tu participación?",
    options: [
      {
        id: "quedarse-ayudar-cierre",
        label: "Quedarte a ayudar con el cierre",
        description: "Desarmar, limpiar, dejar todo impecable.",
        effects: {
          stats: { trabajoEquipo: 10, organizacion: 8, energia: -6 },
          achievements: ["fin-de-semana-inolvidable"],
        },
        outcome: {
          type: "positive",
          text: "Te quedaste hasta el final. El equipo lo recordó. Cierre en grande.",
        },
      },
      {
        id: "intercambiar-contactos",
        label: "Intercambiar contactos con la cuadrilla",
        description: "Sumar vínculos para volver.",
        effects: {
          stats: { confianzaEquipo: 12, comunicacion: 8, vinculoTerritorial: 4 },
          achievements: ["equipo-confia", "fin-de-semana-inolvidable"],
        },
        outcome: {
          type: "positive",
          text: "Creaste un grupo de WhatsApp con la cuadrilla. Próxima actividad, seguros.",
        },
      },
      {
        id: "agradecer-familias",
        label: "Despedirte de las familias",
        description: "Cierre respetuoso con quien compartiste el finde.",
        effects: {
          stats: { vinculoTerritorial: 12, comunicacion: 6, confianzaEquipo: 5 },
          achievements: ["mano-a-mano", "fin-de-semana-inolvidable"],
        },
        outcome: {
          type: "positive",
          text: "Las familias te despidieron con cariño. Vínculo que queda para siempre.",
        },
      },
    ],
    once: true,
  },
];

/** Filtra los eventos de carrera de un capítulo específico. */
export function getEventsByChapter(chapter: 1 | 2 | 3 | 4): GameEvent[] {
  return CAREER_EVENTS.filter((e) => e.chapter === chapter);
}
