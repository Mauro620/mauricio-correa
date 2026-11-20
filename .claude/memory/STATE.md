# STATE — estado vivo (máx. 40 líneas)
_Actualizado: 2026-11-20_

## Objetivo actual
- Portafolio de Mauricio Correa (Data Engineer). Spec completa: `.claude/memory/BRIEF.md` (leer antes de seguir).

## En qué vamos
- Fase 1 aprobada (PRODUCT.md, DESIGN.md). Fase 2 hecha sin commit: domain/application/infrastructure, Zod en content.config.ts, MDX es (6 proyectos, 5 experiencias), skills JSON, ARCHITECTURE.md. check/lint/test(3)/build verdes.
- Astro 5.18 + @astrojs/mdx ^4. Tests: node:test con type-stripping (`npm test`, solo domain/rules).
- Lighthouse: `npx lighthouse@12` + CHROME_PATH=/usr/bin/google-chrome.

## Siguiente paso
1. Commit Fases 0–2 (esperando OK).
2. Fase 3 en paralelo: ui-builder, motion-engineer, content-wiring (i18n en/es, MDX en `en/`).

## Pendientes
- Confirmar: rol/fechas Alcaldía; nombre Seek vs Sick Predictions; status/rol de Sentiment, Seek y Energía (puestos como placeholder).

## Trampas conocidas
- Hook de impeccable corre binario en cada Edit/Write (latencia).
- Nunca inventar métricas/fechas/clientes: usar `TODO:` visible.
