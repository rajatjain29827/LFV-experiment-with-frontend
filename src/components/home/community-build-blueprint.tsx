"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrickWall,
  Building2,
  ClipboardList,
  GraduationCap,
  Hammer,
  HeartHandshake,
  HeartPulse,
  Languages,
  Laptop,
  Map,
  Megaphone,
  Package,
  Palette,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Target,
  Trash2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { CommunityArtGallery } from "@/components/home/community-art-gallery";
import { COMMUNITY_ART, type CommunityArtId } from "@/lib/community-art";

type BuildRole = {
  name: string;
  icon: LucideIcon;
  helps: string;
};

type Build = {
  id: string;
  tab: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  goal: string;
  outcome: string;
  foundation: string;
  category: string;
  art: CommunityArtId;
  roles: BuildRole[];
};

const BUILDS: Build[] = [
  {
    id: "learning-centre",
    tab: "Learning Centre",
    icon: GraduationCap,
    title: "A neighbourhood learning centre",
    summary:
      "A safe room, a reading corner and weekend classes that children look forward to.",
    goal: "Open a learning centre for 40 local children",
    outcome: "Learning centre opens · 40 children supported",
    foundation: "Verified NGO + a clear weekend schedule",
    category: "Education & Literacy",
    art: "sharing-knowledge",
    roles: [
      {
        name: "Teachers",
        icon: GraduationCap,
        helps: "Lead weekend reading and maths circles.",
      },
      {
        name: "Storytellers",
        icon: BookOpen,
        helps: "Turn lessons into stories children remember.",
      },
      {
        name: "Designers",
        icon: Palette,
        helps: "Create bright learning charts and a reading corner.",
      },
      {
        name: "Organisers",
        icon: ClipboardList,
        helps: "Coordinate classes, parents and attendance.",
      },
      {
        name: "Tech helpers",
        icon: Laptop,
        helps: "Set up devices and simple learning material.",
      },
    ],
  },
  {
    id: "community-garden",
    tab: "Community Garden",
    icon: Sprout,
    title: "A greener community corner",
    summary:
      "A neglected patch becomes a shaded garden where neighbours meet and children learn to grow.",
    goal: "Turn an empty plot into a shared community garden",
    outcome: "Garden planted · a cooler, greener shared corner",
    foundation: "Verified NGO + a clear plot plan and watering rota",
    category: "Environment & Climate",
    art: "growing-hope",
    roles: [
      {
        name: "Gardeners",
        icon: Sprout,
        helps: "Plant saplings and prepare the soil beds.",
      },
      {
        name: "Clean-up crew",
        icon: Trash2,
        helps: "Clear waste and prepare the space safely.",
      },
      {
        name: "Mappers",
        icon: Map,
        helps: "Plan beds, paths and shaded seating.",
      },
      {
        name: "Makers",
        icon: Hammer,
        helps: "Build simple benches, borders and signage.",
      },
      {
        name: "Storytellers",
        icon: Megaphone,
        helps: "Invite neighbours and share the garden's story.",
      },
    ],
  },
  {
    id: "health-camp",
    tab: "Health Camp",
    icon: HeartPulse,
    title: "A community health camp",
    summary:
      "A welcoming camp with basic check-ups, listening circles and clear follow-up guidance.",
    goal: "Host a one-day health camp for 150 neighbours",
    outcome: "Health camp held · 150 neighbours supported",
    foundation: "Verified NGO + qualified health partners",
    category: "Healthcare & Mental Health",
    art: "lending-hand",
    roles: [
      {
        name: "Health workers",
        icon: Stethoscope,
        helps: "Support check-ups and basic health screening.",
      },
      {
        name: "Listeners",
        icon: HeartHandshake,
        helps: "Hold calm, confidential listening circles.",
      },
      {
        name: "Registration desk",
        icon: ClipboardList,
        helps: "Welcome visitors and keep queues moving.",
      },
      {
        name: "Translators",
        icon: Languages,
        helps: "Help every neighbour understand next steps.",
      },
      {
        name: "Logistics",
        icon: Package,
        helps: "Set up supplies, water and accessible seating.",
      },
    ],
  },
];

