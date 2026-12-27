"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  GraduationCap,
  Hammer,
  HandHeart,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Languages,
  Laptop,
  Map,
  Megaphone,
  Package,
  Palette,
  PawPrint,
  Presentation,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Target,
  Trash2,
  Truck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

type HelpRole = {
  name: string;
  icon: LucideIcon;
  detail: string;
};

type CauseBuild = {
  id: string;
  category: string;
  shortLabel: string;
  icon: LucideIcon;
  buildTitle: string;
  goal: string;
  summary: string;
  roles: HelpRole[];
};

const CAUSE_BUILDS: CauseBuild[] = [
  {
    id: "education",
    category: "Education & Literacy",
    shortLabel: "Education",
    icon: GraduationCap,
    buildTitle: "A neighbourhood learning centre",
    goal: "Open a safe study space with weekend classes for local children.",
    summary:
      "Every build needs more than teachers — it needs people who make learning welcoming.",
    roles: [
      {
        name: "Teachers",
        icon: GraduationCap,
        detail: "Lead reading and maths circles.",
      },
      {
        name: "Storytellers",
        icon: BookOpen,
        detail: "Make lessons come alive.",
      },
      {
        name: "Designers",
        icon: Palette,
        detail: "Create charts and a reading corner.",
      },
      {
        name: "Organisers",
        icon: ClipboardList,
        detail: "Coordinate classes and parents.",
      },
      {
        name: "Tech helpers",
        icon: Laptop,
        detail: "Set up devices and materials.",
      },
      {
        name: "Mentors",
        icon: HeartHandshake,
        detail: "Guide students week by week.",
      },
    ],
  },
  {
    id: "environment",
    category: "Environment & Climate",
    shortLabel: "Environment",
    icon: Sprout,
    buildTitle: "A greener community corner",
    goal: "Turn a neglected patch into a shaded garden everyone can share.",
    summary:
      "From soil to signage, neighbours build a cooler, greener corner together.",
    roles: [
      {
        name: "Gardeners",
        icon: Sprout,
        detail: "Plant saplings and prepare soil beds.",
      },
      {
        name: "Clean-up crew",
        icon: Trash2,
        detail: "Clear waste and sort recyclables.",
      },
      {
        name: "Mappers",
        icon: Map,
        detail: "Plan beds, paths and shaded seating.",
      },
      {
        name: "Makers",
        icon: Hammer,
        detail: "Build benches, borders and signage.",
      },
      {
        name: "Awareness leads",
        icon: Megaphone,
        detail: "Invite neighbours and share the story.",
      },
      {
        name: "Caretakers",
        icon: HeartHandshake,
        detail: "Keep the garden watered and thriving.",
      },
    ],
  },
  {
    id: "health",
    category: "Healthcare & Mental Health",
    shortLabel: "Health",
    icon: HeartPulse,
    buildTitle: "A community health camp",
    goal: "Host a welcoming camp with check-ups, listening circles and follow-up guidance.",
    summary:
      "A calm, well-run camp is built by many hands, not only medical ones.",
    roles: [
      {
        name: "Health workers",
        icon: Stethoscope,
        detail: "Support check-ups and screenings.",
      },
      {
        name: "Listeners",
        icon: HeartHandshake,
        detail: "Hold confidential listening circles.",
      },
      {
        name: "Registration desk",
        icon: ClipboardList,
        detail: "Welcome visitors and guide queues.",
      },
      {
        name: "Translators",
        icon: Languages,
        detail: "Explain next steps clearly.",
      },
      {
        name: "Logistics",
        icon: Package,
        detail: "Arrange supplies, water and seating.",
      },
      {
        name: "Awareness leads",
        icon: Megaphone,
        detail: "Share camp details with the community.",
      },
    ],
  },
  {
    id: "animals",
    category: "Animal Welfare",
    shortLabel: "Animals",
    icon: PawPrint,
    buildTitle: "A safer animal shelter",
    goal: "Create a clean, calm shelter with food, care and regular adoption days.",
    summary:
      "Every rescue, meal and adoption story starts with a team of everyday helpers.",
    roles: [
      {
        name: "Animal carers",
        icon: PawPrint,
        detail: "Feed, clean and comfort shelter animals.",
      },
      {
        name: "Rescuers",
        icon: ShieldCheck,
        detail: "Support rescue and safe handling.",
      },
      {
        name: "Drivers",
        icon: Truck,
        detail: "Bring supplies and animals to care.",
      },
      {
        name: "Adoption storytellers",
        icon: Megaphone,
        detail: "Help animals find loving homes.",
      },
      {
        name: "Clean-up crew",
        icon: Trash2,
        detail: "Keep kennels and shared areas safe.",
      },
      {
        name: "Fundraisers",
        icon: HandHeart,
        detail: "Mobilise food, medicine and supplies.",
      },
    ],
  },
  {
    id: "outreach",
    category: "Community Outreach",
    shortLabel: "Outreach",
    icon: HandHeart,
    buildTitle: "A relief distribution hub",
    goal: "Run a trusted neighbourhood point for packing and delivering essentials.",
    summary:
      "A relief drive works when every hand knows exactly where it fits.",
    roles: [
      {
        name: "Packing crew",
        icon: Package,
        detail: "Sort and pack essentials with care.",
      },
      {
        name: "Route coordinators",
        icon: Map,
        detail: "Plan fair, efficient delivery routes.",
      },
      {
        name: "Translators",
        icon: Languages,
        detail: "Connect families with the right support.",
      },
      {
        name: "Data checkers",
        icon: ClipboardList,
        detail: "Keep beneficiary lists accurate.",
      },
      {
        name: "Drivers",
        icon: Truck,
        detail: "Deliver kits to doorsteps safely.",
      },
      {
        name: "Storytellers",
        icon: Megaphone,
        detail: "Share verified updates and needs.",
      },
    ],
  },
  {
    id: "skills",
    category: "Skill Development & Livelihood",
    shortLabel: "Skills",
    icon: Briefcase,
    buildTitle: "A community skills lab",
    goal: "Build a peer-learning space for resumes, digital skills and career confidence.",
    summary:
      "A skills lab is built by people who share what they already know.",
    roles: [
      {
        name: "Mentors",
        icon: Users,
        detail: "Guide learners one step at a time.",
      },
      {
        name: "Workshop hosts",
        icon: Presentation,
        detail: "Run practical, friendly sessions.",
      },
      {
        name: "Resume reviewers",
        icon: FileText,
        detail: "Give clear, encouraging feedback.",
      },
      {
        name: "Digital coaches",
        icon: Laptop,
        detail: "Teach everyday digital skills.",
      },
      {
        name: "Designers",
        icon: Palette,
        detail: "Make learning material easy to use.",
      },
      {
        name: "Connectors",
        icon: Handshake,
        detail: "Link learners with local opportunities.",
      },
    ],
  },
];

