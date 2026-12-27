export type CommunityArtId =
  | "together"
  | "lending-hand"
  | "lifting"
  | "bridges"
  | "shared-strength"
  | "growing-hope"
  | "sharing-knowledge"
  | "every-hand";

export type CommunityArt = {
  id: CommunityArtId;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
};

export const COMMUNITY_ART: Record<CommunityArtId, CommunityArt> = {
  together: {
    id: "together",
    src: "/images/community-builds/together-we-build.jpg",
    width: 1280,
    height: 720,
    title: "Together We Build",
    caption: "Brick by brick, side by side — everyone carries a piece.",
    alt: "Illustration of volunteers passing bricks, carrying a beam and building steps together.",
  },
  "lending-hand": {
    id: "lending-hand",
    src: "/images/community-builds/lending-a-hand.jpg",
    width: 1280,
    height: 720,
    title: "Lending a Hand, Together",
    caption: "A circle of hands keeps the light — and hope — alive.",
    alt: "Illustration of a circle of volunteers holding hands around a flame and a growing plant.",
  },
  lifting: {
    id: "lifting",
    src: "/images/community-builds/lifting-each-other.jpg",
    width: 1280,
    height: 720,
    title: "Lifting Each Other Up",
    caption: "Some climb; some reach back. That is how a community rises.",
    alt: "Illustration of volunteers helping one another climb steps toward a glowing star-shaped light.",
  },
  bridges: {
    id: "bridges",
    src: "/images/community-builds/building-bridges.jpg",
    width: 1280,
    height: 720,
    title: "Building Bridges",
    caption: "Every pair of hands becomes part of the bridge.",
    alt: "Illustration of volunteers forming a human bridge between two cliffs, carrying books, a lantern and school supplies.",
  },
  "shared-strength": {
    id: "shared-strength",
    src: "/images/community-builds/shared-strength.jpg",
    width: 1280,
    height: 720,
    title: "Shared Strength",
    caption: "Many hands pulling one rope can move the world.",
    alt: "Illustration of a long line of volunteers pulling a rope together to lift a globe.",
  },
  "growing-hope": {
    id: "growing-hope",
    src: "/images/community-builds/growing-hope.jpg",
    width: 1280,
    height: 720,
    title: "Growing Hope",
    caption: "One bucket at a time, a shared garden becomes a shared future.",
    alt: "Illustration of volunteers passing buckets of water to tend a large leafy tree.",
  },
  "sharing-knowledge": {
    id: "sharing-knowledge",
    src: "/images/community-builds/sharing-knowledge.jpg",
    width: 1280,
    height: 720,
    title: "Sharing Knowledge",
    caption: "A book passed on is a light that never dims.",
    alt: "Illustration of volunteers passing books and lanterns up steps toward a large glowing open book.",
  },
  "every-hand": {
    id: "every-hand",
    src: "/images/community-builds/every-hand-completes.jpg",
    width: 1280,
    height: 720,
    title: "Every Hand Completes the Picture",
    caption: "No single hand builds a heart — every hand adds a piece.",
    alt: "Illustration of volunteers lifting puzzle pieces into a large blue heart.",
  },
};

export type BackdropIntensity = "default" | "soft";

export type BackdropSelection = {
  left: CommunityArt;
  right: CommunityArt;
  intensity: BackdropIntensity;
};

function isUnder(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * Every route gets a pair of themed illustrations for the page-edge backdrop.
 * Dense workspaces and legal pages use the softer intensity so content stays
 * the focus.
 */
export function getCommunityBackdrop(pathname: string | null): BackdropSelection {
  const clean = (pathname || "/").split(/[?#]/)[0] || "/";
  const pick = (
    left: CommunityArtId,
    right: CommunityArtId,
    intensity: BackdropIntensity = "default",
  ): BackdropSelection => ({
    left: COMMUNITY_ART[left],
    right: COMMUNITY_ART[right],
    intensity,
  });

  if (clean === "/") return pick("together", "every-hand");
  if (isUnder(clean, "/about")) return pick("bridges", "lending-hand");
  if (isUnder(clean, "/opportunities") || isUnder(clean, "/volunteer-in")) {
    return pick("every-hand", "together");
  }
  if (isUnder(clean, "/mentorship")) return pick("sharing-knowledge", "lifting");
  if (isUnder(clean, "/blog")) return pick("shared-strength", "growing-hope");
  if (isUnder(clean, "/contact")) return pick("lending-hand", "lifting");

  if (isUnder(clean, "/signup/mentor")) {
    return pick("sharing-knowledge", "lifting");
  }
  if (isUnder(clean, "/signup/volunteer")) {
    return isUnder(clean, "/signup/volunteer/approved")
      ? pick("lifting", "every-hand")
      : pick("lending-hand", "every-hand");
  }
  if (isUnder(clean, "/signup/organisation")) return pick("bridges", "every-hand");
  if (isUnder(clean, "/login") || isUnder(clean, "/auth")) {
    return pick("lending-hand", "lifting");
  }

  if (isUnder(clean, "/volunteer")) return pick("lifting", "growing-hope", "soft");
  if (isUnder(clean, "/organisation")) return pick("bridges", "shared-strength", "soft");
  if (isUnder(clean, "/legal")) return pick("lending-hand", "growing-hope", "soft");

  return pick("together", "lending-hand");
}
