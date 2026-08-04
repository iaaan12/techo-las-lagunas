# Construcción Colectiva Las Lagunas — Guía interactiva del voluntariado

Web interactiva para preparar al voluntariado nuevo que participa de la **Construcción Colectiva Las Lagunas**, organizada por TECHO Argentina — Sede Salta.

**Fechas:** 14, 15 y 16 de agosto de 2026
**Barrio:** Las Lagunas, Salta Capital, Argentina

---

## ✊ De qué se trata

Una experiencia digital memorable, emocionante y muy visual que prepara a personas sin experiencia previa para un fin de semana de construcción colectiva de viviendas junto a las familias del barrio.

La página cubre: qué es una construcción colectiva, roles, cronograma, checklist inteligente, seguridad, autocuidado, vínculo con las familias, convivencia, datos del barrio, contactos, FAQ, simulador de situaciones y compromiso final.

**Enfoque:** construcción colectiva, no asistencialismo. Trabajamos a la par de las familias.

---

## 🚀 Cómo ejecutar

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

> En este proyecto el servidor de desarrollo usa `bun run dev` / Next.js en el puerto 3000.

### Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Verificación de ESLint |

---

## ✏️ Cómo editar los datos

**Toda la información editable vive en un único archivo:**

```
src/data/constructionConfig.ts
```

Ahí encontrás secciones para:

- `construction` — título, slogan, cantidad de viviendas, barrio, sede, fechas, fecha de cuenta regresiva.
- `schedule` — cronograma de viernes, sábado y domingo (horarios, bloques, íconos).
- `school` — escuela sede (nombre, dirección, link de Maps).
- `meetingPoints` — puntos de encuentro.
- `contacts` — contactos del equipo (JT, JE, JC, Logística, Intendencia) con teléfono y WhatsApp.
- `emergencyPhones` — teléfonos de emergencia.
- `roles` — roles con propósito, a quién acudir y qué resuelven.
- `packingCategories` — checklist de qué llevar (categorías e ítems).
- `notToBring` — qué no llevar.
- `safetyRules` — normas de seguridad.
- `safetyQuiz` — preguntas del quiz de seguridad.
- `selfCare` — tips de autocuidado.
- `weatherAlerts` — tarjetas climáticas (activables/desactivables con `active: true/false`).
- `communityDoDont` — pares "Esto sí / Esto no".
- `communityPrinciples` — principios de vínculo con familias.
- `coexistenceRules` — normas de convivencia.
- `barrio` — nombre, descripción, accesos, movilidad, mapa, fotos.
- `whoToTurnTo` — guía rápida de "situación → rol".
- `faq` — preguntas frecuentes.
- `scenarios` — situaciones del simulador.
- `links` — grupo de WhatsApp, redes sociales, URL pública.
- `commitment` — texto del compromiso y texto de la tarjeta.

### Convención de placeholders

Cualquier dato entre corchetes `[ASÍ]` es un **placeholder** que debés confirmar antes de compartir la web. No inventes datos sensibles (direcciones, teléfonos, horarios exactos).

Ejemplo de placeholder:
```ts
phone: "[Teléfono JT]"
```

Reemplazalo por el dato real:
```ts
phone: "+54 9 387 555-1234"
```

---

## 🎨 Personalización visual

### Colores

La paleta TECHO está definida con variables CSS en `src/app/globals.css`:

- **Azul intenso** (`--primary` / `--techo-blue`) — color principal
- **Amarillo vibrante** (`--accent` / `--techo-yellow`) — acento
- **Blanco cálido** (`--background` / `--techo-warm`) — fondo
- **Celeste** (`--techo-celeste`) — acento secundario

### Tipografías

- **Anton** — titulares display (estilo afiche/señalética)
- **Inter** — texto de cuerpo

Se cargan vía `next/font/google` en `src/app/layout.tsx`.

### Modo oscuro

Incluido con `next-themes`. Botón de toggle en la navegación.

---

## 📱 PWA (instalable)

La web es una PWA instalable:

- `public/manifest.webmanifest` — manifest
- `public/sw.js` — service worker (cache offline básico)
- `public/icon.svg`, `public/icon-192.png`, `public/icon-512.png` — íconos

El botón "Instalar guía" aparece automáticamente cuando el navegador lo permite.