const ANY_WAY_ITEMS = [
  {
    title: "Any cause",
    description: "Teach, plant, care or organise — every cause needs many hands.",
    icon: HeartHandshake,
  },
  {
    title: "Any skill",
    description: "Designers, drivers, listeners and coders all add a brick.",
    icon: Sparkles,
  },
  {
    title: "Any schedule",
    description: "An hour, a weekend or a season — show up how you can.",
    icon: Clock,
  },
];

export function WaysToHelpSection() {
  const [activeCauseIndex, setActiveCauseIndex] = useState(0);
  const activeCause = CAUSE_BUILDS[activeCauseIndex];
  const ActiveCauseIcon = activeCause.icon;

  return (
    <section
      id="find-your-brick"
      className="border-b border-[#bae6fd]/80 bg-[#f4f9ff]/70 py-16 backdrop-blur-xs sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-[#0369a1]">
                Find your brick
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0f2a43] sm:text-3xl">
                Every cause is a build. Pick where you fit.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#335577]">
                Choose a shared goal to see the hands it needs — then find the
                role that matches your time and talents.
              </p>
            </div>

            <Link
              href="/opportunities"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#0369a1] hover:text-[#075985] hover:underline"
            >
              Browse all drives
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start">
          <ScrollReveal direction="up" className="min-w-0">
            <div
              role="group"
              aria-label="Choose a cause"
              className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {CAUSE_BUILDS.map((cause, index) => {
                const CauseIcon = cause.icon;
                const active = index === activeCauseIndex;
                return (
                  <button
                    key={cause.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCauseIndex(index)}
                    className={`flex min-w-[205px] shrink-0 cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-all lg:w-full lg:min-w-0 ${
                      active
                        ? "border-[#0369a1] bg-white shadow-[0_8px_24px_rgba(3,105,161,0.10)]"
                        : "border-[#bae6fd]/70 bg-white/60 hover:border-[#7dd3fc] hover:bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        active
                          ? "border-[#0369a1] bg-[#0369a1] text-white"
                          : "border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]"
                      }`}
                    >
                      <CauseIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block truncate text-sm font-bold ${
                          active ? "text-[#0c4a6e]" : "text-[#0f2a43]"
                        }`}
                      >
                        {cause.shortLabel}
                      </span>
                      <span className="block truncate text-[11px] text-[#5a7b9d]">
                        {cause.category}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100} className="min-w-0">
            <div
              key={activeCause.id}
              aria-live="polite"
              className="animate-panel-in relative min-w-0 overflow-hidden rounded-3xl border border-[#bae6fd] bg-white p-6 shadow-[0_12px_40px_rgba(15,42,67,0.07)] sm:p-8"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#e0f2fe]/70 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e0f2fe] px-2.5 py-1 text-[11px] font-bold text-[#075985]">
                    <ActiveCauseIcon
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    {activeCause.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bae6fd] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5a7b9d]">
                    <Target
                      className="h-3.5 w-3.5 text-[#0369a1]"
                      aria-hidden="true"
                    />
                    Shared goal
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#0f2a43] sm:text-2xl">
                  {activeCause.buildTitle}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#335577]">
                  {activeCause.summary}
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#bae6fd]/80 bg-[#f4f9ff] px-3.5 py-3">
                  <Target
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0369a1]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#0f2a43]">
                    <span className="font-bold text-[#075985]">The goal:</span>{" "}
                    {activeCause.goal}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0369a1]">
                    Hands needed
                  </h4>
                  <span className="hidden text-[11px] text-[#5a7b9d] sm:inline">
                    Pick a brick that fits you
                  </span>
                </div>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                  {activeCause.roles.map((role) => {
                    const RoleIcon = role.icon;
                    return (
                      <div
                        key={role.name}
                        className="rounded-2xl border border-[#e2eaf2] bg-[#fbfdff] p-3.5 transition-colors hover:border-[#bae6fd] hover:bg-[#f4f9ff]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#e0f2fe] text-[#0369a1]">
                            <RoleIcon
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </span>
                          <p className="text-xs font-bold text-[#0f2a43]">
                            {role.name}
                          </p>
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-[#335577]">
                          {role.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#e2eaf2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#5a7b9d]">
                    Every role counts — bring the time and skill you have.
                  </p>
                  <Link
                    href={`/opportunities?category=${encodeURIComponent(activeCause.category)}`}
                    className={buttonVariants({
                      className: "shrink-0 justify-center gap-2 font-bold",
                    })}
                  >
                    Browse {activeCause.shortLabel} drives
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid gap-3 border-t border-[#bae6fd]/70 pt-8 sm:grid-cols-3">
          {ANY_WAY_ITEMS.map((item) => {
            const ItemIcon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-[#bae6fd]/70 bg-white/70 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#bae6fd] bg-[#e0f2fe] text-[#0369a1]">
                  <ItemIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0f2a43]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#335577]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
