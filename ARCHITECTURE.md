# Arquitectura

Clean Architecture proporcional. Regla de dependencias: `presentation → application → domain`; `infrastructure` implementa los puertos de `application`. `domain` no importa Astro, GSAP ni `fs`.

| Capa | Ruta | Contiene |
|---|---|---|
| domain | `src/domain/` | entidades, value objects, reglas puras (con tests en `rules/rules.test.ts`) |
| application | `src/application/` | puertos (`ports/`) y casos de uso (`use-cases/`) |
| infrastructure | `src/infrastructure/` | repositorios sobre Content Collections |
| presentation | `src/presentation/`, `src/pages/` | componentes, secciones, layouts, motion (Fase 3) |
| contenido | `src/content/` | solo datos (MDX/JSON), validados con Zod en `src/content.config.ts` |

Los puertos existen solo donde la fuente puede cambiar: `ProjectRepository`, `ExperienceRepository`, `SkillRepository`. `MediaProvider` y analítica se añaden cuando haya consumidor real.

## Agregar un proyecto

1. Crear `src/content/projects/es/<slug>.mdx` (y `en/<slug>.mdx` para la versión en inglés) con el frontmatter del schema.
2. Colocar assets en `public/media/`.
3. Nada más: los repositorios y la página `/proyectos/<slug>` lo recogen por el id `<locale>/<slug>`.

## Comandos

`npm run dev` · `npm run build` · `npm run check` · `npm run lint` · `npm test`
