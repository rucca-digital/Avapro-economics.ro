import bulkShot from "@/assets/work/declaratii-bulk.webp";
import bulkSm from "@/assets/work/declaratii-bulk-sm.webp";
import adminSm from "@/assets/work/feast-admin-sm.webp";
import businessSm from "@/assets/work/feast-business-sm.webp";
import ftcSm from "@/assets/work/ftc-scorer-sm.webp";
import businessShot from "@/assets/work/feast-business.webp";
import ftcShot from "@/assets/work/ftc-scorer.webp";

import type { Dict } from "../i18n";

/*
  Project visuals, shared by the desktop gallery, the mobile carousel and the
  project dialog. Every visual is a 9px-tall chrome bar plus a 16:10 frame.
  Swap the drawn ones (voice agent, Erasmus) for real screenshots when you
  have them (see src/next/README.md).
*/

export type Project = Dict["work"]["projects"][number];

export function Chrome({ url }: { url: string }) {
  return (
    <div className="flex h-9 items-center gap-3 border-b border-white/5 bg-raise px-4">
      <span className="flex gap-1.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
      </span>
      <span className="mx-auto truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[10px] text-fog">{url}</span>
    </div>
  );
}

const img = "aspect-[16/10] w-full object-cover";
/* Phones download the 640px file; larger screens and the dialog get the full one. */
const SIZES = "(max-width: 1023px) 82vw, 540px";

export function CardFront({ id }: { id: string }) {
  switch (id) {
    case "feast":
      return (
        <div className="relative">
          <Chrome url="business.feastapp.ro" />
          <img src={businessShot} srcSet={`${businessSm} 640w, ${businessShot} 1200w`} sizes={SIZES} alt="Feast Business website" width={1200} height={750} className={img} loading="lazy" decoding="async" />
          <img
            src={adminSm}
            alt="Feast Admin sign-in"
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="absolute right-4 bottom-4 w-[38%] rounded-lg border border-white/15 shadow-2xl"
          />
        </div>
      );
    case "bulk":
      return (
        <div>
          <Chrome url="Depunere declarații ANAF" />
          <img
            src={bulkShot}
            srcSet={`${bulkSm} 640w, ${bulkShot} 1115w`}
            sizes={SIZES}
            alt="Declarații Bulk: a list of D112 declarations with their filing status"
            width={1115}
            height={657}
            className={`${img} object-left-top`}
            loading="lazy"
            decoding="async"
          />
        </div>
      );
    case "voice":
      return <VoiceMock />;
    case "ftc":
      return (
        <div>
          <Chrome url="play.google.com · FTC Scorer Pro" />
          <div className="grid aspect-[16/10] place-items-center bg-[radial-gradient(80%_80%_at_50%_30%,#1c5a1c,#0a160c)] p-6">
            <img src={ftcShot} srcSet={`${ftcSm} 640w, ${ftcShot} 840w`} sizes={SIZES} alt="FTC Scorer Pro screens on Google Play" width={840} height={296} className="w-full rounded-lg shadow-2xl" loading="lazy" decoding="async" />
          </div>
        </div>
      );
    default:
      return <ErasmusMock />;
  }
}

/* The voice agent's call dashboard, drawn. Static: nothing loops on a card. */
const WAVE = [6, 14, 22, 12, 30, 18, 38, 26, 44, 20, 34, 16, 28, 40, 22, 12, 32, 24, 14, 8, 18, 26, 12, 6];

function VoiceMock() {
  return (
    <div role="img" aria-label="Voice agent dashboard with a live call, illustration">
      <Chrome url="voice-agent · live calls" />
      <div className="grid aspect-[16/10] grid-cols-[34%_1fr] bg-[#0c0f16]">
        <div className="space-y-2 border-r border-white/5 p-4">
          <span className="mb-4 block h-2 w-16 rounded bg-white/25" />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`flex items-center gap-2 rounded-md px-2 py-2 ${i === 0 ? "bg-white/[0.06]" : ""}`}>
              <span className={`grid size-5 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-signal" : "bg-white/10"}`} />
              <span className="flex-1 space-y-1">
                <span className="block h-1.5 w-3/4 rounded bg-white/25" />
                <span className="block h-1 w-1/2 rounded bg-white/10" />
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col p-5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_#c6f432]" />
            <span className="font-mono text-[10px] tracking-wider text-signal uppercase">Live · 02:14</span>
            <span className="ml-auto h-1.5 w-12 rounded bg-white/15" />
          </div>
          <div className="mt-4 flex h-14 items-center gap-[3px]" aria-hidden>
            {WAVE.map((h, i) => (
              <span key={i} className={`w-full rounded-full ${i < 15 ? "bg-signal/80" : "bg-white/15"}`} style={{ height: h }} />
            ))}
          </div>
          <div className="mt-auto space-y-2">
            <div className="w-[70%] rounded-xl rounded-bl-sm bg-white/[0.06] p-2.5">
              <span className="block h-1.5 w-full rounded bg-white/25" />
              <span className="mt-1.5 block h-1.5 w-2/3 rounded bg-white/15" />
            </div>
            <div className="ml-auto w-[62%] rounded-xl rounded-br-sm bg-[#4b5cff]/30 p-2.5">
              <span className="block h-1.5 w-full rounded bg-white/30" />
              <span className="mt-1.5 block h-1.5 w-1/2 rounded bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* The Erasmus platform, drawn. Replace with a real screenshot when available. */
function ErasmusMock() {
  return (
    <div role="img" aria-label="Erasmus platform interface, illustration">
      <Chrome url="erasmus · Colegiul Național „Frații Buzești”" />
      <div className="grid aspect-[16/10] grid-cols-[30%_1fr] bg-[#0d1020]">
        <div className="space-y-3 border-r border-white/5 p-5">
          <div className="mb-6 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-md bg-[#2b4fff] text-[11px] font-bold text-white">E+</span>
            <span className="h-2 w-16 rounded bg-white/20" />
          </div>
          {[70, 55, 80, 45].map((w, i) => (
            <div key={i} className={`flex items-center gap-2 rounded-md px-2 py-2 ${i === 0 ? "bg-white/[0.06]" : ""}`}>
              <span className={`size-2 rounded-full ${i === 0 ? "bg-signal" : "bg-white/20"}`} />
              <span className="h-1.5 rounded bg-white/20" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
        <div className="p-6">
          <div className="mb-5 flex gap-2">
            {[1, 2, 3, 4].map((s) => (
              <span key={s} className={`h-1 flex-1 rounded-full ${s <= 2 ? "bg-signal" : "bg-white/10"}`} />
            ))}
          </div>
          <span className="mb-4 block h-3 w-1/2 rounded bg-white/30" />
          <div className="grid grid-cols-2 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-lg border border-white/10 p-3">
                <span className="mb-2 block h-1.5 w-1/3 rounded bg-white/20" />
                <span className="block h-2.5 w-3/4 rounded bg-white/10" />
              </div>
            ))}
          </div>
          <span className="mt-4 ml-auto block h-8 w-28 rounded-full bg-[#2b4fff]" />
        </div>
      </div>
    </div>
  );
}
