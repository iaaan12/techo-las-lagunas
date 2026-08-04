# Work Record — Task mg-2: Minigame UI Components

**Agent:** Z.ai Code (subagent)
**Task ID:** mg-2
**Scope:** UI components for the TECHO Argentina volunteer minigame ("Construí tu historia").

## Contexto

Se construyeron los componentes de UI del minijuego, sobre la base existente:
- `src/types/minigame.ts` (tipos)
- `src/store/minigameStore.ts` (store Zustand + persist)
- `src/lib/minigame/engine.ts` (motor: stats, condiciones, outcomes, summary)
- `src/data/minigame/roles.ts` (17 roles, 4 pistas)
- `src/data/minigame/achievements.ts` (17 logros)
- `src/data/minigame/quickEvents.ts` (8 eventos rápidos)
- `src/data/minigame/careerEvents.ts` (20 eventos en 4 capítulos)
- `src/lib/minigame/persistence.ts` (localStorage seguro)

Reglas respetadas:
- Solo se crearon archivos nuevos bajo `src/components/minigame/`.
- No se modificó ningún archivo existente.
- TypeScript estricto, sin `any`.
- Voseo argentino + lenguaje inclusivo con "x".
- Mobile-first (320-430px), botones ≥44px, sin scroll horizontal.
- Framer Motion 12 con `prefers-reduced-motion`.
- Paleta TECHO: blueprint, accent (amarillo), primary (azul), font-display (Anton).
- Reutilización de shadcn/ui (Button, Input, Label, Badge).

## Archivos creados

1. **`src/components/minigame/constants.ts`** — Helper compartido con etiquetas de stats, capítulos, pronombres, rareza de logros, estilos de outcome, cálculo de riesgo, colores por valor, descripción legible de condiciones (`describeCondition` / `describeConditions`).

2. **`src/components/minigame/StatBar.tsx`** — Barra compacta de stat: label, valor, barra animada (Framer Motion), delta con flecha ▲/▼. Color: rojo <30, ámbar 30-60, esmeralda >60. Variant `compact` para modo quick. Respeta `prefers-reduced-motion`.

3. **`src/components/minigame/AchievementCard.tsx`** — Tarjeta de logro con ícono (DynamicIcon), nombre, descripción, badge de rareza. Estados desbloqueado/bloqueado (con candado y condición legible). Colores por rareza: comun (gris), especial (azul), destacado (amarillo), extraordinario (violeta con glow).

4. **`src/components/minigame/DecisionOption.tsx`** — Botón de opción con label, descripción y badge de riesgo (bajo/medio/alto) cuando aplica. Estado bloqueado con explicación ("Necesitás 60 de Organización"). Animaciones hover/tap. Min 44px de alto.

5. **`src/components/minigame/EventCard.tsx`** — Tarjeta del evento actual: badge de capítulo, título (font-display), descripción y opciones (DecisionOption). Las opciones bloqueadas muestran explicación. Animación de entrada sutil.

6. **`src/components/minigame/OutcomeCard.tsx`** — Resultado de decisión: texto narrativo, color-coded por tipo (positive/negative/neutral/mixed), deltas de stats animados (chips con ▲/▼), notificaciones de logros y roles desbloqueados (con ícono y descripción), botón "Continuar" (o "Ver mi trayectoria" si es el final).

7. **`src/components/minigame/CharacterCreation.tsx`** — Form cálido: nombre (opcional, default "Voluntarix"), pronombres (opcional, 3 opciones), selector de área inicial (4 cards con ícono, nombre, descripción). Botón "Arrancar partida rápida" / "Empezar mi trayectoria".

8. **`src/components/minigame/GameDashboard.tsx`** — Pantalla principal: top bar (nombre, rol actual, capítulo, barra de energía prominente), grid de stats (compacto: top 3 + energía; completo: 8 stats), área de notificaciones (aria-live, auto-dismiss 4.5s), EventCard/OutcomeCard con AnimatePresence, indicador de progreso (evento X de Y, % y barra). Maneja `lastEffects` localmente para pasar deltas al OutcomeCard. Detecta `isFinalOutcome` via `getAvailableEvents` + `advanceChapter`.

