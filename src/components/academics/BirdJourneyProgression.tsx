"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Feather, Sparkles } from "lucide-react";
import { schoolConfig, ClassOffering } from "@/config/schoolInfo";
import { SectionHeading } from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

interface JourneyStageMeta {
  stageLabel: string;
  journeyTitle: string;
  metaphor: string;
  altitudePercent: number;
  skyBg: string;
  badgeStyle: string;
}

const stageMetadata: JourneyStageMeta[] = [
  {
    stageLabel: "In the Nest",
    journeyTitle: "The Gentle Beginning",
    metaphor: "Safe, warm first steps of discovery",
    altitudePercent: 25,
    skyBg: "from-school-50 via-sky-50/70 to-amber-50/40",
    badgeStyle: "bg-school-50 text-school-700 border-school-200",
  },
  {
    stageLabel: "On the Branch",
    journeyTitle: "Growing Wings",
    metaphor: "Building steady confidence & skills",
    altitudePercent: 50,
    skyBg: "from-sky-50 via-school-50/80 to-white",
    badgeStyle: "bg-sky-50 text-school-700 border-sky-200",
  },
  {
    stageLabel: "First Flight",
    journeyTitle: "Taking Off with Courage",
    metaphor: "Independence, curiosity & strength",
    altitudePercent: 75,
    skyBg: "from-sky-100/70 via-school-50/60 to-amber-50/50",
    badgeStyle: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    stageLabel: "Soaring High",
    journeyTitle: "Limitless Horizons",
    metaphor: "Future ambitions & lifelong excellence",
    altitudePercent: 100,
    skyBg: "from-school-100/70 via-sky-100/60 to-amber-100/50",
    badgeStyle: "bg-school-900 text-amber-300 border-school-700",
  },
];

