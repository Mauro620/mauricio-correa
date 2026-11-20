# BRIEF — spec original del portafolio (pegada por el usuario el 2026-11-20)

Orquestador (hilo principal) planea, decide arquitectura, delega implementación a sub-agentes (sonnet/haiku, modelo explícito) y revisa. Solo integra y corrige al final.

## 0. Quién soy
- Nombre: **Mauricio Correa**. Medellín/Envigado, Colombia. Español nativo, inglés B2.
- Backend 3+ años (Python, FastAPI, Django, PostgreSQL), experiencia real en pagos, en transición a **Data Engineer**.
- Experiencia: Evertec — Place to Pay (Payment Integrations Analyst, nov 2022 – may 2023) · Procex Software (Database Specialist, nov 2024 – mar 2025) · Paymi (desarrollador principal y único) · Kibo (fundador y CEO).
- Formación: Ing. de Sistemas y Computación (IUE, en curso) · Técnico en Programación de Software (SENA, 2021) · Certificación AWS (en curso).
- Objetivo: empleo como Data Engineer (local y remoto) + clientes freelance. Credibilidad con pruebas reales (videos, repos, diagramas). Transparencia total: estados reales y uso declarado de IA.

## 1. Skills (HECHO, ver STATE.md)
impeccable, taste-skill, emilkowalski/skills, ponytail, caveman. Telemetría impeccable off.

## 2. Roles de skills de diseño
- **taste-skill** (`design-taste-frontend`, `--page tech`): dirección de arte y estructura del home + verificación en Chrome headless (varios anchos + finish gate). Ignorar su paleta/fuentes. "Una sección por pantalla" solo en el home.
- **impeccable**: `init` (PRODUCT.md), `shape` (UX home + plantilla caso de estudio). Ajustes de a un componente: `typeset`, `layout`, `bolder`/`quieter`, `distill`. Revisión: `critique`, `audit`. Cierre: `polish`, `harden`, `adapt`, `optimize`. `extract` para patrones repetidos.
- **emilkowalski/skills**: `find-animation-opportunities` antes de animar; `animate` por animación; `choreograph` secuencias scroll; `animation-performance` si <60fps; `review-animations` como gate; `mobile-native`; `break-ui`; `learn-taste` al final de cada sesión (guarda correcciones en DESIGN.md); `ask-emil` si dudas.
- Precedencia: este brief > PRODUCT.md / DESIGN.md > reglas de skills.

## 3. Orquestación
- Sub-agentes en `.claude/agents/`, `model:` en frontmatter, campo `skills:` y primera instrucción del cuerpo = cargar ponytail + caveman + su skill de diseño:
  - `ui-builder` (sonnet): ponytail, caveman, taste-skill, impeccable — secciones y componentes.
  - `motion-engineer` (sonnet): ponytail, caveman, emil-design-eng (+animate, choreograph) — GSAP/ScrollTrigger, hovers con brillo, Lenis.
  - `design-reviewer` (sonnet): ponytail, caveman, impeccable, review-animations — critique+audit+animaciones; solo reporta.
  - `content-wiring` (haiku): ponytail, caveman, impeccable (clarify) — MDX/JSON, i18n, SEO, alt text.
  - `qa-runner` (haiku): ponytail, caveman, taste-skill (checker) — build, lint, typecheck, checker, Lighthouse; reporta números.
- Caveman solo en reportes de sub-agentes, NUNCA en textos del sitio (español/inglés profesional natural).
- Ponytail aplica al código pero no recorta requisitos: animaciones, hovers, i18n y clean architecture obligatorios. Atajos `shortcut:` se consolidan al final con `/ponytail-debt`.
- Paralelizar agentes que no comparten archivos. Cada encargo: objetivo, archivos permitidos, criterios de aceptación, qué devolver. Revisar cada entrega; devolver con correcciones si no cumple.

