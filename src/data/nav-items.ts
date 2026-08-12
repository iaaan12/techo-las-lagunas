export const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "que-vas-a-vivir", label: "Qué vas a vivir" },
  { id: "video-roles", label: "Video roles" },
  { id: "fin-de-semana", label: "Fin de semana" },
  { id: "checklist", label: "Qué llevar" },
  { id: "antes-de-venir", label: "Antes de venir" },
  { id: "no-llevar", label: "No llevar" },
  { id: "vivienda", label: "La vivienda" },
  { id: "seguridad", label: "Seguridad" },
  { id: "cuidado", label: "Cuidate" },
  { id: "familias", label: "Familias" },
  { id: "convivencia", label: "Convivencia" },
  { id: "barrio", label: "Barrio" },
  { id: "acudir", label: "A quién acudir" },
  { id: "faq", label: "FAQ" },
  { id: "glosario", label: "Glosario" },
  { id: "simulador", label: "Simulador" },
  { id: "logros", label: "Logros" },
  { id: "minijuego", label: "Minijuego" },
  { id: "compromiso", label: "Compromiso" },
] as const;

export const NAV_IDS = NAV_ITEMS.map((n) => n.id);
