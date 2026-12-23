# Changelog

## [2026-12-23] — Digital Playground

- Galería bilingüe con 12 proyectos, filtros, portadas procedurales y seis preguntas navegables por gesto o botones. Herbarium y JarBees The Game tienen ficha propia.
- Vista de impresión completa para guardar en PDF, incluso con filtros activos. Se conservan contacto, instalación, visor 3D y diseños.
- Se quitaron LinkedIn y las capturas antiguas de JarBees de la página, metadatos y precaché. Caché v7.

## [2026-12-16] — Portfolio 2026

- Simplifiqué la portada y el menú en español e inglés. JarBees y ArcheoScope conservan sus galerías y la experiencia en la Municipalidad de Paraná aparece a continuación.
- Actualicé JarBees con pruebas de recuperación de documentos y el prototipo de revisión de cambios. El perfil explica el uso de asistentes de IA en el desarrollo.
- Incorporé el ensayo de Tenerife de ArcheoScope Origins, WorldRadio y AetherWalls. Resumí el trabajo sobre DevilutionX y Retro Hub, con enlace al código de origen.
- Agrupé los prototipos, las muestras de Figma y el visor 3D en desplegables. El tráiler y sus créditos están en la ficha de ArcheoScope. Cafecito queda en contacto.
- Ajusté la navegación móvil, las galerías para teclado, los metadatos y la caché de la PWA (v6). La limpieza de caché se limita a versiones del portfolio.

## [2026-11-10] — Editorial Restructuring, Bilingual Selector (EN/ES) & Operational Privacy Audit

### Estructura Editorial en 3 Niveles de Lectura
- **Nivel 1 — Vista Rápida (30s)**: Hero actualizado con perfil `Software Development · AI Systems · Experimental Research` y nueva franja `Current Exploration` con acceso directo a las 3 líneas de trabajo activas.
- **Nivel 2 — Proyectos y Experiencia (1–3 min)**:
  - **01. Core Projects**: Fichas concisas orientadas a reclutadores (*Descripción, Evolución/Contexto, Contribuciones, Tecnologías, Estado*) para **JarBees** (con línea evolutiva desde `productos_crud_bkd`/`productos_crud_frd`), **ArcheoScope** y **NIGHTMARE — DevilutionX WASM** (diferenciando aportes propios del motor C++ heredado).
  - **02. Research & Experiments**: Tarjetas compactas para **JarBees Scientific Lab** (telemetría geomagnética e inercial en tiempo real) y **Retro Hub** (emulación WASM multi-sistema con persistencia SRAM en `IndexedDB` y debugger de teclado educativo *PC Vivaz*).
  - **03. Technical Explorations**: Incorporación de **JarBees Object Lab** (geometría paramétrica 3D, validación física/ergonómica y síntesis Web Audio) y **JarBeesMotion** (puente de entrada remota entre PWA móvil y escritorio Windows/.NET).
  - **04. Professional Experience & Public Sector**: Presentación institucional sobria de **SIGAP** (desarrollo histórico en el área de Alumbrado Público) e **Innovación y Transformación Digital — TDI / GEDO** (colaboración técnica municipal), sin exponer capturas ni datos internos.
  - **05. Selected Personal Work**: Incorporación de **Counter-Strike 1.6 — Custom Scripting & Setup** (plugin Pawn para AMX Mod X, cámara 3D sobre el hombro e instalador PowerShell) junto a **Plantas Medicinales**, **Oxlahun Cauac** y **Pillow**.
- **Nivel 3 — Desglose Técnico Opcional**: Acordeones desplegables (`<details class="tech-accordion">`) en cada proyecto con los 3 niveles de verificación (*1. Qué funciona · 2. Qué desarrollé · 3. En exploración / Límites*).

### Selector Bilingüe Instantáneo (`EN / ES`)
- Implementado selector de idioma `EN | ES` en la barra de navegación con persistencia en `localStorage` y conmutación CSS instantánea (`html[data-lang="en|es"]`) sin parpadeo.