## 4. Stack
- Astro 5 + TypeScript strict, Content Collections con MDX (proyectos, experiencia).
- Tailwind CSS v4 con tokens §5 como variables CSS.
- GSAP + ScrollTrigger; Lenis.
- Islas mínimas, sin frameworks UI pesados.
- Videos: loops cortos `.webm` + `.mp4` (muted playsinline, preload="none", póster) en `public/media/`; demos largos YouTube no listado con facade (iframe solo al clic).
- Imágenes con `astro:assets` (AVIF/WebP, responsivas).
- i18n nativo Astro: español por defecto (`/`), inglés en `/en/`.
- Deploy objetivo Vercel o Cloudflare Pages. Analítica Umami o Plausible detrás de variable de entorno.
- Fuentes autoalojadas (Fontsource o locales), `font-display: swap`, preload de críticas.

## 5. Dirección visual
Oscuro, negro y rojo. Rojo = acento, máx ~10% superficie visible.
```
--bg:#0A0A0A  --surface:#121212  --surface-2:#1A1A1A  --border:#262626
--text:#F5F5F5  --text-muted:#A3A3A3
--red-500:#E5172F (acento)  --red-400:#FF3B4E (brillo/hover)  --red-900:#5C0A14 (glow profundo)
--success:#22C55E (En producción)  --info:#3B82F6 (Completo)  --warning:#F59E0B (En progreso)
```
Ajustables tras `critique`, verificando contraste AA.

Tipografías: **Clash Display** (Fontshare, titulares/hero, 500–600) · **Geist Sans** (cuerpo/UI/nav, 400–600) · **JetBrains Mono** (métricas, stack, badges, código/SQL, labels del pipeline).

**Hover con brillo dinámico (obligatorio)** en tarjetas de proyectos, habilidades, experiencia y **ítems del menú**:
- Spotlight: gradiente radial rojo que sigue al cursor (`--mx`/`--my` en `pointermove` con rAF) + borde que se ilumina cerca del cursor.
- Un solo componente/utilidad reutilizable (`GlowSurface`). Sin duplicar lógica.
- Solo `@media (hover: hover) and (pointer: fine)`; táctil: `:active`/`:focus-visible` equivalente.
- `:focus-visible` igual de bueno que el hover.
- `prefers-reduced-motion`: sin seguimiento, solo cambio de borde/color.

**Animaciones de scroll con significado** (no fades genéricos):
- Hero: partículas/"transacciones" por pipeline raw → bronze → silver → gold (canvas o SVG ligero).
- Sección IA: flujo se dibuja paso a paso con el scroll.
- Trayectoria: línea de tiempo que se traza sola.
- Métricas: contadores al entrar en viewport.
- Presupuesto: LCP < 2.5 s, CLS < 0.1, sin long tasks por animación; Lighthouse ≥ 90 en las 4 categorías (móvil).

## 6. Arquitectura (Clean Architecture proporcional)
`presentation → application → domain`; `infrastructure` implementa puertos de `application`. `domain` no importa Astro, GSAP ni fs. Puertos solo donde hay fuente real que puede cambiar (contenido, videos, analítica).
```
src/
├── domain/ entities/ (Project, Experience, Skill, TimelineStage) · value-objects/ (ProjectStatus production|complete|in-progress, ProjectRole, Locale) · rules/ (orden destacados, años de experiencia)
├── application/ ports/ (ProjectRepository, ExperienceRepository, MediaProvider) · use-cases/ (getFeaturedProjects, getProjectBySlug, getProjectsByCategory, getTimeline, getSkills)
├── infrastructure/ content/ (repos sobre Content Collections → entidades) · media/ (local loops, YouTube facade) · analytics/ (Umami/Plausible)
├── presentation/
│   ├── components/ primitives/ (Button, Badge, Tag, GlowSurface, VideoLoop, Section) · cards/ (ProjectCard, SkillCard, ExperienceCard) · navigation/ (Navbar con glow, LanguageSwitch, MobileMenu)
│   ├── sections/ Hero, Proof, FeaturedProjects, BigData, InProgress, AIWorkflow, Databases, Timeline, About, Contact
│   ├── layouts/ BaseLayout, CaseStudyLayout
│   ├── motion/ setup GSAP/ScrollTrigger/Lenis, timelines por sección, pipelineCanvas
│   └── styles/ tokens.css, global.css, fonts.css
├── i18n/ es.json, en.json, helpers de traducción y rutas
├── content/ MDX projects/, experience/ — solo datos
├── pages/ delgadas: index.astro, proyectos/[slug].astro, en/ (espejo)
└── content.config.ts (Zod)
public/ media/ · cv/ (CV-es.pdf, CV-en.pdf) · og/
```
Crear `ARCHITECTURE.md`: capas, regla de dependencias, cómo agregar un proyecto (basta un `.mdx` + assets).