const BirdIllustration: React.FC<{
  tierIndex: number;
  reducedMotion: boolean | null;
}> = ({ tierIndex, reducedMotion }) => {
  // Tier 1: Tiny bird nestled inside a cozy nest on a branch
  if (tierIndex === 0) {
    return (
      <svg
        viewBox="0 0 240 140"
        className="w-full h-full"
        role="img"
        aria-label="Illustration of a tiny fledgling bird sitting safely inside a nest"
      >
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0EFFE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="240" height="140" fill="url(#sky1)" />
        {/* Soft dawn sun */}
        <circle cx="192" cy="34" r="16" fill="#FEF3C7" />
        <circle cx="192" cy="34" r="10" fill="#FDE68A" opacity="0.8" />

        {/* Subtle horizon branch */}
        <path
          d="M 12 118 Q 95 108, 224 114"
          stroke="#92400E"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
        {/* Gentle leaves */}
        <path
          d="M 46 112 C 36 102, 42 92, 56 98 C 58 106, 54 112, 46 112 Z"
          fill="#0D9488"
          opacity="0.75"
        />
        <path
          d="M 182 112 C 190 100, 202 100, 198 112 C 194 117, 186 116, 182 112 Z"
          fill="#0D9488"
          opacity="0.7"
        />

        {/* Tiny bird tucked into nest */}
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -2, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Fledgling body */}
          <ellipse cx="120" cy="88" rx="18" ry="15" fill="#0369A1" />
          <ellipse cx="124" cy="91" rx="11" ry="10" fill="#BAE0FD" opacity="0.9" />
          {/* Head */}
          <circle cx="129" cy="74" r="11.5" fill="#075985" />
          {/* Tiny tuft */}
          <path
            d="M 125 63 Q 127 57, 132 62"
            stroke="#075985"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tiny folded wing */}
          <path
            d="M 106 86 C 110 78, 122 80, 124 91 C 116 95, 108 93, 106 86 Z"
            fill="#0C4A6E"
          />
          {/* Small warm beak */}
          <path d="M 139 72 L 147 75 L 139 78 Z" fill="#F59E0B" />
          {/* Calm expressive eye */}
          <circle cx="133" cy="72.5" r="1.8" fill="#FFFFFF" />
          <circle cx="133.4" cy="72.5" r="0.9" fill="#08233C" />
        </motion.g>

        {/* Woven cozy nest (in front of lower body) */}
        <path
          d="M 80 94 C 82 118, 158 118, 160 94 Z"
          fill="#B45309"
        />
        <path
          d="M 78 94 Q 120 103, 162 94"
          stroke="#D97706"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 87 101 Q 120 109, 153 101"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M 94 108 Q 120 114, 146 108"
          stroke="#92400E"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  // Tier 2: Growing young bird standing on a branch & developing its wings
  if (tierIndex === 1) {
    return (
      <svg
        viewBox="0 0 240 140"
        className="w-full h-full"
        role="img"
        aria-label="Illustration of a growing young bird standing on a branch spreading its wings"
      >
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BAE0FD" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F0F7FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <rect width="240" height="140" fill="url(#sky2)" />
        {/* Gentle sky breeze lines */}
        <path
          d="M 28 36 Q 55 30, 82 36"
          stroke="#7CC6FB"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M 164 28 Q 190 22, 214 29"
          stroke="#7CC6FB"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />

        {/* Elevated sturdy branch */}
        <path
          d="M 8 110 C 66 96, 138 92, 228 84"
          stroke="#92400E"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Branch twig and leaves */}
        <path
          d="M 168 89 Q 186 76, 206 70"
          stroke="#92400E"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 190 78 C 184 66, 198 60, 204 71 C 199 76, 194 78, 190 78 Z"
          fill="#0D9488"
          opacity="0.8"
        />
        <path
          d="M 54 100 C 42 90, 52 78, 65 88 C 65 95, 60 99, 54 100 Z"
          fill="#0D9488"
          opacity="0.75"
        />

        {/* Standing legs */}
        <path
          d="M 114 82 L 111 96 M 126 82 L 127 95"
          stroke="#D97706"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Growing bird body */}
        <motion.g
          animate={reducedMotion ? undefined : { y: [0, -1.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Tail feathers */}
          <path
            d="M 96 76 L 72 86 L 80 71 Z"
            fill="#08233C"
          />
          {/* Body */}
          <ellipse
            cx="119"
            cy="69"
            rx="24"
            ry="17"
            transform="rotate(-12 119 69)"
            fill="#0369A1"
          />
          {/* Warm chest */}
          <path
            d="M 116 83 C 132 84, 143 72, 139 58 C 132 62, 121 71, 116 83 Z"
            fill="#E0EFFE"
          />
          {/* Head */}
          <circle cx="137" cy="48" r="12" fill="#075985" />
          {/* Beak pointing upward */}
          <path d="M 147 44 L 158 46 L 148 51 Z" fill="#F59E0B" />
          {/* Eye */}
          <circle cx="141" cy="46.5" r="1.9" fill="#FFFFFF" />
          <circle cx="141.5" cy="46.5" r="1" fill="#08233C" />

          {/* Animated stretching wing */}
          <motion.path
            d="M 118 65 C 102 45, 76 42, 74 56 C 85 65, 102 72, 118 65 Z"
            fill="#38A8F7"
            stroke="#075985"
            strokeWidth="1.2"
            style={{ transformOrigin: "118px 65px" }}
            animate={reducedMotion ? undefined : { rotate: [0, -7, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>
      </svg>
    );
  }

  // Tier 3: Young bird taking its first confident flight
  if (tierIndex === 2) {
    return (
      <svg
        viewBox="0 0 240 140"
        className="w-full h-full"
        role="img"
        aria-label="Illustration of a young bird taking its first flight upward"
      >
        <defs>
          <linearGradient id="sky3" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#E0EFFE" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <rect width="240" height="140" fill="url(#sky3)" />
        {/* Soft cloud */}
        <path
          d="M 155 104 C 155 98, 162 94, 168 96 C 172 90, 184 90, 188 97 C 195 96, 202 101, 200 107 L 157 107 Z"
          fill="#FFFFFF"
          opacity="0.85"
        />

        {/* Branch left behind at bottom left */}
        <path
          d="M 0 128 Q 34 116, 62 118"
          stroke="#92400E"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.65"
        />
        <path
          d="M 46 116 C 42 106, 54 102, 60 112 C 55 117, 50 118, 46 116 Z"
          fill="#0D9488"
          opacity="0.65"
        />

        {/* Sweeping takeoff arc */}
        <path
          d="M 46 108 Q 78 96, 102 74"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="4 4"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />

        {/* Bird taking first flight */}
        <motion.g
          animate={
            reducedMotion
              ? undefined
              : { y: [0, -4, 0], x: [0, 3, 0] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Back wing */}
          <motion.path
            d="M 128 56 C 118 32, 92 22, 82 32 C 94 46, 112 56, 128 56 Z"
            fill="#0284C7"
            style={{ transformOrigin: "128px 56px" }}
            animate={reducedMotion ? undefined : { rotate: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Fanned tail */}
          <path d="M 102 68 L 76 78 L 84 63 Z" fill="#08233C" />
          {/* Sleek ascending body */}
          <ellipse
            cx="128"
            cy="61"
            rx="26"
            ry="14"
            transform="rotate(-18 128 61)"
            fill="#0369A1"
          />
          <path
            d="M 118 72 C 135 72, 149 62, 150 51 C 141 55, 126 63, 118 72 Z"
            fill="#F0F7FF"
          />
          {/* Head */}
          <circle cx="151" cy="46" r="11" fill="#075985" />
          {/* Golden beak */}
          <path d="M 160 42 L 172 43 L 161 48 Z" fill="#F59E0B" />
          {/* Eye */}
          <circle cx="154" cy="44.5" r="1.8" fill="#FFFFFF" />
          <circle cx="154.5" cy="44.5" r="0.9" fill="#08233C" />
          {/* Front raised wing */}
          <motion.path
            d="M 122 57 C 106 24, 68 18, 60 32 C 78 46, 102 58, 122 57 Z"
            fill="#38A8F7"
            stroke="#075985"
            strokeWidth="1"
            style={{ transformOrigin: "122px 57px" }}
            animate={reducedMotion ? undefined : { rotate: [0, -10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>
      </svg>
    );
  }

  // Tier 4: Fully grown bird soaring high in the open sky
  return (
    <svg
      viewBox="0 0 240 140"
      className="w-full h-full"
      role="img"
      aria-label="Illustration of a fully grown bird soaring high in the sunlit sky"
    >
      <defs>
        <linearGradient id="sky4" x1="0" y1="1" x2="0.8" y2="0">
          <stop offset="0%" stopColor="#BAE0FD" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#E0EFFE" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="240" height="140" fill="url(#sky4)" />

      {/* Warm radiant sun at high summit */}
      <motion.circle
        cx="196"
        cy="30"
        r="24"
        fill="#FEF3C7"
        animate={reducedMotion ? undefined : { scale: [1, 1.07, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "196px 30px" }}
      />
      <circle cx="196" cy="30" r="15" fill="#FDE68A" />
      <circle cx="196" cy="30" r="8" fill="#F59E0B" opacity="0.65" />

      {/* Soft layered clouds below */}
      <path
        d="M 18 112 C 18 103, 28 97, 38 100 C 44 90, 62 90, 68 101 C 78 99, 88 106, 85 114 L 20 114 Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <path
        d="M 142 120 C 142 113, 150 108, 158 110 C 163 102, 178 102, 183 111 C 192 110, 200 115, 198 122 L 144 122 Z"
        fill="#FFFFFF"
        opacity="0.8"
      />

      {/* Soaring flight trail */}
      <path
        d="M 18 92 Q 62 78, 92 64"
        stroke="#0284C7"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />

      {/* Majestic soaring bird */}
      <motion.g
        animate={
          reducedMotion
            ? undefined
            : { y: [0, -5, 0], rotate: [0, -1.5, 0] }
        }
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "125px 52px" }}
      >
        {/* Far sweeping wing */}
        <path
          d="M 132 45 C 122 22, 95 14, 72 16 C 88 28, 108 40, 128 48 Z"
          fill="#075985"
        />
        {/* Graceful spread tail */}
        <path d="M 94 64 L 62 74 L 74 56 Z" fill="#08233C" />
        {/* Streamlined full-grown body */}
        <ellipse
          cx="126"
          cy="52"
          rx="30"
          ry="12.5"
          transform="rotate(-14 126 52)"
          fill="#0C4A6E"
        />
        <path
          d="M 110 62 C 132 62, 148 53, 152 44 C 142 47, 123 54, 110 62 Z"
          fill="#BAE0FD"
        />
        {/* Head & noble beak */}
        <circle cx="154" cy="40" r="10.5" fill="#08233C" />
        <path d="M 163 36 L 177 37 L 164 43 Z" fill="#F59E0B" />
        <circle cx="157" cy="38.5" r="1.7" fill="#FFFFFF" />
        <circle cx="157.5" cy="38.5" r="0.85" fill="#08233C" />

        {/* Near soaring primary wing with golden tip accent */}
        <path
          d="M 122 49 C 102 22, 60 18, 42 32 C 66 44, 94 54, 122 49 Z"
          fill="#0284C7"
        />
        <path
          d="M 64 26 C 55 26, 47 28, 42 32 C 50 35, 58 37, 67 38 C 65 34, 64 30, 64 26 Z"
          fill="#F59E0B"
          opacity="0.85"
        />
      </motion.g>
    </svg>
  );
};

export const BirdJourneyProgression: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [activeTier, setActiveTier] = useState<number | null>(null);
  const tiers: ClassOffering[] = schoolConfig.admissions.classesOffered;

  return (
    <section
      id="classes"
      className="py-16 sm:py-24 bg-gradient-to-b from-white via-school-50/40 to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Heading */}
        <SectionHeading
          badge="A Little Bird's Journey to Great Heights"
          title="Classes & Academic Progression"
          subtitle="Every great journey begins with a little beginning — guiding young learners gently from their very first steps in the nest toward confident flight and limitless future horizons."
        />

        {/* Continuous Connecting Journey Arc (Desktop) */}
        <div className="hidden lg:block relative mb-6 px-12">
          <svg
            viewBox="0 0 1000 72"
            className="w-full h-16 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="flightPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#075985" />
                <stop offset="50%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>

            {/* Background subtle guide path */}
            <path
              d="M 80 60 C 240 58, 280 42, 360 40 C 480 37, 540 24, 640 22 C 760 20, 820 10, 920 8"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="3"
              strokeDasharray="6 6"
            />

            {/* Animated ascending flight line */}
            <motion.path
              d="M 80 60 C 240 58, 280 42, 360 40 C 480 37, 540 24, 640 22 C 760 20, 820 10, 920 8"
              fill="none"
              stroke="url(#flightPathGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="6 6"
              initial={reducedMotion ? undefined : { pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />

            {/* 4 Ascending Stage Nodes */}
            {[
              { x: 80, y: 60, label: "1. In the Nest" },
              { x: 360, y: 40, label: "2. On the Branch" },
              { x: 640, y: 22, label: "3. First Flight" },
              { x: 920, y: 8, label: "4. Soaring High" },
            ].map((node, idx) => {
              const isHighlighted = activeTier === idx;
              return (
                <g key={node.label}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isHighlighted ? 9 : 6.5}
                    fill={idx === 3 ? "#F59E0B" : "#0369A1"}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text
                    x={node.x}
                    y={node.y + 20}
                    textAnchor="middle"
                    className="fill-school-800 text-[11px] font-semibold"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* 4-Tier Connected Journey Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {tiers.map((wing, index) => {
            const meta = stageMetadata[index] || stageMetadata[0];
            return (
              <motion.div
                key={wing.id}
                onMouseEnter={() => setActiveTier(index)}
                onMouseLeave={() => setActiveTier(null)}
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={cn(
                  "bg-white rounded-3xl border border-slate-200 shadow-soft hover:shadow-card-hover hover:border-school-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group",
                  activeTier === index && "ring-2 ring-school-500/20 border-school-400"
                )}
              >
                <div>
                  {/* Visual Illustration Header */}
                  <div
                    className={cn(
                      "relative h-36 sm:h-40 w-full bg-gradient-to-b overflow-hidden border-b border-slate-100",
                      meta.skyBg
                    )}
                  >
                    <BirdIllustration
                      tierIndex={index}
                      reducedMotion={reducedMotion}
                    />

                    {/* Tier Badge & Stage Pill */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-school-800 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-school-100 shadow-xs">
                        Tier {index + 1} • {meta.stageLabel}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-600 bg-white/90 px-2 py-0.5 rounded-full border border-slate-200/80">
                        {wing.ageCriteria}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 pb-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-school-600 mb-1 flex items-center gap-1.5">
                      <Feather className="w-3 h-3 text-amber-500 shrink-0" />
                      <span>{meta.journeyTitle}</span>
                    </p>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-school-800 transition-colors">
                      {wing.name}
                    </h3>
                    <p className="text-xs font-bold text-amber-700 mt-1 mb-3">
                      {wing.subtext}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {wing.description}
                    </p>
                  </div>
                </div>

                {/* Retained Admission Footer */}
                <div className="px-6 pb-6 pt-3">
                  {/* Subtle progression bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium mb-1">
                      <span>{meta.metaphor}</span>
                      <span>Stage {index + 1}/4</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          index === 3
                            ? "bg-gradient-to-r from-school-600 to-amber-500"
                            : "bg-school-600"
                        )}
                        style={{ width: `${meta.altitudePercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href="/admissions"
                      className="inline-flex items-center gap-1 text-xs font-bold text-school-700 group-hover:text-school-900"
                    >
                      <span>Check Admission Criteria</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Unifying Storytelling Motto Strip */}
        <div className="mt-10 rounded-2xl bg-school-900 text-white px-6 py-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-soft">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-white tracking-tight">
                &ldquo;Every Great Journey Begins with a Little Beginning.&rdquo;
              </p>
              <p className="text-xs text-school-200 mt-0.5">
                Admissions Open 2027–2028 from LKG to 5th Class • Call +91 81472 62014
              </p>
            </div>
          </div>

          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-400 text-school-950 hover:bg-amber-300 transition-colors shrink-0"
          >
            <span>Begin Your Child&apos;s Journey</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <p className="text-center text-xs text-slate-400 mt-5 italic">
          * Class offerings and admission seat matrices are subject to school administrative confirmation for each academic session.
        </p>
      </div>
    </section>
  );
};
