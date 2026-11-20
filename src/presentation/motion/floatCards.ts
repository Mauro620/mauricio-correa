// Flotación en reposo: el movimiento vive en glow.css (translate, compositor). Aquí solo el desfase y la pausa fuera de pantalla.
export function initFloatCards(): void {
  const cards = document.querySelectorAll<HTMLElement>('[data-float]');
  if (!cards.length) return;
  // Solo ratón y sin reduced-motion: en táctil/reduced el CSS no anima y no hace falta observar nada.
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle('is-away', !e.isIntersecting);
    },
    { rootMargin: '120px' },
  );
  cards.forEach((el, i) => {
    // secuencia de razón áurea: desfase y periodo no uniformes, sin que vecinas coincidan ni parezca un patrón
    const f = (i * 0.618034) % 1;
    const half = 2.6 + f * 0.8; // medio ciclo 2.6-3.4s → ciclo 5.2-6.8s
    el.style.animationDuration = `${half.toFixed(2)}s`;
    el.style.animationDelay = `${(-((i * 0.381966) % 1) * half * 2).toFixed(2)}s`;
    io.observe(el);
  });
}
