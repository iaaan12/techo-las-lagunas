/**
 * Eventos rápidos del minijuego — Construcción Colectiva Las Lagunas
 *
 * 8 eventos ligeros para partidas de 3-5 minutos (modo "quick").
 * Escenarios cotidianos y divertidos, sin temas sensibles.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 *
 * `chapter: 0` indica que pertenece al modo rápido (no al modo carrera).
 */

import type { GameEvent } from "@/types/minigame";

export const QUICK_EVENTS: GameEvent[] = [
  /* ---------- 1. Llegás tarde ---------- */
  {
    id: "q-llegas-tarde",
    chapter: 0,
    title: "Llegás tarde al colectivo",
    description:
      "El despertador no sonó y el colectivo sale en 5 minutos. Tu mensajería se llena de stickers de tigres corriendo. ¿Qué hacés?",
    options: [
      {
        id: "correr",
        label: "Correr como nunca",
        description: "Salís a la carrera con la mochila abierta.",
        effects: { stats: { energia: -10, trabajoEquipo: 5 }, energy: -10 },
        outcome: {
          type: "mixed",
          text: "Llegás justo cuando cerraban la puerta, sofocadx y feliz. El equipo te recibe con aplausos.",
        },
      },
      {
        id: "avisar",
        label: "Avisar y pedir que te esperen 5",
        description: "Mandás un mensaje claro y pedís 5 minutos.",
        effects: { stats: { comunicacion: 8, organizacion: 5 } },
        outcome: {
          type: "positive",
          text: "El equipo te espera con café servido. Avisar a tiempo suma puntos.",
        },
      },
      {
        id: "ir-por-cuenta",
        label: "Ir por tu cuenta al barrio",
        description: "Tomás otro colectivo directo.",
        effects: { stats: { energia: -15, organizacion: -5, vinculoTerritorial: 5 } },
        outcome: {
          type: "negative",
          text: "Te perdés la bienvenida y llegás media hora después. Mala leche, pero conocés otro colectivo.",
        },
      },
    ],
    once: true,
  },

  /* ---------- 2. Perdiste una herramienta ---------- */
  {
    id: "q-perdiste-herramienta",
    chapter: 0,
    title: "No encontrás la cinta métrica",
    description:
      "Tenés que medir una pared y la cinta desapareció. Mirás por todos lados y nada. ¿Cómo lo resolvés?",
    options: [
      {
        id: "pedir-prestada",
        label: "Pedir prestada a otra cuadrilla",
        description: "Vas a la cuadrilla de al lado.",
        effects: { stats: { comunicacion: 8, confianzaEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Te la prestan con una sonrisa y de paso te presentan al resto. Wins de vínculo.",
        },
      },
      {
        id: "buscar-5-min",
        label: "Buscarla 5 minutos más",
        description: "Revisás bolsillos, mochila, entre los escombros.",
        effects: { stats: { organizacion: 5, energia: -5 } },
        outcome: {
          type: "neutral",
          text: "Apareció debajo de un картel. Te prometés etiquetar todo la próxima.",
        },
      },
      {
        id: "improvisar",
        label: "Improvisar con un palo marcado",
        description: "Marcás medidas en una regla larga.",
        effects: { stats: { experiencia: 6, organizacion: -3 } },
        outcome: {
          type: "mixed",
          text: "Más o menos funciona. El referente te mira con cara de 'te creo'.",
        },
      },
    ],
  },

  /* ---------- 3. Organizar el desayuno ---------- */
  {
    id: "q-organizar-desayuno",
    chapter: 0,
    title: "Falta alguien para armar el desayuno",
    description:
      "El responsable de alimentación está ocupado y son las 7:30 AM. Hay medialunas, café, leche y muchas bocas. ¿Te ofrecés?",
    options: [
      {
        id: "armar-estacion",
        label: "Armar una estación de desayuno",
        description: "Organizás mesas con café, leche y medialunas.",
        effects: {
          stats: { organizacion: 12, liderazgo: 8, trabajoEquipo: 5 },
          energy: -5,
          achievements: ["maestro-del-cafe"],
        },
        outcome: {
          type: "positive",
          text: "Todo el mundo desayuna en 15 minutos y con buena onda. Sos lx héroe de la mañana.",
        },
      },
      {
        id: "pasar-lista",
        label: "Pasar lista y repartir por turnos",
        description: "Repartís la tarea entre 3 personas.",
        effects: { stats: { liderazgo: 6, comunicacion: 6, trabajoEquipo: 8 } },
        outcome: {
          type: "positive",
          text: "El desayuno fluye y el equipo se conoce más. Buena coordinación.",
        },
      },
      {
        id: "servir-todo",
        label: "Servir vos a cada persona",
        description: "Vas mesa por mesa sirviendo.",
        effects: { stats: { energia: -15, trabajoEquipo: 4, vinculoTerritorial: 4 } },
        outcome: {
          type: "mixed",
          text: "Estás exhaustx pero cada quien recibió su taza con cariño. Bottleneck: aprendiste a delegar.",
        },
      },
    ],
  },

  /* ---------- 4. Elegir música del viaje ---------- */
  {
    id: "q-musica-viaje",
    chapter: 0,
    title: "¿Qué música ponemos en el colectivo?",
    description:
      "El viaje al barrio dura 40 minutos y alguien tiene que elegir la música. Hay gustos para todos los colores. ¿Cómo decidís?",
    options: [
      {
        id: "playlist-colaborativa",
        label: "Armar playlist colaborativa",
        description: "Cada quien aporta 2 temas.",
        effects: { stats: { comunicacion: 8, confianzaEquipo: 6, trabajoEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Suena de todo y cantamos a los gritos. El viaje se hace cortísimo.",
        },
      },
      {
        id: "playlist-clasica-techo",
        label: "Poner la playlist clásica de TECHO",
        description: "Cumbia + rock nacional de siempre.",
        effects: { stats: { liderazgo: 5, trabajoEquipo: 4 } },
        outcome: {
          type: "neutral",
          text: "Sale bien, todos la conocen. Es la opción segura.",
        },
      },
      {
        id: "dejar-que-otrx",
        label: "Cederle la decisión a otrx",
        description: "'Elegí vos, dale'.",
        effects: { stats: { liderazgo: -3, confianzaEquipo: 4 } },
        outcome: {
          type: "mixed",
          text: "Pusieron cumbia romántica durante 40 minutos. Aprendiste a no delegar todo.",
        },
      },
    ],
  },

  /* ---------- 5. Alegrar un equipo cansado ---------- */
  {
    id: "q-alegrar-equipo",
    chapter: 0,
    title: "El equipo está bajoneado",
    description:
      "Llevan 4 horas mezclando y el ánimo decae. Algunx miraba el horizonte con cara de '¿cuánto falta?'. ¿Cómo levantás la energía?",
    options: [
      {
        id: "canto-y-baile",
        label: "Soltar un canto y un paso de baile",
        description: "Improvisás un tema de cumbia épico.",
        effects: {
          stats: { energia: -5, confianzaEquipo: 10, trabajoEquipo: 8 },
          achievements: ["motor-del-equipo"],
        },
        outcome: {
          type: "positive",
          text: "Todo el mundo se rí y se suma. La pared se levantó con ritmo.",
        },
      },
      {
        id: "pausa-hidratacion",
        label: "Pedir una pausa de hidratación",
        description: "Parar 5 minutos, agua y respirar.",
        effects: { stats: { organizacion: 6, energia: 8, liderazgo: 5 } },
        outcome: {
          type: "positive",
          text: "Volvieron con otra cabeza. Pausa bien administrada.",
        },
      },
      {
        id: "animar-palabras",
        label: "Animar con palabras concretas",
        description: "Reconocés el esfuerzo de cada unx.",
        effects: { stats: { comunicacion: 10, liderazgo: 8, confianzaEquipo: 6 } },
        outcome: {
          type: "positive",
          text: "Nombraste a cada persona por su nombre. El ánimo subió varias rayas.",
        },
      },
    ],
  },

  /* ---------- 6. Cambio de clima ---------- */
  {
    id: "q-cambio-clima",
    chapter: 0,
    title: "El clima cambió de golpe",
    description:
      "Amaneció soleado y a las 11 de la mañana se puso nublado con viento. Parece que va a llover. ¿Qué hacés?",
    options: [
      {
        id: "asegurar-materiales",
        label: "Asegurar materiales primero",
        description: "Cubrir cemento, herramientas y desconectar cables.",
        effects: {
          stats: { organizacion: 10, liderazgo: 6, experiencia: 5 },
          achievements: ["clima-ganado"],
        },
        outcome: {
          type: "positive",
          text: "Cuando llegó la lluvia, todo estaba cubierto. Anticipaste y eso cuenta.",
        },
      },
      {
        id: "seguir-trabajando",
        label: "Seguir trabajando igual",
        description: "El pronóstico decía que no llegaba.",
        effects: { stats: { experiencia: -3, energia: -10, organizacion: -5 } },
        outcome: {
          type: "negative",
          text: "Cinco baldes de cemento se mojaron. Lección cara pero aprendida.",
        },
      },
      {
        id: "reorganizar-tareas",
        label: "Reorganizar tareas bajo techo",
        description: "Mover el equipo a tareas cubiertas.",
        effects: { stats: { liderazgo: 8, organizacion: 8, trabajoEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Mientras llovía, adelantaron corte de varillas y limpieza de herramientas. Plan B activadx.",
        },
      },
    ],
  },

  /* ---------- 7. Coordinar transporte ---------- */
  {
    id: "q-coordinar-transporte",
    chapter: 0,
    title: "Dos voluntarixs no tienen cómo volver",
    description:
      "El colectivo vuelve completo y hay 2 personas sin lugar. ¿Cómo lo resolvés?",
    options: [
      {
        id: "pedir-asiento",
        label: "Pedir que alguien ceda su asiento",
        description: "Coordinás con el equipo.",
        effects: { stats: { comunicacion: 8, liderazgo: 6, confianzaEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Dos personas se ofrecieron rápido. Vuelve todxs, vuelve bien.",
        },
      },
      {
        id: "otro-vehiculo",
        label: "Coordinar otro vehículo",
        description: "Llamás a un referente con auto.",
        effects: { stats: { organizacion: 10, comunicacion: 6, energia: -5 } },
        outcome: {
          type: "positive",
          text: "Apareció una camioneta y se fueron charlando. Buena logística.",
        },
      },
      {
        id: "esperar-proximo",
        label: "Que esperen el próximo colectivo",
        description: "Hay otro dentro de una hora.",
        effects: { stats: { energia: -8, confianzaEquipo: -4, organizacion: -3 } },
        outcome: {
          type: "mixed",
          text: "Volvieron una hora más tarde, pero enteritos. La próxima vez coordinás antes.",
        },
      },
    ],
  },

  /* ---------- 8. Malentendido gracioso ---------- */
  {
    id: "q-malentendido-gracioso",
    chapter: 0,
    title: "Confundiste a un voluntarix con un familiar",
    description:
      "Le dijiste '¡Buenísimo, viejo!' a alguien que resultó ser voluntarix nuevo y tiene tu edad. El silencio fue cómico. ¿Cómo lo remediás?",
    options: [
      {
        id: "chiste",
        label: "Hacer un chiste al respecto",
        description: "Le sacás humor a la situación.",
        effects: { stats: { comunicacion: 8, confianzaEquipo: 8, energia: 4 } },
        outcome: {
          type: "positive",
          text: "Se rieron los dos y se hicieron amigxs. El humor abre puertas.",
        },
      },
      {
        id: "disculparse",
        label: "Disculparte seriamente y presentarte",
        description: "Lejos el lío, te presentás como corresponde.",
        effects: { stats: { comunicacion: 6, vinculoTerritorial: 5, confianzaEquipo: 5 } },
        outcome: {
          type: "positive",
          text: "Te reconoció la sinceridad. Se presentó también y charlaron un rato.",
        },
      },
      {
        id: "ignorar",
        label: "Hacerte el distraídx",
        description: "Seguir como si nada.",
        effects: { stats: { comunicacion: -4, confianzaEquipo: -3 } },
        outcome: {
          type: "negative",
          text: "Quedó una rareza en el aire. La próxima mirás dos veces antes de hablar.",
        },
      },
    ],
  },
];
