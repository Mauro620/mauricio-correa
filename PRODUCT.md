# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 + TypeScript strict, Tailwind CSS v4, GSAP/ScrollTrigger + Lenis, Content Collections (MDX). Definido por el usuario en `.claude/memory/BRIEF.md` §4. Deploy objetivo Vercel o Cloudflare Pages (sin decidir).

## Users

Dos audiencias con el mismo peso:
- Reclutadores y tech leads que evalúan a Mauricio para un puesto de Data Engineer (local en Colombia y remoto).
- Clientes freelance que evalúan si contratarlo para trabajo de datos o backend.
Ambos llegan a validar credibilidad rápido: ¿ha construido cosas reales y puede probarlo?

## Product Purpose

Portafolio personal de Mauricio Correa (Medellín/Envigado, Colombia; español nativo, inglés B2). Backend 3+ años (Python, FastAPI, Django, PostgreSQL) con experiencia real en pagos, en transición a Data Engineer. Éxito: conseguir empleo como Data Engineer y clientes freelance, con credibilidad basada en pruebas (videos, repos, diagramas) y transparencia total sobre el estado real de cada proyecto y el uso de IA.

## Positioning

Data Engineer con experiencia real en sistemas de pagos, que declara con honestidad el estado de cada proyecto (en producción, completo, en progreso) y cuánto de cada uno fue asistido por IA. Un candidato genérico no puede copiar esa combinación de dominio de pagos y transparencia verificable.

## Operating Context

- Home de scroll con menú fijo, anclas y scroll-spy; plantilla única de caso de estudio en `/proyectos/[slug]`.
- Bilingüe: español por defecto (`/`), inglés en `/en/`.
- Contenido en MDX (proyectos, experiencia); agregar un proyecto = un `.mdx` + assets.
- CV descargable en español e inglés (`public/cv/`).
- Analítica (Umami o Plausible) detrás de variable de entorno.

## Capabilities and Constraints

- Experiencia: Evertec — Place to Pay (Payment Integrations Analyst, nov 2022 – may 2023) · Procex Software (Database Specialist, nov 2024 – mar 2025) · Paymi (desarrollador principal y único) · Kibo (fundador y CEO) · Alcaldía (rol y fechas por confirmar: TODO).
- Formación: Ing. de Sistemas y Computación (IUE, en curso) · Técnico en Programación de Software (SENA, 2021) · Certificación AWS (en curso).
- Proyectos: Paymi (en producción), Datos de Energía en Colombia, Kibo (en producción), Sentiment Streaming, Seek/Sick Predictions (nombre por confirmar), Payments Data Pipeline (en progreso, autoestudio).
- Estados: En producción · Completo · En progreso. Roles: Desarrollador principal, Fundador/CEO, Autoestudio.
- Uso de IA por proyecto (declarado por el usuario):
  - Hechos principalmente por Mauricio: Evertec, Procex, parte de Paymi.
  - Asistidos por agentes de IA, con diseño, arquitectura, seguridad y métricas definidos por Mauricio: Kibo, Datos de Energía en Colombia, Sick/Seek Predictions, Sentiment Streaming.
  - Alcaldía: sin agentes, solo IA como consulta tipo Stack Overflow personalizado.
- Presupuesto: LCP < 2.5 s, CLS < 0.1, Lighthouse ≥ 90 en las 4 categorías (móvil).
- Nunca inventar métricas, fechas, clientes ni testimonios: `TODO:` visible.

## Brand Commitments

Paleta oscura negro y rojo vinculante (BRIEF §5; rojo como acento, ~10% de superficie). Tipografías: Clash Display, Geist Sans, JetBrains Mono. Hover con brillo dinámico (spotlight) obligatorio en tarjetas y menú. Textos del sitio en español/inglés profesional natural.

## Evidence on Hand

Existe material real (repos, videos, métricas, diagramas) pero aún no está ordenado ni entregado. Hasta recibirlo, todo va como `TODO:` visible con asset de marcador identificado. No fabricar ninguno.

## Product Principles

1. Prueba antes que adjetivos: cada afirmación apunta a un repo, video, diagrama o métrica real.
2. Estado y autoría honestos: badge de estado y nota de uso de IA en cada proyecto.
3. Pagos como diferenciador, datos como destino: el dominio de pagos sostiene la transición a Data Engineer.
4. Un solo camino claro para cada audiencia: ver proyectos/CV (empleo) y contactar (freelance).
5. Mostrar criterio de ingeniería (decisiones, trade-offs, qué falló), no solo resultados.

## Accessibility & Inclusion

Contraste AA mínimo, `:focus-visible` equivalente al hover, `prefers-reduced-motion` respetado, interacción táctil sin depender de hover, navegación por teclado completa.
