import { fitCanvas, glowSprite, isLowEnd, rotate, type V3 } from "./canvas2d";

/*
  A dotted globe with one lime pin at Craiova, on a plain 2D canvas.
  It rests with the pin facing the viewer and sways ±18° on a 10s loop.
  Phones: fewer dots, 30fps. Reduced motion: one still frame.
*/

export type GlobeScene = { resize: () => void; setActive: (on: boolean) => void; dispose: () => void };

const TAU = Math.PI * 2;

function toVec(lat: number, lon: number): V3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [-Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)];
}

export function createGlobeScene(
  canvas: HTMLCanvasElement,
  { lat, lon, mobile, reducedMotion }: { lat: number; lon: number; mobile: boolean; reducedMotion: boolean },
): GlobeScene {
  const ctx = canvas.getContext("2d")!;
  if (!ctx) throw new Error("no 2d context");
  const lowEnd = isLowEnd();

  const N = mobile || lowEnd ? 700 : 1400;
  const dots: V3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    dots.push([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r]);
  }
  const pin = toVec(lat, lon);
  // Turn about Y to bring the pin to the front, then tip about X so it sits a little above centre.
  const baseY = Math.atan2(-pin[0], pin[2]);
  const baseX = Math.asin(pin[1]) - 0.2;
  const turn = (p: V3, ry: number, rx: number) => rotate(rotate(p, 0, ry, 0, tmp), rx, 0, 0, tmp);
  const glow = glowSprite();
  const tmp: V3 = [0, 0, 0];

  let W = 1, H = 1;
  function resize() {
    const s = fitCanvas(canvas, ctx, lowEnd ? 1 : mobile ? 1.5 : 2);
    W = s.w || 1;
    H = s.h || 1;
    if (reducedMotion) draw(0);
  }

  function draw(t: number) {
    const ry = baseY + Math.sin((t * TAU) / 10) * 0.32;
    const rx = baseX;
    const R = Math.min(W, H) * 0.36;
    const cx = W / 2, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    // Dots: front hemisphere bright, back faint. Two batched fills.
    for (const front of [false, true]) {
      ctx.beginPath();
      for (const d of dots) {
        turn(d, ry, rx);
        if (tmp[2] > 0 !== front) continue;
        const x = cx + tmp[0] * R, y = cy - tmp[1] * R;
        const s = front ? 0.6 + tmp[2] * 0.8 : 0.6;
        ctx.moveTo(x + s, y);
        ctx.arc(x, y, s, 0, TAU);
      }
      ctx.fillStyle = front ? "rgba(156,160,173,0.75)" : "rgba(156,160,173,0.16)";
      ctx.fill();
    }

    // Pin.
    turn(pin, ry, rx);
    const x = cx + tmp[0] * R, y = cy - tmp[1] * R;
    const stem = R * 0.22;
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(glow, x - R * 0.2, y - R * 0.2, R * 0.4, R * 0.4);
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = "#c6f432";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - stem);
    ctx.stroke();
    ctx.fillStyle = "#c6f432";
    ctx.beginPath();
    ctx.arc(x, y - stem, 5, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, TAU);
    ctx.fill();
  }

  let raf = 0, t = 0, last = 0;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    t += last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    draw(t);
  }
  const run = (on: boolean) => {
    if (reducedMotion || on === raf > 0) return;
    last = 0;
    if (on) raf = requestAnimationFrame(frame);
    else {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  resize();
  run(true);

  return {
    resize,
    setActive(on) {
      run(on);
    },
    dispose() {
      run(false);
    },
  };
}
