import {
  AdditiveBlending,
  BufferAttribute,
  CanvasTexture,
  GridHelper,
  LineBasicMaterial,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';

export interface RibbonItem {
  label: string;
  tldr: string;
  accent: string;
  poster?: string;
}

const FOV = 53.4;
const CAM_Z = 41.18;
const CARD_ASPECT = 1.6;
const HEIGHT_FRAC = 0.42;
const AUTO_PX_PER_S = 36; // avance automático; se pausa con foco de teclado y en reduced motion
const SMOOTH = 2.5; // más bajo = desplazamiento más lento
const GAP_PX = 20;
const RADIUS_PX = 20;
const MAX_DPR = 1.5;
const TEX_W = 1280;
const TEX_H = TEX_W / CARD_ASPECT;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// Superficie compartida (misma fórmula en el vertex shader).
function surface(xFlat: number, y: number, halfW: number): [number, number] {
  const x = -xFlat; // espejo: la curva se concentra a la izquierda
  const q = (x / halfW) * 1.15 - 0.2;
  const g = Math.exp(-q * q);
  const shape = Math.sin(Math.PI * q) * g;
  const dShape = (Math.PI * Math.cos(Math.PI * q) - 2 * q * Math.sin(Math.PI * q)) * g;
  const a = (-0.16 * dShape) / Math.PI;
  const ny = y * Math.cos(a);
  let nz = y * Math.sin(a) - halfW * 0.2 * shape;
  const s = clamp(x / halfW, -1, 1);
  nz += -0.12 * halfW * s * (1.5 - 0.5 * s * s);
  return [ny, nz];
}

const SURFACE_GLSL = /* glsl */ `
  float shapeQ(float x, float halfW) { return (x / halfW) * 1.15 - 0.2; }
  float dShapeAt(float q) {
    float g = exp(-q * q);
    return (3.14159265 * cos(3.14159265 * q) - 2.0 * q * sin(3.14159265 * q)) * g;
  }
`;

const VERT = /* glsl */ `
  uniform float uCx;
  uniform float uHalfW;
  varying vec2 vUv;
  varying float vX;
  varying float vZ;
  ${SURFACE_GLSL}
  void main() {
    float x = position.x + uCx;
    float y = position.y;
    float xm = -x;
    float q = shapeQ(xm, uHalfW);
    float g = exp(-q * q);
    float shape = sin(3.14159265 * q) * g;
    float a = -0.16 * dShapeAt(q) / 3.14159265;
    float ny = y * cos(a);
    float nz = y * sin(a) - uHalfW * 0.2 * shape;
    float s = clamp(xm / uHalfW, -1.0, 1.0);
    nz += -0.12 * uHalfW * s * (1.5 - 0.5 * s * s);
    vUv = uv;
    vX = xm;
    vZ = nz;
    gl_Position = projectionMatrix * viewMatrix * vec4(x, ny, nz, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uSize;
  uniform float uRadius;
  uniform float uHalfW;
  varying vec2 vUv;
  varying float vX;
  varying float vZ;
  ${SURFACE_GLSL}
  void main() {
    vec2 p = (vUv - 0.5) * uSize;
    vec2 d = abs(p) - (uSize * 0.5 - vec2(uRadius));
    float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - uRadius;
    float aa = max(fwidth(sd), 1e-5);
    float alpha = 1.0 - smoothstep(-aa, aa, sd);
    if (alpha < 0.003) discard;

    float depthAmp = uHalfW * 0.2;
    float q = shapeQ(vX, uHalfW);
    float dzdx = -depthAmp * dShapeAt(q) * (1.15 / uHalfW);
    float sx = clamp(vX / uHalfW, -1.0, 1.0);
    if (abs(vX / uHalfW) < 1.0) dzdx += -0.12 * 1.5 * (1.0 - sx * sx);
    vec3 n = normalize(vec3(dzdx, 0.0, 1.0)); // dz/dx = -dz/dxm (espejo)
    vec3 L = normalize(vec3(-0.4, 0.5, 1.0));
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));

    vec3 col = texture2D(uMap, vUv).rgb;
    col *= 0.88 + 0.12 * max(dot(n, L), 0.0);
    col += vec3(pow(max(dot(n, H), 0.0), 48.0) * 0.35);
    float depthT = smoothstep(0.35, 1.0, clamp(-vZ / (depthAmp * 1.2), 0.0, 1.0));
    col = mix(col, vec3(0.059), depthT * 0.8);

    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxW && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[.,;:\s]+$/, '')}…`;
  }
  return lines;
}

