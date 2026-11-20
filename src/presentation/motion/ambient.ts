import { gsap } from 'gsap';

// Parallax lento de las manchas de luz de cada sección. Requiere ScrollTrigger ya registrado (initMotion).
export function initAmbient(): void {
  for (const wrap of document.querySelectorAll<HTMLElement>('[data-motion="ambient"]')) {
    const section = wrap.parentElement ?? wrap;
    wrap.querySelectorAll<HTMLElement>('[data-amb]').forEach((blob) => {
      const span = Number(blob.dataset.amb);
      if (!Number.isFinite(span)) return;
      gsap.fromTo(
        blob,
        { yPercent: -span / 2 },
        {
          yPercent: span / 2,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });
  }
}
