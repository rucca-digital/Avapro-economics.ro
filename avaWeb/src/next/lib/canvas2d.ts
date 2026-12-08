/*
  Tiny 3D-on-2D-canvas toolkit. Both hero graph and contact globe use it
  instead of three.js: a few hundred points and lines don't need WebGL, and
  dropping it removes ~550 kB of JavaScript and a GPU context on old phones.
*/

export type V3 = [number, number, number];

/** Rotation about X then Y then Z, written out (no matrices, no allocation). */
export function rotate(p: V3, rx: number, ry: number, rz: number, out: V3): V3 {
  let [x, y, z] = p;
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  y = y1;
  z = z1;
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x2 = x * cy + z * sy;
  const z2 = -x * sy + z * cy;
  x = x2;
  z = z2;
  const cz = Math.cos(rz), sz = Math.sin(rz);
  out[0] = x * cz - y * sz;
  out[1] = x * sz + y * cz;
  out[2] = z;
  return out;
}

/** Sizes the canvas backing store to its CSS box × a capped device pixel ratio. */
export function fitCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, maxDpr: number) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w, h };
}

/** A soft lime dot, rendered once and stamped with drawImage (far cheaper than shadowBlur). */
export function glowSprite(rgb = "198,244,50") {
  const c = typeof document === "undefined" ? new OffscreenCanvas(64, 64) : document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d") as CanvasRenderingContext2D;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb},0.85)`);
  grad.addColorStop(0.3, `rgba(${rgb},0.25)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

/** Old or low-memory phones get fewer pixels and a lower frame rate. */
export function isLowEnd() {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return (nav.deviceMemory ?? 8) <= 3 || (navigator.hardwareConcurrency ?? 8) <= 4;
}