function paintCard(item: RibbonItem, img: HTMLImageElement | null, font: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  if (img) {
    const s = Math.max(TEX_W / img.naturalWidth, TEX_H / img.naturalHeight);
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    ctx.drawImage(img, (TEX_W - w) / 2, (TEX_H - h) / 2, w, h);
  } else {
    ctx.fillStyle = '#0d0d10';
    ctx.fillRect(0, 0, TEX_W, TEX_H);
    const glow = ctx.createRadialGradient(TEX_W * 0.8, TEX_H * 0.18, 0, TEX_W * 0.8, TEX_H * 0.18, TEX_W * 0.7);
    glow.addColorStop(0, `${item.accent}88`);
    glow.addColorStop(1, `${item.accent}00`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, TEX_W, TEX_H);
    ctx.fillStyle = `${item.accent}55`;
    for (let x = 48; x < TEX_W; x += 48) for (let y = 48; y < TEX_H; y += 48) ctx.fillRect(x, y, 3, 3);
    if (item.tldr) {
      ctx.fillStyle = '#E8E8EA';
      ctx.font = `500 50px ${font}`;
      ctx.textBaseline = 'alphabetic';
      wrapText(ctx, item.tldr, TEX_W - 200, 4).forEach((l, i) => ctx.fillText(l, 64, 210 + i * 66));
    }
  }

  const grad = ctx.createLinearGradient(0, TEX_H * 0.6, 0, TEX_H);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.72)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  ctx.fillStyle = '#fff';
  ctx.font = `600 54px ${font}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(item.label, 56, TEX_H - 56);

  // Flecha de esquina
  const ax = TEX_W - 96;
  const ay = 96;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(ax - 22, ay + 22);
  ctx.lineTo(ax + 22, ay - 22);
  ctx.moveTo(ax - 6, ay - 22);
  ctx.lineTo(ax + 22, ay - 22);
  ctx.lineTo(ax + 22, ay + 6);
  ctx.stroke();
  return c;
}

async function loadImage(src?: string): Promise<HTMLImageElement | null> {
  if (!src) return null;
  const img = new Image();
  img.src = src;
  try {
    await img.decode();
    return img;
  } catch {
    return null; // asset ausente: se usa la portada generada
  }
}

export function initRibbon(
  root: HTMLElement,
  items: RibbonItem[],
  reduce: boolean,
): () => void {
  const canvas = root.querySelector('canvas');
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[data-ribbon-item]'));
  const n = items.length;
  if (!canvas || links.length !== n || !n) return () => {};

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    root.dataset.fallback = 'true';
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 2000);
  camera.position.z = CAM_Z;

  const grid = new GridHelper(400, 80, 0x2b2b2b, 0x1b1b1b);
  const gridMat = grid.material as LineBasicMaterial;
  gridMat.transparent = true;
  gridMat.blending = AdditiveBlending;
  gridMat.depthWrite = false;
  grid.renderOrder = -1;
  {
    const pos = grid.geometry.getAttribute('position');
    const col = grid.geometry.getAttribute('color') as BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const fade = 1 - clamp(Math.hypot(pos.getX(i), pos.getZ(i)) / 200, 0, 1);
      col.setXYZ(i, col.getX(i) * fade, col.getY(i) * fade, col.getZ(i) * fade);
    }
  }
  scene.add(grid);

  const meshes: Mesh<PlaneGeometry, ShaderMaterial>[] = [];
  const textures: CanvasTexture[] = [];

  let W = 0;
  let H = 0;
  let halfH = 1;
  let halfW = 1;
  let wpp = 1;
  let cardW = 1;
  let cardH = 1;
  let step = 1;
  let total = 1;
  let target = 0;
  let current = 0;
  let raf = 0;
  let last = 0;
  let visible = true;
  let disposed = false;
  let ready = false;
  let suppressClick = false;
  let suppressTimer = 0;
  let shownIndex = -1;
  const v = new Vector3();

  const wrap = (x: number) => ((((x + total / 2) % total) + total) % total) - total / 2;
  const selected = () => (((Math.round(target / step) % n) + n) % n);
  const active = () => ready && visible && !document.hidden;

  function layout(): void {
    const w0 = root.clientWidth;
    const h0 = root.clientHeight;
    if (!w0 || !h0) return;
    const oldStep = step;
    W = w0;
    H = h0;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    halfH = Math.tan((FOV / 2) * (Math.PI / 180)) * CAM_Z;
    halfW = halfH * camera.aspect;
    wpp = (2 * halfH) / H;
    cardH = HEIGHT_FRAC * 2 * halfH;
    cardW = cardH * CARD_ASPECT;
    const maxW = 0.88 * 2 * halfW;
    if (cardW > maxW) {
      cardW = maxW;
      cardH = cardW / CARD_ASPECT;
    }
    step = cardW + GAP_PX * wpp;
    total = step * n;
    target *= step / oldStep;
    current *= step / oldStep;
    grid.position.y = -cardH / 2 - 0.1 * halfH;
    for (const m of meshes) {
      m.geometry.dispose();
      m.geometry = new PlaneGeometry(cardW, cardH, 64, 40);
      m.material.uniforms.uSize.value.set(cardW, cardH);
      m.material.uniforms.uRadius.value = RADIUS_PX * wpp;
      m.material.uniforms.uHalfW.value = halfW;
    }
  }

  function updateHits(): void {
    for (let i = 0; i < n; i++) {
      const cx = wrap(i * step - current);
      const a = links[i];
      if (Math.abs(cx) > halfW + cardW) {
        a.style.display = 'none';
        continue;
      }
      let x0 = Infinity;
      let y0 = Infinity;
      let x1 = -Infinity;
      let y1 = -Infinity;
      for (const sx of [-0.5, 0, 0.5])
        for (const sy of [-0.5, 0, 0.5]) {
          const fx = cx + sx * cardW;
          const [ny, nz] = surface(fx, sy * cardH, halfW);
          v.set(fx, ny, nz).project(camera);
          const px = (v.x * 0.5 + 0.5) * W;
          const py = (-v.y * 0.5 + 0.5) * H;
          x0 = Math.min(x0, px);
          x1 = Math.max(x1, px);
          y0 = Math.min(y0, py);
          y1 = Math.max(y1, py);
        }
      a.style.display = '';
      a.style.left = `${x0}px`;
      a.style.top = `${y0}px`;
      a.style.width = `${x1 - x0}px`;
      a.style.height = `${y1 - y0}px`;
    }
    const sel = selected();
    if (sel !== shownIndex) {
      shownIndex = sel;
      links.forEach((a, i) => a.setAttribute('tabindex', i === sel ? '0' : '-1'));
    }
  }

  function render(): void {
    if (!W) return;
    meshes.forEach((m, i) => {
      const cx = wrap(i * step - current);
      m.material.uniforms.uCx.value = cx;
      m.visible = Math.abs(cx) < halfW + cardW;
    });
    renderer.render(scene, camera);
    updateHits();
  }

  function frame(now: number): void {
    raf = 0;
    if (!active()) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (autoOn() && !dragging) target += AUTO_PX_PER_S * wpp * dt;
    if (reduce) current = target;
    else current += (target - current) * (1 - Math.exp(-SMOOTH * dt));
    if (Math.abs(target - current) < step * 1e-4) current = target;
    render();
    if (current !== target || dragging || autoOn()) raf = requestAnimationFrame(frame);
  }

  function kick(): void {
    if (raf || !active()) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function select(i: number): void {
    const k = Math.round((target / step - i) / n) * n + i;
    target = k * step;
    kick();
  }

  // --- Interacción ---
  let dragging = false;
  let paused = false;
  const autoOn = () => !reduce && !paused;
  let pid = -1;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastDelta = 0;
  let lastT = 0;

  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey) return;
    const d = e.shiftKey ? e.deltaY : e.deltaX;
    // Solo gesto horizontal: el scroll vertical sigue siendo el de la página.
    if (!e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    const mult = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? H : 1;
    target += d * mult * 0.8 * wpp;
    kick();
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || pid !== -1) return;
    pid = e.pointerId;
    startX = lastX = e.clientX;
    startY = e.clientY;
    lastDelta = 0;
    dragging = false;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    if (!dragging) {
      const dx = e.clientX - startX;
      if (Math.abs(dx) <= 6 || Math.abs(dx) < Math.abs(e.clientY - startY)) return;
      dragging = true;
      root.setPointerCapture(pid);
      lastX = e.clientX;
      lastT = e.timeStamp;
      kick();
    }
    lastDelta = e.clientX - lastX;
    lastX = e.clientX;
    lastT = e.timeStamp;
    target -= lastDelta * wpp;
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    if (dragging) {
      if (e.timeStamp - lastT < 100) target -= lastDelta * 3 * wpp;
      suppressClick = true;
      clearTimeout(suppressTimer);
      suppressTimer = window.setTimeout(() => (suppressClick = false), 60);
      kick();
    }
    dragging = false;
    pid = -1;
  };
  const onKey = (e: KeyboardEvent) => {
    let idx: number;
    if (e.key === 'ArrowRight') idx = selected() + 1;
    else if (e.key === 'ArrowLeft') idx = selected() - 1;
    else if (e.key === 'Home') idx = 0;
    else return;
    e.preventDefault();
    select(idx);
    links[((idx % n) + n) % n].focus({ preventScroll: true });
  };
  const clickHandlers = links.map((a, i) => {
    const h = (e: MouseEvent) => {
      // e.detail === 0: activación por teclado, nunca se suprime.
      if (suppressClick && e.detail !== 0) {
        e.preventDefault();
        return;
      }
      if (i !== selected()) {
        e.preventDefault();
        select(i);
      }
    };
    a.addEventListener('click', h);
    return h;
  });

  root.addEventListener('wheel', onWheel, { passive: false });
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerup', onUp);
  root.addEventListener('pointercancel', onUp);
  root.addEventListener('keydown', onKey);
  // Solo el foco de teclado pausa: el hover o el foco por click dejaban la cinta parada.
  const pause = (e: FocusEvent) => {
    paused = (e.target as HTMLElement).matches(':focus-visible');
  };
  const resume = () => {
    paused = false;
    kick();
  };
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', resume);

  const ro = new ResizeObserver(() => {
    layout();
    render();
  });
  ro.observe(root);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      render();
      kick();
    }
  });
  io.observe(root);
  const onVis = () => {
    if (!document.hidden) {
      render();
      kick();
    }
  };
  document.addEventListener('visibilitychange', onVis);

  // --- Texturas ---
  const fontFamily =
    getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || 'sans-serif';
  void (async () => {
    await document.fonts.ready;
    const images = await Promise.all(items.map((it) => loadImage(it.poster)));
    if (disposed) return;
    items.forEach((it, i) => {
      const tex = new CanvasTexture(paintCard(it, images[i], fontFamily));
      tex.colorSpace = SRGBColorSpace;
      tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      textures.push(tex);
      const mat = new ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        uniforms: {
          uMap: { value: tex },
          uCx: { value: 0 },
          uHalfW: { value: 1 },
          uSize: { value: new Vector2(1, 1) },
          uRadius: { value: 0 },
        },
      });
      const mesh = new Mesh(new PlaneGeometry(1, 1, 64, 40), mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      meshes.push(mesh);
    });
    ready = true;
    root.dataset.ready = 'true';
    layout();
    render();
    kick();
  })();

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    clearTimeout(suppressTimer);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    root.removeEventListener('wheel', onWheel);
    root.removeEventListener('pointerdown', onDown);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerup', onUp);
    root.removeEventListener('pointercancel', onUp);
    root.removeEventListener('keydown', onKey);
    root.removeEventListener('focusin', pause);
    root.removeEventListener('focusout', resume);
    links.forEach((a, i) => a.removeEventListener('click', clickHandlers[i]));
    for (const m of meshes) {
      m.geometry.dispose();
      m.material.dispose();
    }
    textures.forEach((t) => t.dispose());
    grid.geometry.dispose();
    gridMat.dispose();
    renderer.dispose();
  };
}