export function CommunityBuildBlueprint() {
  const [activeBuildIndex, setActiveBuildIndex] = useState(0);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  const activeBuild = BUILDS[activeBuildIndex];
  const activeRole = activeBuild.roles[activeRoleIndex] ?? activeBuild.roles[0];
  const activeArt = COMMUNITY_ART[activeBuild.art];
  const ActiveRoleIcon = activeRole.icon;
  const ActiveBuildIcon = activeBuild.icon;

  const selectBuild = (index: number) => {
    setActiveBuildIndex(index);
    setActiveRoleIndex(0);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + BUILDS.length) % BUILDS.length;
    selectBuild(nextIndex);
    document.getElementById(`build-tab-${BUILDS[nextIndex].id}`)?.focus();
  };

  return (
    <section
      id="community-builds"
      className="border-b border-[#bae6fd]/80 bg-white/85 py-16 backdrop-blur-xs sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:px-8">
        <ScrollReveal direction="up">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bae6fd] bg-[#f0f9ff] px-3 py-1 text-xs font-bold text-[#075985]">
              <BrickWall className="h-3.5 w-3.5 text-[#0369a1]" aria-hidden="true" />
              Community Builds
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#0f2a43] sm:text-3xl lg:text-4xl">
              Big change is built together.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#335577] sm:text-[15px]">
              No one builds a community alone. A teacher brings a lesson, a
              designer brings a signboard, an organiser brings the plan — and a
              neighbourhood gains something lasting.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#335577]">
              Every drive on Light For Volunteer is a shared build plan: the
              goal, the roles, the schedule and how your hours get verified —
              all visible before you join.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-[11px] font-bold text-[#0369a1]">
              <span className="rounded-full border border-[#bae6fd] bg-white px-2.5 py-1">
                Plan it
              </span>
              <span className="h-px w-3 bg-[#7dd3fc]" aria-hidden="true" />
              <span className="rounded-full border border-[#bae6fd] bg-white px-2.5 py-1">
                Share it
              </span>
              <span className="h-px w-3 bg-[#7dd3fc]" aria-hidden="true" />
              <span className="rounded-full border border-[#bae6fd] bg-white px-2.5 py-1">
                Build it
              </span>
              <span className="h-px w-3 bg-[#7dd3fc]" aria-hidden="true" />
              <span className="rounded-full border border-[#0369a1] bg-[#0369a1] px-2.5 py-1 text-white">
                Verify it
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/opportunities"
                className={buttonVariants({
                  size: "lg",
                  className: "justify-center gap-2 font-bold",
                })}
              >
                Explore community builds
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/signup/organisation"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "justify-center gap-2 bg-white font-semibold",
                })}
              >
                <Building2
                  className="h-4 w-4 text-[#0369a1]"
                  aria-hidden="true"
                />
                Post a community build
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={120}>
          <div className="relative">
            <div
              className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-[#bae6fd]/70 via-transparent to-[#7dd3fc]/40 blur-2xl"
              aria-hidden="true"
            />

            <div className="overflow-hidden rounded-[28px] border border-[#2b5b84]/70 bg-[#0b243c] shadow-[0_28px_80px_rgba(12,42,69,0.32)]">
              <div className="blueprint-grid relative p-4 sm:p-6">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_48%)]"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300/90">
                        Community build blueprint
                      </p>
                      <p className="mt-0.5 text-xs text-sky-100/60">
                        Assembled by people like you
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-200/75">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      Sample plan
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Example community builds"
                    className="mt-4 flex gap-1.5 overflow-x-auto rounded-2xl border border-sky-300/15 bg-[#081c30]/70 p-1.5 [scrollbar-width:none]"
                  >
                    {BUILDS.map((build, index) => {
                      const TabIcon = build.icon;
                      const selected = index === activeBuildIndex;
                      return (
                        <button
                          key={build.id}
                          id={`build-tab-${build.id}`}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-controls="community-build-panel"
                          tabIndex={selected ? 0 : -1}
                          onClick={() => selectBuild(index)}
                          onKeyDown={(event) => handleTabKeyDown(event, index)}
                          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                            selected
                              ? "bg-sky-400/15 text-sky-50 ring-1 ring-inset ring-sky-300/35"
                              : "text-sky-100/65 hover:bg-white/5 hover:text-sky-50"
                          }`}
                        >
                          <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          {build.tab}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    id="community-build-panel"
                    role="tabpanel"
                    aria-labelledby={`build-tab-${activeBuild.id}`}
                    key={activeBuild.id}
                    className="animate-panel-in mt-4 rounded-2xl border border-sky-300/15 bg-[#081c30]/55 p-4 sm:p-5"
                  >
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_10.5rem] sm:items-start">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/25 bg-sky-400/10 text-sky-200">
                          <ActiveBuildIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold leading-snug text-white">
                            {activeBuild.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-sky-100/70">
                            {activeBuild.summary}
                          </p>
                        </div>
                      </div>

                      <div className="w-full max-w-[15rem] justify-self-start rounded-xl border border-sky-300/20 bg-white p-1.5 shadow-[0_10px_26px_rgba(2,16,32,0.28)] sm:w-auto sm:max-w-none sm:justify-self-stretch">
                        <div
                          className={`community-art-frame ${
                            activeArt.id === "lifting"
                              ? "community-art-frame--title-left"
                              : ""
                          } relative aspect-[16/9] overflow-hidden rounded-lg bg-white`}
                        >
                          <Image
                            key={activeArt.id}
                            src={activeArt.src}
                            alt=""
                            fill
                            sizes="(min-width: 640px) 168px, 240px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-sky-300/15 bg-white/[0.03] px-3 py-2.5 text-[11px] leading-relaxed text-sky-100/80">
                      <Target
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="font-bold text-sky-200">Shared goal:</span>{" "}
                        {activeBuild.goal}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {/* Roof */}
                      <div className="flex items-stretch gap-2">
                        <span className="flex w-16 shrink-0 items-center text-[9px] font-bold uppercase tracking-[0.16em] text-sky-300/70 sm:w-20">
                          Roof
                        </span>
                        <div className="flex-1 rounded-xl border border-sky-300/30 bg-gradient-to-r from-[#0e7490]/60 via-[#0369a1]/65 to-[#0284c7]/55 px-3.5 py-2.5">
                          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-sky-200/80">
                            What we build together
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-white sm:text-[13px]">
                            {activeBuild.outcome}
                          </p>
                        </div>
                      </div>

                      {/* Pillars */}
                      <div className="flex items-stretch gap-2">
                        <span className="flex w-16 shrink-0 items-center text-[9px] font-bold uppercase tracking-[0.16em] text-sky-300/70 sm:w-20">
                          Pillars
                        </span>
                        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-5">
                          {activeBuild.roles.map((role, index) => {
                            const RoleIcon = role.icon;
                            const selected = index === activeRoleIndex;
                            return (
                              <button
                                key={role.name}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => setActiveRoleIndex(index)}
                                className={`cursor-pointer rounded-xl border px-2.5 py-2.5 text-left transition-all ${
                                  index === activeBuild.roles.length - 1
                                    ? "col-span-2 sm:col-span-1"
                                    : ""
                                } ${
                                  selected
                                    ? "border-sky-300/70 bg-sky-400/15 text-white shadow-[0_0_0_1px_rgba(125,211,252,0.18)]"
                                    : "border-sky-300/15 bg-white/[0.04] text-sky-100/80 hover:border-sky-300/40 hover:bg-white/[0.07]"
                                }`}
                              >
                                <RoleIcon
                                  className={`h-4 w-4 ${
                                    selected ? "text-sky-200" : "text-sky-300/70"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="mt-1.5 block text-[11px] font-bold leading-tight">
                                  {role.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selected role contribution */}
                      <div className="flex items-stretch gap-2">
                        <span className="flex w-16 shrink-0 items-center text-[9px] font-bold uppercase tracking-[0.16em] text-sky-300/70 sm:w-20">
                          Your brick
                        </span>
                        <div className="flex min-h-[58px] flex-1 items-start gap-2.5 rounded-xl border border-sky-300/15 bg-white/[0.04] px-3 py-2.5">
                          <ActiveRoleIcon
                            className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                            aria-hidden="true"
                          />
                          <p className="text-[11px] leading-relaxed text-sky-100/85">
                            <span className="font-bold text-sky-200">
                              {activeRole.name}:
                            </span>{" "}
                            {activeRole.helps}
                          </p>
                        </div>
                      </div>

                      {/* Foundation */}
                      <div className="flex items-stretch gap-2">
                        <span className="flex w-16 shrink-0 items-center text-[9px] font-bold uppercase tracking-[0.16em] text-sky-300/70 sm:w-20">
                          Foundation
                        </span>
                        <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-dashed border-sky-300/30 bg-[#081c30]/70 px-3.5 py-2.5">
                          <ShieldCheck
                            className="h-4 w-4 shrink-0 text-emerald-300"
                            aria-hidden="true"
                          />
                          <p className="text-[11px] font-semibold leading-snug text-sky-50/90">
                            {activeBuild.foundation}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[11px] text-sky-100/55">
                        Use this blueprint to spot where your skills fit.
                      </p>
                      <Link
                        href={`/opportunities?category=${encodeURIComponent(activeBuild.category)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 transition-colors hover:text-white"
                      >
                        Explore open roles for this build
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:mt-14 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" delay={80}>
          <CommunityArtGallery />
        </ScrollReveal>
      </div>
    </section>
  );
}
