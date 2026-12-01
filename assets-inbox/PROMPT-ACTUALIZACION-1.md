# Actualización 1 — contenido real + tarjetas flotantes

> Pega esto en Claude Code (Opus) dentro de `~/Projects/portfolio`. Misma metodología de siempre: tú orquestas, los sub-agentes (Sonnet/Haiku) implementan con ponytail + caveman + su skill de diseño.

---

Antes de empezar: haz commit de la Fase 4 (ya la aprobé). Luego lee `assets-inbox/`, donde dejé el material real, y aplica estos cambios. Los CVs en `assets-inbox/cv/` son la **fuente de verdad** para fechas, cargos y viñetas de experiencia. Si algo de este prompt contradice los CVs, este prompt manda. Si algo no está en ninguno de los dos, deja `TODO:` visible y no inventes nada.

## 1. Material nuevo (mover y optimizar)

- `assets-inbox/cv/CV-es.pdf` y `CV-en.pdf` → `public/cv/`. El botón *Descargar CV* entrega el del idioma activo. (Más adelante les agregaré el link del portafolio; deja el nombre de archivo estable.)
- `assets-inbox/photos/`:
  - `retrato-fondo-oscuro.jpg` → foto principal (hero o "Sobre mí"). Recorte vertical; el fondo azul puede fundirse a negro con un gradiente y un contraluz rojo tenue.
  - `sobre-mi-perro.jpg` y `sobre-mi-laptop.jpg` → fotos secundarias del "Sobre mí" (la vida fuera del código / el día a día).
  - Muévelas a donde las procese `astro:assets` (AVIF/WebP, responsivas). Ya les quité los metadatos.
- `assets-inbox/logos/kibo.svg` (y el PNG de respaldo) → logo de Kibo en su tarjeta y su caso de estudio, **con sus colores de marca** (naranja `#F5A25A` + `#1F1F1F`), dentro de un contenedor propio para que no compita con el rojo del sitio.
- Cuando termines, borra `assets-inbox/` excepto este archivo de prompt.

## 2. Datos personales

- Ubicación: **Sabaneta, Antioquia, Colombia** (no Envigado). Corrige en todo el sitio, metadatos y JSON-LD.
- Inglés: **B1** (en mejora activa). Español nativo.
- Contacto: `mauro.celis620@gmail.com` · GitHub `https://github.com/Mauro620` · LinkedIn `https://www.linkedin.com/in/mauricio-correa-celis-bb57b7253`.
- Situación actual: **freelance** y abierto a roles de Data Engineer (Colombia o remoto).
- Educación: Ingeniería de Sistemas, Institución Universitaria de Envigado, **noveno semestre** (2022 – 2027). Nombre exacto del programa: `TODO: confirmar` ("Sistemas y Computación" según CV vs "Sistemas e Informática"). Técnico en Programación de Software, SENA (2021). AWS Academy Cloud Computing / Arquitectura en AWS (en curso).

## 3. Experiencia (colección `experience`)

Toma las viñetas de los CVs; resume a 2–3 por entrada en el sitio.

| Empresa | Cargo | Periodo | Etapa |
|---|---|---|---|
| Freelance | Backend & Data Engineer | 2026-11 – actual | Datos |
| Big John (Big Denim S.A.S) | Ingeniero de Software (Fullstack / Datos) | 2026-03 – 2026-10 | Datos — **falta en el contenido actual, agrégalo** |
| Kibo | Fundador y CEO | `TODO: inicio` – actual | Backend y producto |
| Paymi S.A.S | Desarrollador principal (único desarrollador) | 2025-07 – 2025-12 | Backend y pagos |
| Alcaldía de Medellín | **Fullstack Developer (PHP / Laravel)** | 2025-03 – 2025-12 | Backend |
| Procex Software S.A.S | Especialista en Bases de Datos | 2024-11 – 2025-03 | Datos |
| Evertec (PlacetoPay) | Analista de Implementación | 2022-11 – 2023-05 | Pagos |

## 4. Proyectos

**Paymi** — 🟢 En producción desde **2025-11-30**. Rol: desarrollador principal y único. Repo **confidencial** (sin enlace; el caso se cuenta con arquitectura, decisiones y demo con datos ficticios). Métricas: ~**2.000 usuarios** y **+8.000** `TODO: confirmar si son créditos de libranza o transacciones`. Producto: plataforma web de créditos de libranza / libre inversión, PWA.
Stack: FastAPI (Python), PostgreSQL, React (PWA), Railway, Cloudinary, Resend.

