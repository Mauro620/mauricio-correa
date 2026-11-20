# Design

Borrador de Fase 1 derivado de `.claude/memory/BRIEF.md` §5. Se regenera con `/impeccable document` cuando exista código. Contraste AA por verificar tras `critique`.

## Mundo visual

Oscuro, negro y rojo. Rojo = acento, máx. ~10% de la superficie visible. Estética de ingeniería de datos: precisa, sobria, con monoespaciada para todo lo técnico.

## Tokens (variables CSS en `src/presentation/styles/tokens.css`)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0A0A0A` | fondo |
| `--surface` | `#121212` | tarjetas |
| `--surface-2` | `#1A1A1A` | superficies elevadas |
| `--border` | `#262626` | bordes |
| `--text` | `#F5F5F5` | texto |
| `--text-muted` | `#A3A3A3` | texto secundario |
| `--red-500` | `#E5172F` | acento |
| `--red-400` | `#FF3B4E` | brillo / hover |
| `--red-900` | `#5C0A14` | glow profundo |
| `--success` | `#22C55E` | En producción |
| `--info` | `#3B82F6` | Completo |
| `--warning` | `#F59E0B` | En progreso |

## Tipografía (autoalojada, `font-display: swap`)

- **Clash Display** 500–600: titulares y hero.
- **Geist Sans** 400–600: cuerpo, UI, navegación.
- **JetBrains Mono**: métricas, stack, badges, código/SQL, etiquetas del pipeline.

## Regla de glow (`GlowSurface`, único componente/utilidad)

- Aplica a tarjetas de proyectos, habilidades, experiencia e ítems del menú.
- Spotlight: gradiente radial rojo que sigue al cursor (`--mx`/`--my` vía `pointermove` + rAF) y borde que se ilumina cerca del cursor.
- Solo bajo `@media (hover: hover) and (pointer: fine)`; en táctil, equivalente en `:active`.
- `:focus-visible` con el mismo nivel de efecto que el hover.
- `prefers-reduced-motion`: sin seguimiento; solo cambio de borde/color.

## Motion con significado

- Hero: partículas/"transacciones" recorriendo el pipeline raw → bronze → silver → gold.
- Sección IA: el flujo se dibuja paso a paso con el scroll.
- Trayectoria: línea de tiempo que se traza sola.
- Métricas: contadores al entrar en viewport.
- Solo propiedades compuestas; sin long tasks; respeta `prefers-reduced-motion`.

## Badges

🟢 En producción (`--success`) · 🔵 Completo (`--info`) · 🟡 En progreso (`--warning`), más rol: Desarrollador principal, Fundador/CEO, Autoestudio.