### Privacidad Operativa y Correcciones Técnicas
- Removidos nombres internos de clases/módulos, diagramas internos de seguridad, rutas locales, identificadores de dispositivos y capturas internas institucionales.
- Corregido el enlace de repositorio de JarBees hacia `productos_crud_bkd` / `productos_crud_frd` y su demo web pública.
- Corregido el texto de `Plantas Medicinales`, el formato Markdown crudo en `ArcheoScope`, los IDs cruzados en la sección Figma, las URLs absolutas de `og:image`/`twitter:image` y las referencias en `projects.json`.

---

## [2026-08-28] — Flagship System: Modern Cross-Platform WebAssembly Runtime & NIGHTMARE

### Nuevo Flagship System: WebAssembly Runtime
- **Modern Cross-Platform WebAssembly Runtime**: Incorporado como el tercer pilar arquitectónico fundamental junto a JarBees y ArcheoScope.
- **Demostración en vivo — NIGHTMARE (Diablo / Hellfire)**:
  - Presentación técnica como fork de DevilutionX enfocado en preservación, restauración y expansión de contenido.
  - Integración de captura de pantalla en alta resolución (`fotos/nightmare.jpg`) con badge de estado en vivo.
  - Stack tecnológico documentado: `C++`, `Emscripten`, `WebAssembly`, `WebGL`, `SDL2`, `IndexedDB (VFS)`, `GitHub Pages`.
  - Enlaces directos para jugar en vivo (`https://ifernandez89.github.io/DevilutionX/`) y acceder al repositorio de código fuente.
- **Filosofía del Proyecto (3 Pilares)**:
  - `RESTORE`: Recuperación y preservación de assets, cinemáticas y contenido original.
  - `EXPAND`: Nuevas misiones, mecánicas, rebalanceo y soporte modular.
  - `MODERNIZE`: Renderizado WebGL, soporte widescreen, controles Gamepad y persistencia en navegador vía IndexedDB.
- **Diagrama de Arquitectura en Terminal**: Representación del pipeline de transpilación y ejecución nativa en browser (`DevilutionX → Emscripten → WASM → Canvas/IndexedDB`).
- **Arquitectura de Capas (Runtime Layers)**: Desglose en Layer 1 (Native Engine C/C++), Layer 2 (Transpilation Toolchain Emscripten) y Layer 3 (Web Platform & Hardware APIs).

### Navegación, Identidad & SEO
- **Navbar (Desktop & Mobile)**: Agregado `⚡ WebAssembly Runtime` en el desplegable de Flagships y en el menú responsive.
- **Hero & Headline**: Actualizado el lema y la cita de visión para abarcar arquitecturas cognitivas, simulación 3D y runtimes WebAssembly nativos.
- **Catálogo de Proyectos (`projects.json`)**: Registrado `nightmare` con metadatos y fallback de imagen.
- **Estilos (`style.css`)**: Implementado sistema de diseño oscuro con acentos carmesí y púrpura neón, tarjetas con glassmorphism y adaptación responsive total.

---

## [2026-07-28] — Fix Overflow Horizontal Mobile (Root Cause)

### Fix: Scroll horizontal / área blanca en mobile
- **Root cause principal**: W3.CSS aplica `display: table` en `.w3-content`, lo cual ignora el `overflow-x: hidden` del `body`. El `<header>` con clases `w3-content w3-wide` desbordaba el viewport generando el área blanca visible a la derecha.
- **`header`**: Forzado a `display: block !important; width: 100% !important; max-width: 100% !important; overflow: hidden` para neutralizar el `display: table` de W3.CSS.
- **`header .w3-image`**: Añadido `width: 100% !important` para que la imagen de fondo no desborde.
- **`#home`**: Añadido `min-height: 100vh`, `width: 100% !important; display: block !important` para asegurar cobertura completa del viewport.
- **`.w3-content`, `.w3-row`, `.w3-col`**: Añadido `max-width: 100% !important; box-sizing: border-box` como reset global de elementos W3.CSS.
- **`.w3-row`**: Añadido `overflow: hidden` y clearfix (`::after`) para contener columnas flotantes (como `#designer`).
- **Media query `≤480px`**: Grids inline de 2 columnas (Archeoscope features, SIGAP hitos) ahora colapsan a columna única vía selectores de atributo `[style*="grid-template-columns"]`. Columnas `w3-col m6/m4/m3` con `float: none; width: 100%`.
- **`script.js` — `openNav()`**: Removido `x.style.paddingTop = "15%"` innecesario (el posicionamiento ya lo maneja el CSS con `position: fixed; top: 46px`).