9. **`src/components/minigame/FinalSummary.tsx`** — Cierre celebratorio: tarjeta descargable (PNG via `html-to-image`) con 3 estilos visuales (blueprint / celebración / minimal), nombre, estilo de liderazgo, progresión de roles (inicial → final), stat destacada, contador de logros, frase final. Detalle con decisión clave, estilo de liderazgo y lista de AchievementCards. Botones: Descargar PNG, Compartir (Web Share API con fallback a clipboard), Nueva trayectoria, Volver a la guía.

10. **`src/components/minigame/QuickGame.tsx`** — Wrapper modo quick: creación → dashboard compacto → resumen. Soporta `resume` prop para reanudar sesión guardada (auto-detecta fase en mount).

11. **`src/components/minigame/FullCareer.tsx`** — Wrapper modo career: creación → dashboard completo → resumen. Soporta `resume` prop.

12. **`src/components/minigame/MinigameShell.tsx`** — Shell principal: header (link "Volver a la guía" + título "Construí tu historia"), disclaimer discreto, selector de modo (2 ModeCards: Partida rápida / Trayectoria completa), botones "Continuar" / "Borrar" si hay sesión guardada, indicador auto-save non-invasive ("Partida guardada" toast). Renderiza QuickGame o FullCareer con prop `resume`.

## Decisiones técnicas

- **Detección de fin de juego:** Después de `nextEvent()`, se lee `useMinigameStore.getState()` para verificar si `currentEventId` sigue null. Si es así, se llama `onGameComplete()`. La detección de `isFinalOutcome` para el botón "Ver mi trayectoria" usa `getAvailableEvents` + `advanceChapter` (career mode).
- **Deltas de stats en OutcomeCard:** Como el store no persiste los efectos de la opción elegida, el GameDashboard guarda `lastEffects` en estado local cuando se elige una opción y se lo pasa al OutcomeCard. Se limpia cuando `currentOutcome` se limpia.
- **Auto-save toast:** Watch sobre `session.savedAt` con ref `lastSavedAt`. Solo muestra toast en cambios posteriores al mount (evita toast en carga inicial).
- **Resume de sesión guardada:** Props `resume` en QuickGame/FullCareer. Cuando es true, un useEffect en mount detecta la fase (playing si hay currentEventId, summary si hay historial pero no evento, creation si no hay nada). Maneja el caso de sesión entre eventos llamando `nextEvent()`.
- **Hidratación SSR:** `hasMounted` flag en MinigameShell para evitar mismatch entre server (session null) y client (session hidratada).
- **Risk level:** Calculado desde el outcome de la opción (peor tipo posible en weighted outcomes). Solo se muestra "medio" y "alto"; "bajo" (puro positivo) se omite para no ensuciar la UI.
- **Accesibilidad:** `aria-live="polite"` en notificaciones, `role="progressbar"` en stats, `aria-pressed` en selectores, `aria-label` descriptivos, focus-visible rings, min 44px touch targets.

## Validación

- `bun run lint`: pasa sin errores ni warnings.
- `bunx tsc --noEmit`: sin errores en archivos `minigame/`.
- Test runtime: se creó temporalmente `src/app/test-minigame/page.tsx` importando `MinigameShell`, se verificó HTTP 200 y render correcto de textos clave ("Construí tu historia", "Partida rápida", "Trayectoria completa", "Volver a la guía", disclaimer). Luego se eliminó la ruta temporal para cumplir la regla de no tocar otros archivos.

## Notas para próximos agentes

- Los componentes están listos para integrarse en `src/app/page.tsx` o en una sección dedicada. Importar `MinigameShell` desde `@/components/minigame/MinigameShell`.
- El store y el engine ya manejan auto-save, persistencia, migración y datos corruptos. No hace falta tocarlos.
- Si se quiere ajustar el tono de las frases finales o los textos, editar `src/lib/minigame/engine.ts` (`generateFinalPhrase`) y `src/data/minigame/*.ts`.
- Los estilos visuales de la tarjeta descargable están en `FinalSummary.tsx` (constante `CARD_STYLES` y clases `cardStyleClasses`).
