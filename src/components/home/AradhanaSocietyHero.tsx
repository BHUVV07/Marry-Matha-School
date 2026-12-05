"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export const AradhanaSocietyHero: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="aradhana-society-heading"
      className="relative overflow-hidden bg-gradient-school text-white py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural & atmospheric backdrop */}
      <div className="absolute inset-0 bg-pattern-subtle opacity-20 pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] bg-school-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Delicate top/bottom hairline shimmer */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Official Institutional Seal */}
          <div className="flex justify-center">
            <div className="relative p-1.5 rounded-full bg-white/10 border border-amber-300/40 shadow-2xl backdrop-blur-xs">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white">
                <Image
                  src="/images/school/school-logo.jpg"
                  alt="Mary Matha English Medium School & Aradhana Society Emblem"
                  fill
                  sizes="96px"
                  priority
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Institutional Subtitle Pill */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase bg-white/10 text-amber-200 border border-white/15 backdrop-blur-sm">
              Mary Matha English Medium School • Ripponpet
            </span>
          </div>

          {/* Primary Institutional Identity */}
          <div className="space-y-4">
            <h1
              id="aradhana-society-heading"
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.06em] uppercase leading-tight text-white"
            >
              ARADHANA SOCIETY
            </h1>

            {/* Ornamental Gold-Blue Divider */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-amber-300/80" />
              <span className="w-2 h-2 rotate-45 bg-amber-400 rounded-[2px]" />
              <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-amber-300/80" />
            </div>
          </div>

          {/* Short & Meaningful Introduction */}
          <p className="text-base sm:text-lg text-school-100/90 max-w-2xl mx-auto leading-relaxed font-normal text-balance">
            Dedicated to nurturing young minds with wisdom, character, and compassionate service through quality English-medium education guided by the{" "}
            <span className="text-amber-200 font-medium">Light of Knowledge</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