## [2026-07-28] — Fix Dimensiones Mobile + Revisión Técnica Completa

### Fix: Imágenes/Videos en Cards Mobile
- **Desktop**: `height: 240px` (antes 200px), `object-fit: cover` con recorte equilibrado
- **Mobile (`≤480px`)**: `height: 200px`, **`object-fit: contain`** para mostrar imagen/video completo sin recortes verticales
- **Correcciones CSS**: `object-position: center`, `display: block` (elimina espacio extra), `border-radius` en `.work-card-media`

### Revisión Técnica & Accesibilidad (Fixes Críticos)
- **HTML válido**: `<html lang="es">`, viewport con `initial-scale=1`, eliminado modal placeholder `id01`
- **SEO**: Meta description, Open Graph tags (`og:title`, `og:description`, `og:image`), JSON-LD Person schema
- **Accesibilidad**: 
  - Todos los `<img>` con `alt` descriptivo (hero, perfil, figma)
  - Íconos con `aria-label` + `aria-hidden="true"` (navbar, footer, canvas hypercube)
  - Formulario con `<label>` explícitos vinculados por `id`/`for`, campo email `type="email"`
  - `<button><a>` inválidos → convertidos a `<a class="w3-button">`
  - Citas en `<i><p>` → `<p style="font-style:italic">` (HTML válido)
- **Seguridad**: HTTP → HTTPS en links externos (ergonomic)
- **Fuentes**: `//fonts.googleapis.com` → `https://` explícito

## [2026-07-27 - Update v3] — Auditoría Mobile UX/UI — Imágenes, Diagrama y Layout

> Todos los cambios están **estrictamente acotados a breakpoints mobile** (`max-width: 768px` / `max-width: 480px`). El layout de escritorio **no fue modificado**.

### Galerías de imágenes (JarBees & Archeoscope)
- **`.gallery-main-img`**: Añadido `width: 100%` y `object-fit: cover`; `transition: none` para evitar herencia del zoom `.item`.
- **JarBees mobile**: En `≤768px` se forza `max-width: 100%; max-height: 480px; object-fit: contain; object-position: center top`.
- **Archeoscope gallery**: Corregido `max-width: 320px` sin `width: 100%` → ahora `max-width: 340px; width: 100%`.
- **`.jarbees-col-media`**: En mobile recibe `order: -1` — imagen aparece **arriba** del texto (mobile-first UX).

### Diagrama de Flujo Cognitivo (terminal)
- **`.terminal-body`**: Añadido `-webkit-overflow-scrolling: touch` para scroll iOS/Android suave.
- **`pre` y `code`**: `white-space: pre` explícito para preservar el diagrama ASCII.
- **Mobile font**: `0.7rem` en `≤768px`, `0.65rem` en `≤480px`.

### Zoom en imágenes `.item` — desktop intacto
- Efecto `scale(1.12)` y `cursor: zoom-in` ahora sólo activos con `@media (hover: hover) and (pointer: fine)` (mouse real). En touch: sin zoom ni overflow. Desktop mantiene el efecto con scale reducido de `1.2` → `1.12`.

### Otros ajustes mobile
- **Footer**: `flex-wrap: wrap; gap: 8px` en `.footer-inner` para adaptarse a phones pequeños.
- **`.jarbees-container`**: Padding lateral `16px` en `≤480px`.
- **`section` global**: Sin cambio en desktop (`width: 80%; max-width: 500px`). Sólo en `≤480px` expande a `100%` para aprovechar todo el ancho.

---

## [2026-07-27 - Update] — Responsive Mobile, SEO & Plantas Project Upgrades

### Mobile Responsive & Layout
- **Scroll horizontal**: Se agregó `max-width: 100%; overflow-x: hidden;` a `html` y `body` en `style.css` para solucionar el scroll horizontal involuntario en dispositivos móviles.
- **Diagrama de JarBees**: Se aplicó restricción de `width: 100%` y `max-width: 100%` en el contenedor `.diagram-terminal` y `.terminal-body` para forzar el scroll interno del diagrama y evitar el desborde del viewport en pantallas pequeñas.