**Kibo** — 🟢 En producción, **v1.9.0** (lanzada 2026-10-20). Rol: fundador y CEO. Repo privado. Métricas: **6 usuarios**, **70 agendas gestionadas automáticamente**, **~10 agendas rescatadas** (`TODO: definir "rescatada" en una frase`), **1 negocio usando reservas (en prueba)**.
Stack: monorepo · FastAPI · PostgreSQL + volumen dedicado para datos de WhatsApp · Evolution API (WhatsApp para negocios pequeños) · integración en curso con la API oficial de Meta · Next.js (app/CRM) · Astro (landings) · LLMs: `TODO: proveedor y modelo principal` + OpenAI (`TODO: confirmar modelo exacto`) · Cloudflare (frontends) · Railway (backend, base de datos, servicios).

**SentimentStream** (antes "Sentiment Streaming") — 🔵 Completo. Repo `https://github.com/Mauro620/SentimentsStream`. Pipeline Spark Structured Streaming (socket producer → PySpark → MongoDB) con capas raw/bronze/silver; modelo NLP en PySpark (tokenización, TF-IDF, Naive Bayes) con artefactos versionados; API Flask con API key hacia dashboards de Power BI; Clean Architecture, Docker Compose, Jenkins CI (ruff, black, pytest).

**SickPrediction — Clasificador de cáncer en histopatología** (renombra "Seek Predictions": slug `sick-prediction`, archivos ES/EN y todas las referencias) — 🔵 Completo. CNN (TensorFlow) entrenada con 25.000 imágenes histopatológicas de pulmón y colon (5 clases), app web con Gradio, alertas SMS con Twilio, todo en Docker. Repo: verifica cuál URL responde, `https://github.com/Mauro620/BigData-SickPrediction` o `https://github.com/Mauro620/BigData---SickPrediction`, y usa la correcta.

**Payments Data Pipeline** — 🟡 En progreso · Autoestudio. Pipeline batch sobre transacciones sintéticas: capa raw en S3 → PySpark → modelo dimensional en Redshift → capa de scoring de riesgo. Agregando ahora orquestación con Airflow e infraestructura con Terraform, con Docker y CI.

**Energía Colombia** — sin cambios (sigue con `TODO`).

## 5. Diagramas de arquitectura (SVG con tokens del sitio)

Crea un componente reutilizable `ArchitectureDiagram` (SVG inline, accesible con `<title>`/`<desc>`, legible en móvil) y úsalo en los casos de estudio. Estilo: nodos en `--surface` con borde `--border`, flujo principal en rojo, servicios externos con borde punteado, agrupaciones de hosting como contenedores con etiqueta en JetBrains Mono. Las líneas del flujo pueden dibujarse con el scroll (reutiliza la lógica de motion existente; respeta reduced-motion).

**Paymi (alto nivel por confidencialidad):**
```
Usuario (móvil / escritorio)
  → React PWA
  → FastAPI (API REST)
  → PostgreSQL
FastAPI → Cloudinary   (imágenes, firmas, documentos)  [externo]
FastAPI → Resend       (emails transaccionales)         [externo]
Contenedor "Railway": React PWA + FastAPI + PostgreSQL
```

**Kibo:**
```
Cliente final ↔ WhatsApp
  ↔ Evolution API  (activo)
  ↔ Meta WhatsApp Cloud API  (en integración → línea punteada)
  ↔ Backend FastAPI (monorepo)
       → PostgreSQL
       → Volumen de datos de WhatsApp
       → LLM principal (TODO proveedor)  [externo]
       → OpenAI (TODO modelo)            [externo]
Dueño del negocio → App / CRM Next.js (agenda y reservas) → Backend FastAPI
Visitante → Landings Astro
Contenedor "Cloudflare": Next.js + Astro
Contenedor "Railway": FastAPI + PostgreSQL + volumen + Evolution API (TODO confirmar que Evolution corre en Railway)
```

## 6. Stack / habilidades

Amplía la colección `skills` (y su esquema: categorías `language`, `data`, `database`, `backend`, `cloud-devops`, `ml`) y agrega un campo `level`: `daily` (uso a diario) | `projects` (usado en proyectos) | `exploring` (explorando). Se muestra como un badge discreto: es parte de la transparencia.

