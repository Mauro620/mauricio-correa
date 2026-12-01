# STATE — estado vivo (máx. 40 líneas)
_Actualizado: 2026-12-01_

## Objetivo actual
- Portafolio de Mauricio Correa (Data Engineer). Spec: `.claude/memory/BRIEF.md`. Meta: listo para producción, corto, priorizando contacto.

## En qué vamos
- Reestructura (sin commit): home = Hero · Cifras · Proyectos (grilla única) · Habilidades · Trayectoria · Sobre mí · Contacto.
- Eliminados: secciones IA, Big Data, En construcción, Bases de datos (→ Skills.astro). Campos `aiUsage` y `stage` fuera del schema.
- Trayectoria plana por recencia (`sortByRecent`, con test). IA solo se menciona en el intro de Habilidades.
- Casos de estudio: plantilla Problema / Solución / Resultado, con "Lo que falló" solo si es real. Contenido sacado de los repos en ~/Projects.
- Nuevo proyecto ECS Fargate CI/CD (featuredOrder 4). Campo `repo` opcional → botón GitHub en tarjeta y caso.
- Proyectos sin video muestran portada neutra con el título (ya no "TODO").

## Pendientes (preguntas al usuario)
- Paymi: ¿libranza o adelanto de nómina? Endpoints de carga masiva con auth de admin comentada (riesgo de seguridad en paymiBack).
- Repo ECS privado: ¿hacerlo público para el botón? payment-data-pipeline: `ingestion/` sin commit (el repo enlazado se ve vacío).
- SickPrediction: métricas reales. Freelance: logros. Alcaldía: rol. Imagen OG 1200x630.
- Después: Fase 5 QA y Fase 6 polish.

## Trampas conocidas
- Nunca inventar métricas: SentimentStream accuracy 1.0 = fuga (30 textos únicos), se presenta como lección.
- Conteos de tests/migraciones de Paymi/Kibo salen de grep (aproximados, redondeados hacia abajo).
- El pane del navegador no tiene WebGL (error de THREE en consola, no es bug).