### Posicionamiento y SEO
- **Identidad**: Actualización de todas las referencias de nombre de "Ignacio Fernández" a su nombre completo "**Ignacio Gabriel Fernández**" en `<title>`, `<h1>` principal, perfiles, esquemas JSON-LD y footer.
- **Meta-descripción**: Actualizado el tag de descripción de SEO con: "Portfolio de Ignacio Gabriel Fernández, Técnico Universitario en Programación. Proyectos de IA, NestJS, JarBees y Archeoscope."
- **Enlaces**: Integración de enlace directo al repositorio de **JarBees** en su sección de Flagship.

### Ecosistema de Desarrollo
- **Radar Dev**: Eliminado el proyecto del ecosistema por completo.
- **Plantas**: Tarjeta rediseñada incorporando una galería interactiva con capturas del proyecto (`portfolio-home-desktop.png`, `portfolio-list-desktop.png` y `portfolio-detail-calendula-desktop.png`) y agregando links para "Live preview" (modal embebido mediante `projects.json`) y enlace al sitio público `https://ifernandez89.github.io/PlantasMedicinales/`.

---

## [2026-07-27] — Reestructuración Narrativa y Posicionamiento como Arquitecto de Software

### JarBees (Nuevo Flagship Project)
- **Sección JarBees**: Agregado como proyecto principal con foco en su arquitectura cognitiva (QICA 2.0 y JarBees 3.0), destacando métricas (+60 fuentes, RAG híbrido, local-first) y un diagrama interactivo de consola.
- **Galería**: Galería de fotos interactiva para alternar entre capturas de la interfaz.

### Archeoscope (Flagship Project)
- **Galería**: Añadido galería interactiva de fotos que complementa la imagen original con capturas del motor de cómputo celeste y astrológico.
- **Logo**: Integración del logo oficial (`logo-archeoscope-main.png`) al lado del título del ecosistema ArcheoScope y en los menús de navegación (Navbar desplegable y menú móvil) en reemplazo del emoji `🌌`.
- **PC Game**: Actualizado el estado del juego original de PC a '¡Listo! (Próximamente video de promoción)'.
- **Copy**: Copy reescrito para destacar los aspectos de ingeniería astronómica y desarrollo asistido por IA de alta madurez.

### Identidad & SEO (Hero y Meta Tags)
- **Hero**: Tagline y subtexto actualizados con el rol de "Software Architect · AI Systems · Knowledge Engineering" y la frase de visión.
- **Meta-tags**: Meta-etiquetas actualizadas (título, descripción, tags de Open Graph y Twitter) junto al esquema JSON-LD para reflejar la orientación arquitectónica.

### Experiencia & Ecosistema (Ex-Works)
- **Experiencia**: Creación de la sección independiente para S.I.G.A.P, destacando el impacto de la transformación digital de alumbrado público con bases de datos espaciales (PostGIS) y removiendo el badge de 'Producción activa' de la tarjeta.
- **Ecosistema**: Creación de una sección para micro-sistemas, que agrupa Oxlahun Cauac y Pillow con dos nuevos proyectos de desarrollo: **Radar Dev** (telemetría de agentes) y **Plantas** (módulo documental para RAG local).

### Componentes de UI & Navegación
- **Estilos**: Estilos premium agregados en `style.css` para el diagrama de terminal, las tarjetas de métricas y las transiciones de las galerías interactivas de fotos.
- **Galería de fotos**: Implementado una función genérica en `script.js` (`setProjectImage`) para cambiar imágenes de proyectos en caliente.

---

## [2025-05-06] — Project descriptions rewrite + positioning

### Works Descriptions
- **SIGAP**: rewritten as technical system description (GIS + backend + spatial DB), removed "en producción" claim
- **Pillow**: repositioned from product copy to UX case study ("prototipo de e-commerce con foco en UX, microinteracciones, drawer cart, feedback en tiempo real")
- **Oxlahun Cauac**: rewritten as design project ("identidad visual propia, diseño responsive, animaciones CSS, narrativa visual coherente")