> El service worker solo se registra en producción (`NODE_ENV=production`).

---

## 🗂️ Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx          # Layout raíz, fuentes, metadata, theme provider
│   ├── page.tsx            # Composición de todas las secciones
│   └── globals.css         # Sistema de diseño, paleta, utilidades
├── components/
│   ├── ui/                 # Componentes shadcn/ui
│   ├── site-nav.tsx        # Navegación fija + barra de progreso
│   ├── floating-actions.tsx# Botones flotantes + footer
│   ├── section-block.tsx   # Wrappers de sección (SectionShell, Reveal)
│   ├── dynamic-icon.tsx    # Renderiza íconos por nombre
│   ├── theme-provider.tsx  # Provider de next-themes
│   └── sw-register.tsx     # Registro de service worker
├── sections/               # Una sección por archivo
│   ├── hero.tsx
│   ├── what-you-will-live.tsx
│   ├── weekend-timeline.tsx
│   ├── smart-packing-checklist.tsx
│   ├── what-not-to-bring.tsx
│   ├── safety-rules.tsx
│   ├── self-care.tsx
│   ├── community-guidelines.tsx
│   ├── coexistence-rules.tsx
│   ├── know-the-barrio.tsx
│   ├── emergency-contacts.tsx
│   ├── faq.tsx
│   ├── situation-simulator.tsx
│   └── commitment-card.tsx
├── data/
│   └── constructionConfig.ts  # ⭐ ÚNICO archivo de datos editable
├── hooks/
│   ├── use-local-storage.ts
│   ├── use-countdown.ts
│   ├── use-scroll-progress.ts
│   ├── use-vibrate.ts
│   ├── use-packing-checklist.ts
│   └── use-pwa-install.ts
└── lib/
    └── utils.ts
```

---

## 🔧 Tecnología

- **Next.js 16** (App Router) — framework
- **TypeScript 5** — tipado
- **Tailwind CSS 4** — estilos
- **shadcn/ui** (estilo New York) — componentes
- **Framer Motion** — animaciones
- **Lucide React** — íconos
- **next-themes** — modo oscuro
- **html-to-image** — descarga de tarjeta de compromiso

---

## ☁️ Despliegue

### Vercel

1. Subí el repositorio a GitHub.
2. Entrá a [vercel.com](https://vercel.com) e importá el repo.
3. Vercel detecta Next.js automáticamente.
4. Variables: no requiere ninguna.
5. Deploy.

```bash
# O con la CLI
npm i -g vercel
vercel
```

### Netlify

1. Subí el repositorio a GitHub.
2. En [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project".
3. Configuración:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - Instalá el plugin `@netlify/plugin-nextjs` (Netlify lo sugiere automáticamente).
4. Deploy.

### GitHub Pages

> GitHub Pages sirve sitios estáticos. Next.js con App Router requiere `output: 'export'`.

1. En `next.config.ts`, cambiá `output: "standalone"` por `output: "export"` y agregá `basePath` si sirve en un subpath.
2. Build: `npm run build` → genera la carpeta `out/`.
3. Publicá el contenido de `out/` en GitHub Pages.

```bash
npm run build
# El contenido de ./out/ se publica en gh-pages
```

> Para GitHub Pages, recordá configurar `basePath: '/nombre-del-repo'` si no usás un dominio propio.

---

## ♿ Accesibilidad

- Contraste AA
- Navegación por teclado con focus visible
- Etiquetas ARIA en elementos interactivos
- Alt text en imágenes
- Soporte de `prefers-reduced-motion` (animaciones se desactivan)
- Botones con tamaño mínimo táctil (44px)

---

## ⚡ Rendimiento

- Mobile-first
- Lazy rendering con Intersection Observer
- Animaciones optimizadas (GPU-accelerated)
- Service worker para cache offline
- Sin dependencias pesadas innecesarias

---

## 📝 Notas para el voluntariado

- Esta guía está pensada para compartirse por **WhatsApp** (mobile-first).
- El checklist se guarda en el **navegador** del dispositiv (localStorage), no en un servidor.
- La tarjeta de compromiso se puede **descargar como imagen** y compartir.
- Ante cualquier duda logística, consultá a tu Jefx de Cuadrilla o a la JT.

---

Construido con ❤️ por el voluntariado de TECHO Salta.
