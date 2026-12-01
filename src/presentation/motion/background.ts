import { gsap } from 'gsap';

// Cada masa recorre el viewport durante todo el scroll (ScrollTrigger ya registrado en initMotion).
// Usa `translate` (propiedad aparte) para no pisar el `transform` de la animación de deriva en CSS.
const PATHS: Record<string, { x: [number, number]; y: [number, number] }> = {
  a: { x: [0, 55], y: [0, 70] },
  b: { x: [0, -50], y: [0, -60] },
  c: { x: [-25, 30], y: [-35, 40] },
};

export function initBackground(): void {
  for (const [key, p] of Object.entries(PATHS)) {
    const orb = document.querySelector<HTMLElement>(`[data-orb="${key}"]`);
    if (!orb) continue;
    gsap.fromTo(
      orb,
      { xPercent: 0, yPercent: 0, translate: `${p.x[0]}vw ${p.y[0]}vh` },
      {
        translate: `${p.x[1]}vw ${p.y[1]}vh`,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
      },
    );
  }
}