### Archeoscope PC
- Description rewritten to balance "juego + sistema": "experiencia lúdica construida sobre un sistema modular de interacción"

### Hero
- "Software Público" → "Open Source" (más alineado con el perfil)

---

## [2025-05-05] — Layout fixes, AI horizontal, Works flattened

### Works Section
- Removed subgroup separation ("Sistemas reales" / "Independientes") — all projects now in a single flat grid at equal hierarchy

### AI-Assisted Development Section
- Redesigned from vertical stacked layout to **horizontal two-column**: text left + 4 mini-cards right (2×2 grid)
- Reduced from 6 cards to 4 (Multi-modelo, Skills reutilizables, Validación humana, Control arquitectónico)
- Removed redundant subtitle and insight block — integrated into main text column
- Responsive: collapses to single column on mobile
- **Fix**: added `width/max-width/margin !important` reset to prevent generic `section {}` rule from collapsing `.ai-section` width to 500px

### Fixes
- Hero: "ENGINEER" → "DEVELOPER" (título técnico, no ingeniería)
- Archeoscope PC: removed "Unity" from tech tags (only Three.js)
- Live preview buttons: simplified to solid background, removed broken pseudo-elements
- Footer year: now dynamic via `new Date().getFullYear()`
- Service worker cache bumped to v3

### Asset Cleanup
- Deleted 7 remaining obsolete videos (ergovideo, gsites, mate, portfolio, Sigap, upsidewaves, waves)
- Removed CSS for unused `.works-subgroup` styles

---

## [2025-05-05] — Major Redesign & PWA

### Visual & Typography
- New font system: **Inter** (headings/UI) + **IBM Plex Sans** (body/descriptions)
- Unified blue-tinted color palette across all sections (cool greys, navy accents)
- Hero rewritten: "Construyo sistemas reales + interfaces experimentales"
- Title corrected: "Full Stack Developer" (not Engineer)

### Sections Redesigned
- **Works**: split into "Sistemas reales" (SIGAP with production badge) and "Proyectos independientes" (Oxlahun Cauac, Pillow)
- **Figma / Design Work**: minimal gallery grid with hover zoom
- **Contact**: inline section (not modal), FormSubmit → Gmail, honeypot spam protection
- **Visual Lab**: replaced D3 hypercube with interactive 3D model viewer (ufo.glb via Google model-viewer)
- **AI-Assisted Development**: promoted to standalone section with capability cards and grid pattern background

### Archeoscope
- Clarified as ecosystem: PC game (original) + mobile companion app (different functions)
- Narrative rewrite explaining the relationship between both versions
- Added AI-Assisted Dev tag and methodology description

### AI-Assisted Development Section
- 6 capability cards: Multi-modelo, Skills reutilizables, Validación humana, Prompting estratégico, Control arquitectónico, Iteración acelerada
- Closing insight: "El diferencial no es usar IA, es saber dirigirla"

### PWA
- `manifest.json` with icons (72–512px), theme color, standalone display
- `sw.js` service worker: cache-first for assets, network-first for HTML, skip videos
- Apple touch icon, favicon, meta tags for iOS/Android
- Mobile fixes: safe-area insets, 44px touch targets, iOS zoom prevention, smooth scroll

### Dynamic Project Previews
- `projects.json` config for Archeoscope, Pillow, Oxlahun Cauac
- Async HEAD check for remote preview videos (Playwright-generated)
- Iframe modal with backdrop blur, Escape close, fallback for X-Frame-Options
- "Live preview" buttons on project cards
- `_repo-template/` with GitHub Actions workflow + Playwright recorder for each project repo

### Removed
- Ergonomic project (removed from Works and navbar)
- D3/hypercube (replaced by model-viewer)
- 70+ obsolete assets (dragons, mountains, old logos, unused videos, duplicate images)
- Old fonts (Montserrat, Lato, Space Grotesk, Aguafina Script, Bitstream Vera Sans Mono)

### Infrastructure
- Service worker cache versioning (v2)
- `fuentes/` folder kept but no longer loaded (fonts via Google CDN)
- Git remote switched to SSH-compatible setup
