/* Runs the hero graph off the main thread, on an OffscreenCanvas. */
import { createHeroScene, type HeroOptions, type HeroScene } from "./hero-scene";

type Msg = { type: "init"; canvas: OffscreenCanvas; opts: HeroOptions } | { type: Exclude<keyof HeroScene, never>; args: number[] | boolean[] };

let scene: HeroScene | null = null;

self.onmessage = (e: MessageEvent<Msg>) => {
  const m = e.data;
  if (m.type === "init") scene = createHeroScene(m.canvas, m.opts);
  else (scene?.[m.type] as ((...a: unknown[]) => void) | undefined)?.(...m.args);
};
