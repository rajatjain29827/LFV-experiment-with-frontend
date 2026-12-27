import Image from "next/image";
import { COMMUNITY_ART, type CommunityArtId } from "@/lib/community-art";

const GALLERY_TILES: CommunityArtId[] = [
  "lifting",
  "bridges",
  "shared-strength",
  "every-hand",
];

export function CommunityArtGallery() {
  const feature = COMMUNITY_ART.together;

  return (
    <div className="rounded-[28px] border border-[#bae6fd]/80 bg-[#f8fbff]/75 p-4 shadow-[0_12px_40px_rgba(15,42,67,0.06)] backdrop-blur-xs sm:p-6">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#bae6fd] bg-white px-3 py-1 text-xs font-bold text-[#075985]">
            Built together, illustrated
          </span>
          <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#0f2a43] sm:text-3xl">
            Every hand adds a piece.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#335577]">
            These illustrations capture the spirit of a community build: passing
            a brick, sharing a book, watering a sapling, pulling together. Every
            drive on Light For Volunteer is a chance to add your own hand to
            the picture.
          </p>
          <p className="mt-4 text-[11px] leading-relaxed text-[#5a7b9d]">
            Illustrative artwork by Light For Volunteer — not photographs of
            specific drives or people.
          </p>
        </div>

        <figure>
          <div className="rounded-2xl border border-[#bae6fd] bg-white p-2 shadow-[0_10px_30px_rgba(15,42,67,0.08)]">
            <div className="community-art-frame relative aspect-[16/9] overflow-hidden rounded-xl bg-white">
              <Image
                src={feature.src}
                alt={feature.alt}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <figcaption className="mt-2.5 px-1 text-xs leading-relaxed text-[#5a7b9d]">
            <span className="font-bold text-[#0f2a43]">{feature.title}</span>{" "}
            — {feature.caption}
          </figcaption>
        </figure>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {GALLERY_TILES.map((id) => {
          const art = COMMUNITY_ART[id];

          return (
            <figure
              key={art.id}
              className="flex h-full flex-col rounded-2xl border border-[#bae6fd]/80 bg-white p-2 shadow-[0_6px_20px_rgba(15,42,67,0.05)]"
            >
              <div
                className={`community-art-frame ${
                  art.id === "lifting" ? "community-art-frame--title-left" : ""
                } relative aspect-[16/9] overflow-hidden rounded-xl bg-white`}
              >
                <Image
                  src={art.src}
                  alt={art.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 px-1 pb-1">
                <p className="text-[11px] font-bold leading-snug text-[#0f2a43] sm:text-xs">
                  {art.title}
                </p>
                <p className="mt-0.5 hidden text-[11px] leading-snug text-[#5a7b9d] sm:block">
                  {art.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