- language: Python (daily), SQL (daily), PHP (projects), JavaScript/TypeScript (projects)
- data: **Apache Spark / PySpark** (projects), **Apache Airflow** (exploring), Pandas (daily), NumPy (daily), dbt (exploring), Power BI (projects)
- database: PostgreSQL (daily), MySQL (projects), **MongoDB** (projects)
- backend: FastAPI (daily), Django (projects), Laravel (projects), **Node.js** (projects), Next.js (projects), React (projects)
- cloud-devops: **AWS** (projects), **Docker** (daily), **Kubernetes** (exploring), **Linux** (daily), Terraform (exploring), Railway (daily), Cloudflare (projects), GitHub Actions / Jenkins (projects)
- ml: scikit-learn (projects), TensorFlow (projects), NLP (projects)

Las tarjetas de habilidades se agrupan por categoría.

## 7. Tarjetas flotantes con profundidad (proyectos, habilidades, experiencia)

Quiero que las tarjetas parezcan **flotar sobre la pantalla**, con luz detrás que dé profundidad. Usa `emil-design-eng` + `animate` para las curvas, `choreograph` para el desfase entre tarjetas y `animation-performance` para validar. Extiende `GlowSurface` (o crea `FloatingCard` encima de él); no dupliques lógica.

1. **Flotación en reposo:** oscilación vertical sutil (±4–6 px) de 5–7 s, `ease-in-out`, con desfase por índice para que no se muevan al unísono. Solo `transform`. Se pausa cuando la tarjeta sale del viewport.
2. **Luz de fondo (halo):** un pseudo-elemento detrás de cada tarjeta con un gradiente radial rojo muy difuso (`--red-900` → transparente, blur grande). En reposo es tenue; en hover se intensifica y su centro sigue al cursor, reutilizando `--mx`/`--my`. Debe sentirse como una lámpara detrás de la tarjeta, no como un borde.
3. **Sombras en capas:** una sombra ambiental amplia y suave + una sombra de contacto más corta, con un leve tinte rojo. Al hacer hover la sombra crece y se aleja (la tarjeta "sube").
4. **Hover:** elevación (`translateY(-8px)` y `scale(1.02)`) + **inclinación 3D sutil** que sigue al cursor (máx. 5–6°, `perspective` ~1000px), con regreso suave al salir. Se mantiene el spotlight y el borde iluminado que ya existen.
5. **Parallax interno:** las capas internas (media/loop, título, badges) con `translateZ` distinto, para que al inclinarse se note la profundidad.
6. **Ambiente de sección:** detrás de las grillas, 2–3 manchas de luz roja/negra muy difusas que se desplazan lento con el scroll (parallax), más un grano sutil opcional, para dar sensación de espacio.
7. **Menú:** los ítems mantienen el glow y suman una leve elevación con su halo en hover/focus. **Sin** flotación en reposo.
8. **Accesibilidad y rendimiento:** solo `transform`/`opacity`/`filter` en el halo; `will-change` únicamente durante el hover; con `prefers-reduced-motion` no hay flotación, tilt ni parallax (solo cambio de sombra y borde); en táctil no hay tilt ni flotación (sombra estática + glow en `:active`); `:focus-visible` con el mismo nivel de iluminación que el hover. Nada de long tasks: el pointermove va con `requestAnimationFrame`.
9. **Gate:** `review-animations` sobre las tarjetas, `/impeccable critique` de una tarjeta de proyecto y una de habilidad, checker de taste en móvil/tablet/escritorio y Lighthouse móvil ≥ 90 en las cuatro categorías.

Que se sienta premium y con peso, no como un efecto de feria: si dudas entre más o menos movimiento, elige menos.

## 8. Sobre mí (base para el sitio, ES; traduce a EN)

> Construyo sistemas donde los datos son el centro: desde integraciones de pago hasta pipelines que convierten información dispersa en decisiones. Tengo casi 3 años de experiencia en software en producción, sobre todo en fintech: fui el desarrollador principal y único de Paymi, trabajé en integraciones de pasarela en Evertec (PlacetoPay) y administré bases de datos con millones de registros en Procex.
>
> Hoy me especializo en ingeniería y ciencia de datos: profundizo en Spark y Airflow, curso Arquitectura en AWS y construyo un pipeline de pagos de punta a punta como proyecto de autoestudio. También fundé Kibo, un bot de WhatsApp con app y CRM propio que automatiza agendas y reservas.
>
> Estudio noveno semestre de Ingeniería de Sistemas, vivo en Sabaneta y, fuera del código, me encuentras haciendo calistenia, jugando fútbol o de senderismo con mi perro.

## 9. Cierre

Actualiza `.claude/memory/STATE.md`, corre check/lint/test/build, commits por bloque (contenido · diagramas · tarjetas) y dame: lista de TODOs pendientes, puntajes de Lighthouse y capturas de las tarjetas en reposo y en hover. Detente ahí para revisar.
