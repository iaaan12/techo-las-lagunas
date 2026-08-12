import type { GameEvent } from "@/types/minigame";

/** 30 eventos de carrera — madera, chapa, tirantería. SIN cemento/ladrillos. */
export const CAREER_EVENTS: GameEvent[] = [
  /* ===== CAPÍTULO 1 — PRIMER ACERCAMIENTO (7) ===== */
  {
    id: "c1-presentacion", chapter: 1, title: "Presentación del voluntariado",
    description: "Llegaste al primer encuentro. Hay caras nuevas por todos lados. ¿Cómo te sumás?",
    options: [
      { id: "escuchar", label: "Escuchar antes de hablar", effects: { stats: { comunicacion: 6, vinculoTerritorial: 4, experiencia: 3 }, achievements: ["escucha-activa"] }, outcome: { type: "positive", text: "Anotaste nombres y roles. La primera impresión fue impecable." } },
      { id: "presentarte", label: "Presentarte vos primerx", effects: { stats: { comunicacion: 8, liderazgo: 5, confianzaEquipo: 4 } }, outcome: { type: "positive", text: "Te seguían tres personas más. Buena onda para arrancar." } },
      { id: "observar", label: "Observar las dinámicas", effects: { stats: { organizacion: 6, experiencia: 5, trabajoEquipo: 3 } }, outcome: { type: "neutral", text: "Mapeaste mentalmente a quién acudir para qué. Info valiosa." } },
    ], once: true,
  },
  {
    id: "c1-motivacion", chapter: 1, title: "¿Por qué estás acá?",
    description: "Una coordinadora te pregunta: '¿Qué te trae a esta construcción?'. ¿Cómo respondés?",
    options: [
      { id: "motivo", label: "Contar un motivo personal", effects: { stats: { vinculoTerritorial: 8, comunicacion: 6, experiencia: 4 } }, outcome: { type: "positive", text: "Tu respuesta fue honesta. La coordinadora te agradeció la sinceridad." } },
      { id: "aprender", label: "Aprender a construir con madera", effects: { stats: { experiencia: 7, organizacion: 4 } }, outcome: { type: "neutral", text: "Buena motivación. 'Acá se aprende haciendo', te dijeron." } },
      { id: "aportar", label: "Aportar algo al barrio", effects: { stats: { vinculoTerritorial: 9, liderazgo: 4 } }, outcome: { type: "positive", text: "Tu respuesta conectó con el espíritu de la construcción colectiva." } },
    ], once: true,
  },
  {
    id: "c1-area", chapter: 1, title: "Elección de área",
    description: "Te preguntan en qué área querés participar: Construcción, Logística, Intendencia o Territorial.",
    options: [
      { id: "construccion", label: "Construcción (cortar madera, armar paneles)", effects: { stats: { experiencia: 5, trabajoEquipo: 4, energia: -3 }, unlockRoles: ["construccion-voluntarix"] }, outcome: { type: "positive", text: "Te asignaron a una cuadrilla de construcción. Martillo en mano." } },
      { id: "logistica", label: "Logística (mover materiales y herramientas)", effects: { stats: { organizacion: 7, trabajoEquipo: 5 }, unlockRoles: ["logistica-voluntarix"] }, outcome: { type: "positive", text: "Vas a coordinar que cada cuadrilla tenga lo que necesita." } },
      { id: "intendencia", label: "Intendencia (comida y escuela)", effects: { stats: { organizacion: 6, comunicacion: 4 }, unlockRoles: ["intendencia-voluntarix"] }, outcome: { type: "positive", text: "Vas a mantener la escuela sede funcionando. Clave." } },
      { id: "territorial", label: "Territorial (vínculo con familias)", effects: { stats: { vinculoTerritorial: 10, comunicacion: 5 }, unlockRoles: ["territorial-voluntarix-relevamiento"] }, outcome: { type: "positive", text: "Vas a acompañar el vínculo con las familias del barrio." } },
    ], once: true,
  },
  {
    id: "c1-rompehielo", chapter: 1, title: "Dinámica de integración",
    description: "Proponen un juego para que la cuadrilla se conozca. ¿Participás?",
    options: [
      { id: "participar", label: "Participar con todo", effects: { stats: { confianzaEquipo: 8, comunicacion: 5, energia: 3 }, achievements: ["clima-ganado"] }, outcome: { type: "positive", text: "Te diste a conocer y conociste a todes. El equipo te adoptó." } },
      { id: "observar", label: "Observar desde el lado", effects: { stats: { experiencia: 3, comunicacion: -2 } }, outcome: { type: "neutral", text: "Miraste, tomaste nota mental. Pero perdiste algo de conexión." } },
      { id: "coordinar", label: "Ofrecerte a coordinar la dinámica", effects: { stats: { liderazgo: 8, comunicacion: 6, confianzaEquipo: 5 } }, outcome: { type: "positive", text: "La dinámica fue un éxito. Te consolidaste como referente." } },
    ], once: true,
  },
  {
    id: "c1-normas", chapter: 1, title: "Repaso de normas de seguridad",
    description: "El JC repasa las normas: guantes, calzado cerrado, no usar herramientas eléctricas. ¿Qué hacés?",
    options: [
      { id: "atender", label: "Atender y anotar", effects: { stats: { organizacion: 7, experiencia: 5 }, achievements: ["escucha-activa"] }, outcome: { type: "positive", text: "Anotaste las normas clave. Volver a casa enterx es prioridad." } },
      { id: "preguntar", label: "Preguntar sobre herramientas manuales", effects: { stats: { comunicacion: 6, experiencia: 6 } }, outcome: { type: "positive", text: "Preguntaste sobre el uso seguro de la sierra. Buena iniciativa." } },
      { id: "distraer", label: "Distraerte mirando el celular", effects: { stats: { comunicacion: -4, organizacion: -3 } }, outcome: { type: "negative", text: "El JC te llamó la atención. Mañana no sabrás cómo usar el nivel." } },
    ], once: true,
  },
  {
    id: "c1-expectativas", chapter: 1, title: "Expectativas del fin de semana",
    description: "El JC pregunta: '¿Qué esperan de este fin de semana?'. ¿Qué respondés?",
    options: [
      { id: "aprender", label: "Aprender a construir una vivienda de madera", effects: { stats: { experiencia: 6, vinculoTerritorial: 4 } }, outcome: { type: "positive", text: "Tu respuesta fue honesta. 'Acá se aprende haciendo', te dijo el JC." } },
      { id: "conocer", label: "Conocer gente y compartir con el barrio", effects: { stats: { comunicacion: 7, confianzaEquipo: 5, vinculoTerritorial: 5 } }, outcome: { type: "positive", text: "El JC asintió: 'El vínculo es tan importante como la obra'." } },
      { id: "aportar", label: "Aportar lo que pueda", effects: { stats: { liderazgo: 5, trabajoEquipo: 5 } }, outcome: { type: "neutral", text: "Respuesta genérica pero válida. El JC te observó." } },
    ], once: true,
  },
  {
    id: "c1-cena", chapter: 1, title: "Cena del viernes",
    description: "La primera noche en la escuela sede. Hay cena compartida. ¿Dónde te sentás?",
    options: [
      { id: "mesa-nueva", label: "Con personas que no conocés", effects: { stats: { comunicacion: 7, confianzaEquipo: 6 }, achievements: ["fin-de-semana-inolvidable"] }, outcome: { type: "positive", text: "Conociste a tres voluntarixs de otra sede. Cena hilarious." } },
      { id: "mesa-conocidxs", label: "Con gente que ya conocés", effects: { stats: { confianzaEquipo: 3, energia: 5 } }, outcome: { type: "neutral", text: "Cena tranquila pero perdiste la oportunidad de conocer gente nueva." } },
      { id: "ayudar", label: "Ayudar a Intendencia a servir", effects: { stats: { trabajoEquipo: 6, organizacion: 4, energia: -3 } }, outcome: { type: "positive", text: "Serviste la cena a todes. El equipo de Intendencia te lo agradeció." } },
    ], once: true,
  },

  /* ===== CAPÍTULO 2 — PREPARACIÓN (7) ===== */
  {
    id: "c2-materiales", chapter: 2, title: "Inventario de madera",
    description: "Llegaron los listones de madera y las chapas. Hay que contar y verificar. ¿Qué hacés?",
    options: [
      { id: "contar", label: "Contar todo detalladamente", effects: { stats: { organizacion: 9, trabajoEquipo: 4 }, achievements: ["organizacion-total"] }, outcome: { type: "positive", text: "Contaste todos los listones y chapas. Faltaban algunos listones. Buen catch." } },
      { id: "rapido", label: "Contar rápido a ojo", effects: { stats: { organizacion: -4, energia: 3 } }, outcome: { type: "negative", text: "A mitad de mañana faltaron listones. Tu conteo fue impreciso." } },
      { id: "organizar", label: "Organizar por tamaño y tipo", effects: { stats: { organizacion: 8, liderazgo: 5 } }, outcome: { type: "positive", text: "Separaste listones largos, cortos y chapas. Todo a mano." } },
    ], once: true,
  },
  {
    id: "c2-herramientas", chapter: 2, title: "Caja de herramientas",
    description: "Hay que repartir las cajas de herramientas entre las cuadrillas. ¿Cómo lo organizás?",
    options: [
      { id: "inventario", label: "Hacer inventario antes de repartir", effects: { stats: { organizacion: 8, experiencia: 4 }, achievements: ["organizacion-total"] }, outcome: { type: "positive", text: "Cada caja con su sierra, martillo, cinta métrica, nivel y tiza. Todo completo." } },
      { id: "repartir-rapido", label: "Repartir rápido y arrancar", effects: { stats: { organizacion: -3, energia: 5 } }, outcome: { type: "negative", text: "A tu cuadrilla le faltó un nivel. Tuviste que pedir prestado." } },
      { id: "etiquetar", label: "Etiquetar cada caja por cuadrilla", effects: { stats: { organizacion: 7, comunicacion: 4 } }, outcome: { type: "positive", text: "Cada caja con su número. Cero confusiones en todo el finde." } },
    ], once: true,
  },
  {
    id: "c2-transporte", chapter: 2, title: "Coordinar el transporte al barrio",
    description: "Hay que mover a un grupo grande de voluntarixs + herramientas + madera desde la escuela hasta el barrio. ¿Qué proponés?",
    options: [
      { id: "planificar", label: "Planificar turnos de salida", effects: { stats: { organizacion: 9, liderazgo: 6 }, achievements: ["plan-b"] }, outcome: { type: "positive", text: "Viajes coordinados por turno. Todos llegaron a tiempo al barrio." } },
      { id: "todos-juntos", label: "Ir todos juntos en un viaje", effects: { stats: { trabajoEquipo: 5, organizacion: -4 } }, outcome: { type: "mixed", text: "Viaje apretado pero divertido. Las herramientas fueron arriba." } },
      { id: "delegar", label: "Delegar en Logística", effects: { stats: { comunicacion: 5, liderazgo: 4 } }, outcome: { type: "neutral", text: "Logística lo resolvió. Tuviste tiempo de preparar otra cosa." } },
    ], once: true,
  },
  {
    id: "c2-clima", chapter: 2, title: "Pronóstico del clima",
    description: "El pronóstico dice que puede llover el sábado a la tarde. ¿Qué hacés?",
    options: [
      { id: "lonas", label: "Asegurar lonas para cubrir madera", effects: { stats: { organizacion: 8, trabajoEquipo: 5 }, achievements: ["plan-b"] }, outcome: { type: "positive", text: "A las 3 de la tarde llovió. La madera estaba cubierta. Cero pérdida." } },
      { id: "ignorar", label: "No preocuparte, ya verán", effects: { stats: { organizacion: -6, experiencia: 2 } }, outcome: { type: "negative", text: "Llovió y se mojó la madera sin tratar. El JC tuvo que replanificar." } },
      { id: "reorganizar", label: "Reorganizar el cronograma de tareas", effects: { stats: { organizacion: 10, liderazgo: 6 } }, outcome: { type: "positive", text: "Moviste el armado de paneles para la mañana y techado para después." } },
    ], once: true,
  },
  {
    id: "c2-seguridad", chapter: 2, title: "Briefing de seguridad",
    description: "El Monitorx da el briefing: guantes, calzado cerrado, no colgar herramientas de la tirantería. ¿Qué hacés?",
    options: [
      { id: "atender", label: "Atender y preguntar dudas", effects: { stats: { experiencia: 6, comunicacion: 4 }, achievements: ["escucha-activa"] }, outcome: { type: "positive", text: "Preguntaste sobre el uso seguro de la sierra. Buena pregunta." } },
      { id: "anotar", label: "Anotar las normas clave", effects: { stats: { organizacion: 7, experiencia: 5 } }, outcome: { type: "positive", text: "Tenés las normas anotadas. Las vas a revisar en cada pausa." } },
      { id: "distraer", label: "Distraerte", effects: { stats: { comunicacion: -5, organizacion: -4 } }, outcome: { type: "negative", text: "No prestaste atención. Más tarde no supiste dónde colgar el martillo." } },
    ], once: true,
  },
  {
    id: "c2-cuadrilla", chapter: 2, title: "Asignación de cuadrillas",
    description: "El JC te asigna a una cuadrilla. No conocés a nadie. ¿Cómo arrancás?",
    options: [
      { id: "presentarte", label: "Presentarte y preguntar nombres", effects: { stats: { comunicacion: 7, confianzaEquipo: 6 } }, outcome: { type: "positive", text: "Conociste a tu cuadrilla en 5 minutos. Buen comienzo." } },
      { id: "esperar", label: "Esperar que te presenten", effects: { stats: { comunicacion: -2, experiencia: 2 } }, outcome: { type: "neutral", text: "El JC te presentó. Funcionó pero tardaste más en integrarte." } },
      { id: "proponer", label: "Proponer una dinámica rápida", effects: { stats: { liderazgo: 8, confianzaEquipo: 7 }, achievements: ["clima-ganado"] }, outcome: { type: "positive", text: "Cada unx dijo su nombre y una cosa que sabe hacer. Ice breaker perfecto." } },
    ], once: true,
  },
  {
    id: "c2-asignacion-tareas", chapter: 2, title: "Distribución de tareas",
    description: "El JC reparte tareas: cortar madera, armar paneles, preparar chapas. ¿Qué pedís?",
    options: [
      { id: "cortar", label: "Cortar listones de madera", effects: { stats: { experiencia: 7, energia: -5, trabajoEquipo: 4 }, achievements: ["mano-a-mano"] }, outcome: { type: "positive", text: "Aprendiste a usar la sierra. El Monitorx te enseñó las medidas." } },
      { id: "armar", label: "Armar paneles con listones", effects: { stats: { trabajoEquipo: 8, organizacion: 5, energia: -3 } }, outcome: { type: "positive", text: "Armaste 3 paneles. El equipo funcionó como reloj." } },
      { id: "medir", label: "Medir y marcar con tiza", effects: { stats: { organizacion: 9, experiencia: 4 } }, outcome: { type: "neutral", text: "Mediste y marcaste. Trabajo de precisión, poco desgaste físico." } },
    ], once: true,
  },

  /* ===== CAPÍTULO 3 — CONSTRUCCIÓN (10) ===== */
  {
    id: "c3-llegada", chapter: 3, title: "Llegada al barrio",
    description: "Llegaron al barrio Las Lagunas. Las familias los esperan. ¿Qué hacés primero?",
    options: [
      { id: "saludar", label: "Ir a saludar a las familias", effects: { stats: { vinculoTerritorial: 10, comunicacion: 5, confianzaEquipo: 4 }, achievements: ["vinculo-familia"] }, outcome: { type: "positive", text: "Las familias te recibieron con mate. Conexión inmediata." } },
      { id: "descargar", label: "Empezar a descargar la madera", effects: { stats: { trabajoEquipo: 7, energia: -5, organizacion: 4 } }, outcome: { type: "neutral", text: "Descargaste todo rápido. Las familias saludaron desde sus puertas." } },
      { id: "organizar", label: "Organizar las herramientas por cuadrilla", effects: { stats: { organizacion: 8, liderazgo: 4 } }, outcome: { type: "positive", text: "Cada cuadrilla con su caja. Listos para arrancar." } },
    ], once: true,
  },
  {
    id: "c3-corte-madera", chapter: 3, title: "Corte de listones",
    description: "Hay que cortar varios listones de madera a distintas medidas. El Monitorx te enseña. ¿Cómo arrancás?",
    options: [
      { id: "aprender", label: "Pedir que te enseñen y practicar", effects: { stats: { experiencia: 8, comunicacion: 5, energia: -5 }, achievements: ["mano-a-mano"] }, outcome: { type: "positive", text: "Después de practicar un rato le agarraste la mano. Cortabas preciso." } },
      { id: "medir", label: "Encargarte de medir y marcar", effects: { stats: { organizacion: 9, trabajoEquipo: 5 } }, outcome: { type: "positive", text: "Mediste y marcaste con tiza. Otro cortaba. Dúo dinámico." } },
      { id: "solo", label: "Intentar solx sin preguntar", effects: { stats: { experiencia: 3, organizacion: -5, energia: -8 } }, outcome: { type: "negative", text: "Cortaste mal un par de listones y por poco te lastimás. El Monitorx te corrigió con paciencia: la sierra se usa con guía, no a las apuradas." } },
    ], once: true,
  },
  {
    id: "c3-armado-paneles", chapter: 3, title: "Armado de paneles",
    description: "Con los listones cortados, hay que armar los paneles de las paredes. ¿Qué rol tomás?",
    options: [
      { id: "clavar", label: "Clavar los listones al marco", effects: { stats: { trabajoEquipo: 8, energia: -5, experiencia: 6 } }, outcome: { type: "positive", text: "Clavaste los listones del panel. Quedó firme y nivelado." } },
      { id: "sostener", label: "Sostener los listones mientras otrx clava", effects: { stats: { trabajoEquipo: 7, comunicacion: 4 } }, outcome: { type: "neutral", text: "Sostuviste todo el panel. Trabajo invisible pero esencial." } },
      { id: "coordinar", label: "Coordinar el armado de varios paneles", effects: { stats: { liderazgo: 8, organizacion: 7, trabajoEquipo: 5 } }, outcome: { type: "positive", text: "Organizaste varios paneles en paralelo. Eficiencia máxima." } },
    ], once: true,
  },
  {
    id: "c3-levantar-paredes", chapter: 3, title: "Levantar las paredes",
    description: "Los paneles están listos. Hay que levantarlos y fijarlos al piso. Necesitan varias personas. ¿Qué hacés?",
    options: [
      { id: "coordinar", label: "Coordinar el levantamiento entre 4", effects: { stats: { liderazgo: 7, trabajoEquipo: 8, comunicacion: 5 } }, outcome: { type: "positive", text: "A la cuenta de tres, pared levantada. Trabajo en equipo puro." } },
      { id: "sostener", label: "Sostener la pared mientras la fijan", effects: { stats: { trabajoEquipo: 7, energia: -6 } }, outcome: { type: "positive", text: "La sostuviste firme mientras clavaban la base. Esencial." } },
      { id: "fijar", label: "Fijar la base con tornillos", effects: { stats: { experiencia: 6, organizacion: 4, energia: -4 } }, outcome: { type: "positive", text: "Atornillaste la base al piso de madera. Pared firme." } },
    ], once: true,
  },
  {
    id: "c3-techo", chapter: 3, title: "Instalación del techo",
    description: "Hay que subir las chapas al techo. Es trabajo en altura. ¿Qué hacés?",
    options: [
      { id: "subir", label: "Subir las chapas al techo", effects: { stats: { energia: -8, trabajoEquipo: 7, experiencia: 5 }, achievements: ["primera-pared"] }, outcome: { type: "positive", text: "Subiste las chapas. El JC verificó que estuvieran bien fijadas." } },
      { id: "pasar", label: "Pasar las chapas desde abajo", effects: { stats: { trabajoEquipo: 6, comunicacion: 4 } }, outcome: { type: "neutral", text: "Pasaste chapas a los que estaban arriba. Coordinación clave." } },
      { id: "asegurar", label: "Asegurar las chapas con tornillos desde abajo", effects: { stats: { experiencia: 4, organizacion: 5 } }, outcome: { type: "positive", text: "Fijaste las chapas desde la estructura interior. Trabajo seguro." } },
    ], once: true,
  },
  {
    id: "c3-aislante", chapter: 3, title: "Colocación del aislante",
    description: "Entre la chapa y la estructura de madera hay que colocar el aislante térmico. ¿Cómo lo hacés?",
    options: [
      { id: "cuidadoso", label: "Colocarlo con cuidado, sin huecos", effects: { stats: { organizacion: 8, experiencia: 6, trabajoEquipo: 4 } }, outcome: { type: "positive", text: "Aislante bien puesto, sin huecos. La familia va a sentir la diferencia." } },
      { id: "rapido", label: "Hacerlo rápido para avanzar", effects: { stats: { organizacion: -4, energia: 3 } }, outcome: { type: "negative", text: "Quedaron huecos. El Monitorx te hizo rehacer un par de paneles." } },
      { id: "enserrar", label: "Enserrar el perímetro antes", effects: { stats: { organizacion: 7, liderazgo: 4 } }, outcome: { type: "positive", text: "Marcaste el perímetro con tiza antes de colocar. Precisión." } },
    ], once: true,
  },
  {
    id: "c3-piso", chapter: 3, title: "Colocación del piso de madera",
    description: "Hay que instalar el piso de madera sobre las vigas. ¿Qué hacés?",
    options: [
      { id: "clavar", label: "Clavar las tablas de piso", effects: { stats: { experiencia: 7, trabajoEquipo: 5, energia: -6 } }, outcome: { type: "positive", text: "Piso firme y nivelado. Caminó la familia encima y sonrió." } },
      { id: "nivelar", label: "Verificar el nivel antes de clavar", effects: { stats: { organizacion: 9, experiencia: 4 } }, outcome: { type: "positive", text: "Encontraste un par de vigas desleveladas. Las ajustaste antes de clavar." } },
      { id: "cortar", label: "Cortar las tablas a medida", effects: { stats: { experiencia: 6, organizacion: 5 } }, outcome: { type: "neutral", text: "Cortaste las tablas a la medida justa. Trabajo de precisión." } },
    ], once: true,
  },
  {
    id: "c3-imprevisto", chapter: 3, title: "Faltan listones",
    description: "A mitad de la tarde se acabaron los listones largos. Hay que conseguir más. ¿Qué hacés?",
    options: [
      { id: "logistica", label: "Pedir a Logística más listones", effects: { stats: { comunicacion: 6, organizacion: 5 }, achievements: ["plan-b"] }, outcome: { type: "positive", text: "Logística trajo más listones al rato. Vuelta al trabajo." } },
      { id: "otra-cuadrilla", label: "Pedir prestados a otra cuadrilla", effects: { stats: { comunicacion: 7, trabajoEquipo: 5 } }, outcome: { type: "neutral", text: "Te prestaron algunos. Después les devolviste el favor con chapas." } },
      { id: "reusar", label: "Reusar listones de recortes", effects: { stats: { organizacion: 8, experiencia: 6 }, achievements: ["plan-b"] }, outcome: { type: "positive", text: "Uniste recortes con empalmes. El Monitorx aprobó la solución." } },
    ], once: true,
  },
  {
    id: "c3-almuerzo-familia", chapter: 3, title: "Almuerzo con la familia",
    description: "La familia que recibirá la vivienda los invita a almorzar. ¿Qué hacés?",
    options: [
      { id: "aceptar", label: "Aceptar y compartir la mesa", effects: { stats: { vinculoTerritorial: 12, confianzaEquipo: 6, energia: 8 }, achievements: ["vinculo-familia", "fin-de-semana-inolvidable"] }, outcome: { type: "positive", text: "Compartieron el almuerzo. La familia contó historias del barrio. Momento único." } },
      { id: "agradecer", label: "Agradecer pero almorzar con la cuadrilla", effects: { stats: { comunicacion: 4, trabajoEquipo: 5 } }, outcome: { type: "neutral", text: "Agradeciste pero preferiste almorzar con el equipo. Respetuoso." } },
      { id: "trabajar", label: "Seguir trabajando mientras almuerzan", effects: { stats: { experiencia: 4, vinculoTerritorial: -6 } }, outcome: { type: "negative", text: "La familia se sintió ignorada. El JC te llamó la atención." } },
    ], once: true,
  },
  {
    id: "c3-cierre-dia", chapter: 3, title: "Cierre del día de construcción",
    description: "El sol baja y hay que ordenar herramientas antes de volver a la escuela. ¿Qué hacés?",
    options: [
      { id: "ordenar", label: "Ordenar y contar herramientas", effects: { stats: { organizacion: 8, trabajoEquipo: 5 }, achievements: ["organizacion-total"] }, outcome: { type: "positive", text: "Todo contado y guardado. Sierra, martillos, nivel, cinta. Completo." } },
      { id: "cubrir", label: "Asegurar que la madera quede cubierta", effects: { stats: { organizacion: 7, experiencia: 4 } }, outcome: { type: "positive", text: "Cubriste todo con lonas. Si llueve esta noche, no pasa nada." } },
      { id: "dejar", label: "Dejar todo y volver rápido", effects: { stats: { organizacion: -5, energia: 5 } }, outcome: { type: "negative", text: "Mañana faltó un martillo. El JC no estaba feliz." } },
    ], once: true,
  },

  /* ===== CAPÍTULO 4 — SEGUIMIENTO (6) ===== */
  {
    id: "c4-evaluacion", chapter: 4, title: "Evaluación del fin de semana",
    description: "De vuelta en la escuela, el JC propone una ronda de evaluación. ¿Qué compartís?",
    options: [
      { id: "aprendizaje", label: "Compartir un aprendizaje concreto", effects: { stats: { comunicacion: 7, experiencia: 5, vinculoTerritorial: 4 } }, outcome: { type: "positive", text: "Contaste que aprendiste a nivelar paredes. El JC valoró la honestidad." } },
      { id: "agradecer", label: "Agradecer al equipo", effects: { stats: { confianzaEquipo: 8, comunicacion: 5 } }, outcome: { type: "positive", text: "Agradeciste a tu cuadrilla. El equipo se sintió reconocido." } },
      { id: "critica", label: "Hacer una crítica constructiva", effects: { stats: { liderazgo: 6, comunicacion: 4 }, achievements: ["gran-resolucion-conflicto"] }, outcome: { type: "mixed", text: "Sugeriste mejorar la distribución de herramientas. El JC tomó nota." } },
    ], once: true,
  },
  {
    id: "c4-feedback", chapter: 4, title: "Devolución del equipo",
    description: "El JC te da feedback sobre tu desempeño. Dice que tenés potencial para más. ¿Qué respondés?",
    options: [
      { id: "aceptar", label: "Aceptar el nuevo desafío", effects: { stats: { liderazgo: 10, confianzaEquipo: 6 }, unlockRoles: ["construccion-referente-cuadrilla"], achievements: ["referente-emergente"] }, outcome: { type: "positive", text: "Aceptaste ser referente de cuadrilla. Nuevo rol, nueva responsabilidad." } },
      { id: "pedir-tiempo", label: "Pedir tiempo para pensarlo", effects: { stats: { comunicacion: 5, organizacion: 3 } }, outcome: { type: "neutral", text: "El JC respetó tu decisión. Te dio tiempo hasta la próxima construcción." } },
      { id: "seguir", label: "Preferir seguir como voluntarix", effects: { stats: { experiencia: 4, confianzaEquipo: 3 } }, outcome: { type: "neutral", text: "Decidiste seguir aprendiendo. No hay apuro, cada unx tiene su tiempo." } },
    ], once: true,
  },
  {
    id: "c4-despedida", chapter: 4, title: "Despedida del barrio",
    description: "Es hora de irse del barrio. Las familias los despiden. ¿Cómo te despedís?",
    options: [
      { id: "abrazo", label: "Ir a saludar a la familia de tu vivienda", effects: { stats: { vinculoTerritorial: 12, comunicacion: 6, confianzaEquipo: 5 }, achievements: ["vinculo-familia", "fin-de-semana-inolvidable"] }, outcome: { type: "positive", text: "La familia te abrazó y te dijo 'gracias'. Momento que no se olvida." } },
      { id: "grupal", label: "Participar en la despedida grupal", effects: { stats: { confianzaEquipo: 7, comunicacion: 4 } }, outcome: { type: "positive", text: "Foto grupal (con permiso) y aplausos. Cierre emocionante." } },
      { id: "rapido", label: "Despedirte rápido y subir al colectivo", effects: { stats: { energia: 5, vinculoTerritorial: -4 } }, outcome: { type: "negative", text: "Te fuiste rápido. Perdiste el momento más emocional del finde." } },
    ], once: true,
  },
  {
    id: "c4-fotos", chapter: 4, title: "Compartir fotos del finde",
    description: "Alguien crea un grupo de WhatsApp para compartir fotos del finde. ¿Qué hacés?",
    options: [
      { id: "compartir", label: "Compartir fotos del equipo (sin familias)", effects: { stats: { confianzaEquipo: 6, comunicacion: 4 } }, outcome: { type: "positive", text: "Compartiste fotos de la cuadrilla trabajando. Buenos recuerdos." } },
      { id: "pedir-permiso", label: "Pedir permiso antes de subir fotos con familias", effects: { stats: { vinculoTerritorial: 8, comunicacion: 5 }, achievements: ["vinculo-familia"] }, outcome: { type: "positive", text: "La familia dijo que sí. Respeto primero, siempre." } },
      { id: "no-subir", label: "No subir fotos de personas, solo de la obra", effects: { stats: { organizacion: 5, comunicacion: 3 } }, outcome: { type: "neutral", text: "Subiste fotos de la vivienda terminada. Sin rostros, sin problemas." } },
    ], once: true,
  },
  {
    id: "c4-proximo-paso", chapter: 4, title: "Próximos pasos",
    description: "El JC pregunta quién quiere participar de la próxima construcción. ¿Qué decís?",
    options: [
      { id: "anotarte", label: "Anotarte ya", effects: { stats: { experiencia: 5, liderazgo: 4, confianzaEquipo: 5 }, achievements: ["primera-actividad"] }, outcome: { type: "positive", text: "Te anotaste. El JC te puso en la lista de la próxima construcción." } },
      { id: "referente", label: "Ofrecerte como referente", effects: { stats: { liderazgo: 9, confianzaEquipo: 6 }, unlockRoles: ["construccion-referente-cuadrilla"], achievements: ["referente-emergente"] }, outcome: { type: "positive", text: "Vas a ser referente de cuadrilla la próxima. Crecimiento." } },
      { id: "pensar", label: "Decir que lo vas a pensar", effects: { stats: { comunicacion: 3 } }, outcome: { type: "neutral", text: "Sin compromiso. El JC lo entendió pero te perdiste la oportunidad." } },
    ], once: true,
  },
  {
    id: "c4-cierre-emocional", chapter: 4, title: "Cierre emocional",
    description: "Antes de irse, el equipo hace una ronda final. Cada unx dice una palabra que resume el finde. ¿Cuál es la tuya?",
    options: [
      { id: "familia", label: "'Familia'", effects: { stats: { vinculoTerritorial: 10, confianzaEquipo: 8 }, achievements: ["fin-de-semana-inolvidable"] }, outcome: { type: "positive", text: "La palabra resonó en todes. El barrio y la cuadrilla se volvieron familia." } },
      { id: "aprendizaje", label: "'Aprendizaje'", effects: { stats: { experiencia: 8, organizacion: 4 } }, outcome: { type: "positive", text: "Aprendiste a construir, a cuidar y a compartir. Resumen perfecto." } },
      { id: "gracias", label: "'Gracias'", effects: { stats: { comunicacion: 7, confianzaEquipo: 7, vinculoTerritorial: 5 }, achievements: ["fin-de-semana-inolvidable"] }, outcome: { type: "positive", text: "Gracias al barrio, al equipo, a TECHO. Cierre redondo." } },
    ], once: true,
  },
];