## 7. Contenido
**Home** (scroll, menú fijo con anclas y scroll-spy):
1. Hero: nombre, "Data Engineer con experiencia real en sistemas de pagos", CTAs Ver proyectos / Descargar CV / Contacto, animación pipeline.
2. Credibilidad rápida: empresas, años, logos de stack, 2–3 métricas.
3. Proyectos destacados: Paymi 🟢, Datos de Energía en Colombia (🔵/🟡), Kibo 🟢.
4. Big Data / Ciencia de datos: Sentiment Streaming, Seek Predictions.
5. En construcción: Payments Data Pipeline 🟡 Autoestudio, roadmap ✅/⏳ y "qué estoy aprendiendo".
6. Cómo trabajo con IA: "Desarrollo asistido por IA, dirigido por criterio". Flujo: Modelo de negocio → Modelado de datos → Arquitectura e infraestructura → Especificación para la IA → Implementación con Claude Code → Revisión (seguridad · optimización · disponibilidad) → Pruebas y despliegue. Espacio para evidencia (spec real, caso de corrección a la IA, ADR).
7. Bases de datos y habilidades: frase honesta ("no me considero DBA experto, pero…"), evidencia (Procex, Paymi, Energía), bloque `EXPLAIN` antes/después.
8. Trayectoria por etapas: Primeros pasos → Backend y pagos → Datos.
9. Sobre mí (incluye fundador/CEO de Kibo).
10. Contacto.

**Caso de estudio** `/proyectos/[slug]`, plantilla única: TL;DR · video demo · problema · arquitectura (diagrama) · decisiones y trade-offs · qué falló y cómo lo resolví · resultados/métricas · stack · links · badge estado y rol · nota de uso de IA.

**Badges**: 🟢 En producción · 🔵 Completo · 🟡 En progreso + rol (Desarrollador principal, Fundador/CEO, Autoestudio).

**Placeholders**: `TODO:` visible en MDX (nunca inventar métricas, fechas ni clientes) + asset de marcador identificado. Al final, lista de TODOs.

## 8. Fases (con gates)
0. Skills + Astro + Tailwind + TS strict + ESLint/Prettier. Git con commits por fase.
1. `/impeccable init` → PRODUCT.md. `/impeccable shape` home + caso de estudio. DESIGN.md (tokens, tipografías, reglas glow). **Mostrar plan y esperar OK.**
2. Esqueleto arquitectura, Zod, entidades, use-cases, repos, MDX ejemplo de los 6 proyectos.
3. Paralelo: ui-builder (secciones), motion-engineer (GlowSurface, Lenis, ScrollTrigger, pipeline hero), content-wiring (MDX, i18n, SEO).
4. Plantilla caso de estudio + páginas de los 3 destacados.
5. QA: design-reviewer (critique + audit por sección + review-animations); qa-runner (build, typecheck, checker taste móvil/tablet/escritorio, Lighthouse). Corregir P0–P1.
6. `polish`, `harden`, `adapt`, `optimize`; `/ponytail-debt`; `learn-taste`.
7. Entrega: resumen, comando local, Lighthouse, TODOs, assets faltantes. **Detenerse.**

No hacer deploy ni publicar nada sin pedido.
