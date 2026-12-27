import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function AnnouncementBar() {
  return (
    <section aria-label="Announcement" className="bg-[#0f2a43] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-2 text-center text-[11px] sm:text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <Sparkles className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
          Many hands, one community.
        </span>
        <span className="hidden text-sky-200/80 md:inline">
          2026 Social Impact Drives are live.
        </span>
        <Link
          href="/opportunities"
          className="inline-flex items-center gap-1 font-semibold text-sky-200 underline decoration-sky-400/50 underline-offset-4 transition-colors hover:text-white"
        >
          Find your place
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
