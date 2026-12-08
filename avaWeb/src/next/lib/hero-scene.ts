import { glowSprite, rotate, type V3 } from "./canvas2d";

/*
  The hero: a graph, and the optimal path through it.

  A cloud of nodes joined to their nearest neighbours. Every 9 seconds two
  far-apart nodes are picked, the shortest path between them is computed
  (Dijkstra, the first algorithm most of us learned for olympiads), and it is
  drawn in lime, node by node. It holds, fades, and a new pair is chosen.

  Drawn on a plain 2D canvas with a hand-rolled perspective projection: no
  WebGL, no three.js. Usually runs inside a worker (hero-worker.ts) so it never
  competes with scrolling or taps; low-end devices use dpr 1. Reduced motion draws one finished path and stops.
*/

export type HeroScene = {
  setPointer: (x: number, y: number) => void;
  setScroll: (p: number) => void;
  drag: (dxPixels: number) => void;
  resize: (width: number, height: number) => void;
  setActive: (on: boolean) => void;
  dispose: () => void;
};

export type HeroOptions = { mobile: boolean; reducedMotion: boolean; lowEnd: boolean; width: number; height: number; dpr: number };

const TAU = Math.PI * 2;
const RX = 2.5;
const RY = 1.45;
const RZ = 1.4;
const CYCLE = 9;
const DRAW_START = 0.5;
const DRAW_END = 3.3;
const FADE_START = 7;
const FADE_END = 8.2;
const FOV = (32 * Math.PI) / 180;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export function createHeroScene(canvas: HTMLCanvasElement | OffscreenCanvas, opts: HeroOptions): HeroScene {
  const { mobile, reducedMotion, lowEnd } = opts;
  const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
  if (!ctx) throw new Error("no 2d context");
  const dpr = Math.min(opts.dpr, lowEnd ? 1 : mobile ? 1.5 : 2);

  // ---- graph (deterministic) ----
  const rand = mulberry32(7);
  const count = mobile ? 34 : 52;
  const minDist = mobile ? 0.62 : 0.52;
  const pts: V3[] = [];
  const dist3 = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (let tries = 0; pts.length < count && tries < 6000; tries++) {
    const x = rand() * 2 - 1;
    const y = rand() * 2 - 1;
    const z = rand() * 2 - 1;
    if (x * x + y * y + z * z > 1) continue;
    const p: V3 = [x * RX, y * RY, z * RZ];
    if (pts.every((q) => dist3(q, p) > minDist)) pts.push(p);
  }
  const n = pts.length;

  const adj: { to: number; w: number }[][] = pts.map(() => []);
  const edges: [number, number][] = [];
  const seen = new Set<number>();
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: dist3(p, q) }))
      .filter((e) => e.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);
    for (const { j, d } of near) {
      const key = Math.min(i, j) * 1000 + Math.max(i, j);
      if (seen.has(key)) continue;
      seen.add(key);
      adj[i].push({ to: j, w: d });
      adj[j].push({ to: i, w: d });
      edges.push([i, j]);
    }
  });

  function dijkstra(src: number) {
    const dist = new Array<number>(n).fill(Infinity);
    const prev = new Array<number>(n).fill(-1);
    const hops = new Array<number>(n).fill(0);
    const done = new Array<boolean>(n).fill(false);
    dist[src] = 0;
    for (let k = 0; k < n; k++) {
      let u = -1;
      for (let i = 0; i < n; i++) if (!done[i] && (u < 0 || dist[i] < dist[u])) u = i;
      if (u < 0 || dist[u] === Infinity) break;
      done[u] = true;
      for (const { to, w } of adj[u])
        if (dist[u] + w < dist[to]) {
          dist[to] = dist[u] + w;
          prev[to] = u;
          hops[to] = hops[u] + 1;
        }
    }
    return { prev, hops };
  }

  let lastSrc = -1;
  function pickPath(): number[] {
    for (let attempt = 0; attempt < 20; attempt++) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const from = pts.map((_, i) => i).filter((i) => pts[i][0] * side > RX * 0.25 && i !== lastSrc);
      const src = from[Math.floor(Math.random() * from.length)] ?? 0;
      const { prev, hops } = dijkstra(src);
      const far = pts
        .map((_, i) => i)
        .filter((i) => hops[i] >= 4 && pts[i][0] * side < -RX * 0.15)
        .sort((a, b) => hops[b] - hops[a]);
      if (!far.length) continue;
      const dst = far[Math.floor(Math.random() * Math.min(4, far.length))];
      const out = [dst];
      while (out[out.length - 1] !== src) out.push(prev[out[out.length - 1]]);
      lastSrc = src;
      return out.reverse();
    }
    return [0, adj[0][0]?.to ?? 0];
  }

  let path: number[] = [];
  let pathPos = new Map<number, number>();
  const lit = new Float32Array(n);
  function newCycle() {
    path = pickPath();
    pathPos = new Map(path.map((node, k) => [node, k]));
  }

  // ---- projection buffers, reused every frame ----
  const sx = new Float32Array(n);
  const sy = new Float32Array(n);
  const sz = new Float32Array(n); // 1 = front, 0 = back
  const ss = new Float32Array(n); // perspective scale
  const tmp: V3 = [0, 0, 0];
  const glow = glowSprite();

  let W = 1;
  let H = 1;
  let camZ = 8;
  let focal = 1;
  function resize(width: number, height: number) {
    W = width || 1;
    H = height || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const tan = Math.tan(FOV / 2);
    camZ = Math.max((RY + 0.3) / tan, (RX * 0.92) / (tan * (W / H)));
    focal = H / 2 / tan;
    draw(reducedMotion ? 5 : cycleT, 0);
  }

  // ---- motion state ----
  let px = 0;
  let py = 0;
  let spx = 0;
  let spy = 0;
  let scroll = 0;
  let sScroll = 0;
  let spin = 0.6;
  let spinVel = 0;
  let cycleT = 0;

  function draw(c: number, dt: number) {
    const rx = 0.18 - spy * 0.12;
    const ry = spin + spx * 0.18;
    const rz = sScroll * 0.25;
    const lift = sScroll * 0.8;
    const k0 = focal / camZ;
    for (let i = 0; i < n; i++) {
      rotate(pts[i], rx, ry, rz, tmp);
      const k = focal / (camZ - tmp[2]);
      sx[i] = W / 2 + tmp[0] * k;
      sy[i] = H / 2 - (tmp[1] + lift) * k;
      ss[i] = k / k0;
      sz[i] = clamp01((tmp[2] + RX) / (2 * RX));
    }

    const drawn = easeInOut(clamp01((c - DRAW_START) / (DRAW_END - DRAW_START)));
    const fade = 1 - clamp01((c - FADE_START) / (FADE_END - FADE_START));
    const segs = path.length - 1;
    const shown = drawn * segs;
    const reached = Math.min(segs, Math.floor(shown));

    ctx.clearRect(0, 0, W, H);

    // Edges in three depth buckets: one stroke call each.
    ctx.lineWidth = 1;
    for (let b = 0; b < 3; b++) {
      ctx.beginPath();
      for (const [a, e] of edges) {
        if (Math.min(2, Math.floor(((sz[a] + sz[e]) / 2) * 3)) !== b) continue;
        ctx.moveTo(sx[a], sy[a]);
        ctx.lineTo(sx[e], sy[e]);
      }
      ctx.strokeStyle = `rgba(156,160,173,${0.06 + b * 0.07})`;
      ctx.stroke();
    }

    // Nodes.
    const ease = dt > 0 ? 1 - Math.pow(0.0005, dt) : 1;
    for (let i = 0; i < n; i++) {
      const k = pathPos.get(i);
      let target = 0;
      if (k != null) {
        if (k === 0) target = fade * clamp01(c / DRAW_START);
        else if (k === segs) target = (drawn >= 1 ? 1 : 0.45) * fade * clamp01(c / DRAW_START);
        else target = k <= reached && drawn > 0 ? fade : 0;
      }
      lit[i] += (target - lit[i]) * ease;
      const end = k === 0 || k === segs;
      const r = 2.2 * ss[i] * (1 + lit[i] * (end ? 1.4 : 0.6));
      const a = 0.25 + sz[i] * 0.6;
      ctx.fillStyle = lit[i] > 0.02 ? `rgba(198,244,50,${Math.max(a, lit[i])})` : `rgba(120,125,140,${a})`;
      ctx.beginPath();
      ctx.arc(sx[i], sy[i], r, 0, TAU);
      ctx.fill();
    }

    // The path, drawn up to the moving head.
    if (segs > 0 && drawn > 0 && fade > 0) {
      ctx.globalAlpha = fade;
      ctx.strokeStyle = "#c6f432";
      ctx.lineWidth = mobile ? 2.25 : 2.75;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(sx[path[0]], sy[path[0]]);
      for (let k = 1; k <= reached; k++) ctx.lineTo(sx[path[k]], sy[path[k]]);
      let hx = sx[path[reached]];
      let hy = sy[path[reached]];
      if (reached < segs) {
        const f = shown - reached;
        const a = path[reached];
        const b = path[reached + 1];
        hx = sx[a] + (sx[b] - sx[a]) * f;
        hy = sy[a] + (sy[b] - sy[a]) * f;
        ctx.lineTo(hx, hy);
      }
      ctx.stroke();

      // Glows: start, end (bright once reached), and the moving head.
      ctx.globalCompositeOperation = "lighter";
      const G = Math.min(W, H) * 0.11;
      const stamp = (x: number, y: number, size: number, alpha: number) => {
        if (alpha <= 0.01) return;
        ctx.globalAlpha = alpha;
        ctx.drawImage(glow, x - size / 2, y - size / 2, size, size);
      };
      stamp(sx[path[0]], sy[path[0]], G, 0.8 * fade);
      stamp(sx[path[segs]], sy[path[segs]], G, (drawn >= 1 ? 0.9 : 0.3) * fade);
      if (drawn < 1) stamp(hx, hy, G * 0.8, 1);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }
  }

  // ---- loop ----
  let raf = 0;
  let last = 0;

  // The loop only exists while the graph is on screen.
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const step = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;

    cycleT += step;
    if (cycleT >= CYCLE) {
      cycleT -= CYCLE;
      newCycle();
    }
    spinVel *= Math.pow(0.04, step);
    spin += step * (TAU / 70) + spinVel * step;
    const pe = 1 - Math.pow(0.02, step);
    spx += (px - spx) * pe;
    spy += (py - spy) * pe;
    sScroll += (scroll - sScroll) * (1 - Math.pow(0.01, step));
    draw(cycleT, step);
  }

  const run = (on: boolean) => {
    if (reducedMotion || on === raf > 0) return;
    if (on) {
      last = 0;
      raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  newCycle();
  resize(opts.width, opts.height);
  run(true);

  return {
    setPointer(x, y) {
      px = Math.max(-1, Math.min(1, x));
      py = Math.max(-1, Math.min(1, y));
    },
    setScroll(p) {
      scroll = clamp01(p);
    },
    drag(dx) {
      if (reducedMotion) return;
      spinVel = Math.max(-5, Math.min(5, spinVel + dx * 0.015));
    },
    resize,
    setActive(on) {
      run(on);
    },
    dispose() {
      run(false);
    },
  };
}
