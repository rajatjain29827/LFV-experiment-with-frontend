import type { CSSProperties } from "react";
import { Award, CalendarDays, ShieldCheck, Users } from "lucide-react";

export function HeroFloatingCards() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] hidden 2xl:block"
      aria-hidden="true"
    >
      <div className="relative mx-auto h-full max-w-[1560px]">
        {/* Top left — verified partner */}
        <div
          className="animate-float-soft absolute left-4 top-24 w-[220px] rounded-2xl border border-white/90 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,42,67,0.14)] ring-1 ring-[#bae6fd]/70 backdrop-blur-md"
          style={{ "--float-rotate": "-3deg", animationDelay: "-1.2s" } as CSSProperties}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#0f2a43]">Verified NGO</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#335577]">
                Every build is checked before it goes live.
              </p>
            </div>
          </div>
        </div>

        {/* Top right — verified certificate */}
        <div
          className="animate-float-soft absolute right-4 top-28 w-[222px] rounded-2xl border border-white/90 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,42,67,0.14)] ring-1 ring-[#bae6fd]/70 backdrop-blur-md"
          style={{ "--float-rotate": "3deg", animationDelay: "-3.4s" } as CSSProperties}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#bae6fd] bg-[#e0f2fe] text-[#0369a1]">
              <Award className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#0f2a43]">Certificate unlocked</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#335577]">
                24 verified hours, documented for life.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom left — sample community build progress */}
        <div
          className="animate-float-soft absolute bottom-24 left-4 w-[236px] rounded-2xl border border-white/90 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,42,67,0.14)] ring-1 ring-[#bae6fd]/70 backdrop-blur-md"
          style={{ "--float-rotate": "2deg", animationDelay: "-5s" } as CSSProperties}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#0369a1]">
              Sample community build
            </span>
            <Users className="h-3.5 w-3.5 shrink-0 text-[#0369a1]" />
          </div>
          <p className="mt-2 text-xs font-bold text-[#0f2a43]">
            Neighbourhood learning centre
          </p>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#e0f2fe]">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#0369a1] to-[#38bdf8]" />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-[#335577]">
            <span>18 hands on board</span>
            <span className="font-bold text-[#0369a1]">6 more to go</span>
          </div>
        </div>

        {/* Bottom right — weekend build */}
        <div
          className="animate-float-soft absolute bottom-28 right-4 w-[220px] rounded-2xl border border-white/90 bg-white/90 p-4 shadow-[0_18px_50px_rgba(15,42,67,0.14)] ring-1 ring-[#bae6fd]/70 backdrop-blur-md"
          style={{ "--float-rotate": "-2deg", animationDelay: "-6.5s" } as CSSProperties}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#bae6fd] bg-[#e0f2fe] text-[#0369a1]">
              <CalendarDays className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#0f2a43]">Weekend build</p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#335577]">
                Saturday, 10:00 AM · hands welcome
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
