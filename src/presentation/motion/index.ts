import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initAmbient } from './ambient';
import { initFloatCards } from './floatCards';
import { initPipelineCanvas } from './pipelineCanvas';

let started = false;

const els = <T extends HTMLElement>(name: string) =>
  Array.from(document.querySelectorAll<T>(`[data-motion="${name}"]`));

function initLenis(): void {
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Scroll-spy sin GSAP: un IntersectionObserver, cero layout reads por scroll.
function initScrollSpy(): void {
  const sections = document.querySelectorAll<HTMLElement>('[data-section]');
  if (!sections.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting || !e.target.id) continue;
        document.querySelectorAll('a[href^="#"]').forEach((a) => {
          if (a.getAttribute('href') === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}

function initCounters(reduce: boolean): void {
  for (const el of els('counter')) {
    const to = Number(el.dataset.countTo);
    if (!Number.isFinite(to)) continue;
    const suffix = el.dataset.countSuffix ?? '';
    const set = (v: number) => (el.textContent = `${Math.round(v).toLocaleString('es')}${suffix}`);
    if (reduce) {
      set(to);
      continue;
    }
    const state = { v: 0 };
    set(0);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        gsap.to(state, { v: to, duration: 1.4, ease: 'power3.out', onUpdate: () => set(state.v) }),
    });
  }
}

function initTimelineLines(): void {
  for (const el of els('timeline-line')) {
    gsap.set(el, { scaleY: 0, transformOrigin: 'top' });
    gsap.to(el, {
      scaleY: 1,
      ease: 'none',
      // el padre: el propio elemento cambia su caja al escalar
      scrollTrigger: { trigger: el.parentElement ?? el, start: 'top 70%', end: 'bottom 60%', scrub: true },
    });
  }
}

function initAiFlows(): void {
  for (const root of els('ai-flow')) {
    const steps = root.querySelectorAll('[data-step]');
    if (!steps.length) continue;
    gsap.set(steps, { opacity: 0.15, y: 14 });
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 60%', scrub: true } })
      .to(steps, { opacity: 1, y: 0, ease: 'power2.out', stagger: 1, duration: 1 });
  }
}

// Diagramas SVG: las aristas [data-flow] se dibujan con el scroll (stroke-dashoffset; SVG pequeño, aceptable).
function initDiagramFlows(): void {
  for (const svg of els<HTMLElement>('diagram-flow')) {
    const edges = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-flow]')).filter(
      (e) => typeof e.getTotalLength === 'function' && e.getTotalLength() > 0,
    );
    if (!edges.length) continue;
    for (const e of edges) {
      const len = e.getTotalLength();
      e.style.strokeDasharray = `${len}`;
      e.style.strokeDashoffset = `${len}`;
    }
    gsap
      .timeline({ scrollTrigger: { trigger: svg, start: 'top 70%', end: 'bottom 80%', scrub: true } })
      .to(edges, { strokeDashoffset: 0, ease: 'none', stagger: 1, duration: 1 });
  }
}

export function initMotion(): void {
  if (started || typeof window === 'undefined') return;
  started = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  gsap.registerPlugin(ScrollTrigger);
  if (!reduce) initLenis();
  initScrollSpy();
  initCounters(reduce);
  // Hero.astro marca un <div>, no un <canvas>: sin este guard getContext lanzaba y cortaba el resto de initMotion.
  for (const c of els('hero-pipeline')) if (c instanceof HTMLCanvasElement) initPipelineCanvas(c, reduce);
  if (!reduce) {
    initTimelineLines();
    initAiFlows();
    initDiagramFlows();
    initAmbient();
    initFloatCards();
  }
}
