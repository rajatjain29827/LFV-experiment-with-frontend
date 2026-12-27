"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { getCommunityBackdrop, type CommunityArt } from "@/lib/community-art";

function BackdropCard({
  art,
  side,
}: {
  art: CommunityArt;
  side: "left" | "right";
}) {
  return (
    <div
      className={`community-backdrop-card community-backdrop-card--${side}`}
    >
      <div
        className={`community-art-frame ${
          art.id === "lifting" ? "community-art-frame--title-left" : ""
        } relative aspect-[16/9] overflow-hidden rounded-[18px] bg-white`}
      >
        <Image
          src={art.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 27vw, (min-width: 640px) 38vw, 46vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

/**
 * Route-matched decorative art frames tucked behind the page edges,
 * layered over the static Zephyr wash in the root layout.
 * Purely decorative — hidden from assistive tech and never blocks clicks.
 */
export function PageBackdrop() {
  const pathname = usePathname();
  const { left, right, intensity } = getCommunityBackdrop(pathname);
  const soft = intensity === "soft";

  return (
    <div
      className={`community-backdrop ${soft ? "community-backdrop--soft" : ""}`}
      aria-hidden="true"
    >
      <BackdropCard art={left} side="left" />
      <BackdropCard art={right} side="right" />
    </div>
  );
}
