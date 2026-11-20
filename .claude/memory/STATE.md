# STATE — estado vivo (máx. 40 líneas)
_Actualizado: 2026-11-20_

## Objetivo actual
- Portafolio de Mauricio Correa (Data Engineer). Spec completa: `.claude/memory/BRIEF.md` (leer antes de seguir).

## En qué vamos
- Fases 0–3 commiteadas. Fase 4 hecha SIN commit: CaseStudyLayout + rutas /proyectos/[slug] y /en/proyectos/[slug] (6+6), claves `case.*`, renderProjectBody en infrastructure. check/lint/test/build verdes (14 páginas).
- Lighthouse móvil: home perf 99/a11y 100/BP 96/SEO 100 (LCP 1.8s, CLS 0); caso paymi 98/100/100/100.
- Usuario probará sin contenido y luego entregará el contenido real (repos, videos, métricas, CV).

## Siguiente paso
1. Commit Fase 4 (esperando OK).
2. Fase 5 QA (design-reviewer + qa-runner) tras probar el usuario; o esperar contenido real primero.
3. Verificar en navegador: motion (contador 0+ sin scroll, hero canvas vacío en captura), menú móvil.

## Pendientes
- Confirmar: rol/fechas Alcaldía; nombre Seek vs Sick Predictions; status/rol de Sentiment, Seek y Energía (puestos como placeholder).

## Trampas conocidas
- Hook de impeccable corre binario en cada Edit/Write (latencia).
- Nunca inventar métricas/fechas/clientes: usar `TODO:` visible.
