import type { HeroOptions, HeroScene } from "./hero-scene";

/*
  Creates the hero canvas inside `host` and returns a controller for it.
  The canvas is created here (not by React) because control of a canvas can be
  handed to a worker only once. Falls back to the main thread on old browsers.
*/
export async function mountHero(host: HTMLElement, opts: HeroOptions): Promise<HeroScene> {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "absolute inset-0 size-full";
  host.appendChild(canvas);

  if (typeof Worker !== "undefined" && "transferControlToOffscreen" in canvas) {
    const worker = new Worker(new URL("./hero-worker.ts", import.meta.url), { type: "module" });
    const offscreen = canvas.transferControlToOffscreen();
    worker.postMessage({ type: "init", canvas: offscreen, opts }, [offscreen]);
    const send = (type: keyof HeroScene, ...args: unknown[]) => worker.postMessage({ type, args });
    return {
      setPointer: (x, y) => send("setPointer", x, y),
      setScroll: (p) => send("setScroll", p),
      drag: (dx) => send("drag", dx),
      resize: (w, h) => send("resize", w, h),
      setActive: (on) => send("setActive", on),
      dispose: () => {
        worker.terminate();
        canvas.remove();
      },
    };
  }

  const { createHeroScene } = await import("./hero-scene");
  const scene = createHeroScene(canvas, opts);
  return {
    ...scene,
    dispose: () => {
      scene.dispose();
      canvas.remove();
    },
  };
}
