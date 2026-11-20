# STATE — estado vivo (máx. 40 líneas)
_Actualizado: 2026-11-20_

## Objetivo actual
- Portafolio de Mauricio Correa (Data Engineer). Spec completa: `.claude/memory/BRIEF.md` (leer antes de seguir).

## En qué vamos
- Fases 0–2 commiteadas. Fase 3 hecha SIN commit: home completo es/en (ui-builder), GlowSurface+motion (motion-engineer), i18n 97 claves+Seo+MDX en (content-wiring). check/lint/test/build verdes.
- Lighthouse móvil (es/en): perf 99, a11y 100, BP 96, SEO 100, LCP 1.8s, CLS 0.
- Subagentes en paralelo chocan si uno depende de archivos del otro: lanzar con contratos cerrados (funcionó).

## Siguiente paso
1. Commit Fase 3 (esperando OK).
2. Fase 4: plantilla caso de estudio `/proyectos/[slug]` (+en/) y 3 destacados.
3. Verificar en navegador: motion (contador muestra 0+ sin scroll), hero canvas, menú móvil.

## Pendientes
- Confirmar: rol/fechas Alcaldía; nombre Seek vs Sick Predictions; status/rol de Sentiment, Seek y Energía (puestos como placeholder).

## Trampas conocidas
- Hook de impeccable corre binario en cada Edit/Write (latencia).
- Nunca inventar métricas/fechas/clientes: usar `TODO:` visible.
