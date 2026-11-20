const STAGES = ['raw', 'bronze', 'silver', 'gold'] as const;
const MAX_DPR = 1.5;

type Particle = { p: number; lane: number; speed: number };

const css = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

export function initPipelineCanvas(canvas: HTMLCanvasElement, reduce: boolean): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const muted = css('--text-muted', '#A3A3A3');
  const border = css('--border', '#262626');
  const red = css('--red-500', '#E5172F');
  const bright = css('--red-400', '#FF3B4E');

  let w = 0;
  let h = 0;
  let running = false;
  let visible = false;
  let last = 0;
  let particles: Particle[] = [];

  const seed = (n: number) =>
    Array.from({ length: n }, (_, i) => ({
      p: Math.random(),
      lane: i % 3,
      speed: 0.045 + Math.random() * 0.05,
    }));

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const colW = w / STAGES.length;
    ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'top';
    STAGES.forEach((s, i) => {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.strokeRect(i * colW + 4.5, 20.5, colW - 9, h - 25);
      ctx.fillStyle = i === STAGES.length - 1 ? bright : muted;
      ctx.fillText(s, i * colW + 10, 4);
    });
    const laneH = (h - 25) / 3;
    for (const q of particles) {
      const x = q.p * w;
      const y = 20 + laneH * (q.lane + 0.5);
      const stage = Math.min(STAGES.length - 1, Math.floor(q.p * STAGES.length));
      // "limpieza": la partícula pasa de gris a rojo conforme avanza
      ctx.globalAlpha = 0.35 + 0.65 * (stage / (STAGES.length - 1));
      ctx.fillStyle = stage === STAGES.length - 1 ? bright : stage === 0 ? muted : red;
      ctx.beginPath();
      ctx.arc(x, y, stage === STAGES.length - 1 ? 3 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const tick = (now: number) => {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (const q of particles) {
      q.p += q.speed * dt;
      if (q.p > 1) q.p = 0;
    }
    draw();
    requestAnimationFrame(tick);
  };

  const sync = () => {
    const should = visible && !document.hidden && !reduce;
    if (should && !running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(tick);
    } else if (!should) running = false;
  };

  new ResizeObserver(([entry]) => {
    const dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
    w = entry.contentRect.width;
    h = entry.contentRect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = seed(Math.max(18, Math.min(60, Math.round(w / 20))));
    draw();
  }).observe(canvas);

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
}
