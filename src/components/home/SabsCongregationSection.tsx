"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpenCheck, Sparkles } from "lucide-react";

export const SabsCongregationSection: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="sabs-congregation-heading"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-school-50/60 via-white to-white border-b border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Visual Crest / Congregation Emblem Frame */}
          <div className="md:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-school-900 via-school-800 to-school-700 p-8 sm:p-10 text-center text-white shadow-card border border-school-700/60 overflow-hidden">
              <div className="absolute inset-0 bg-pattern-subtle opacity-15 pointer-events-none" />
              <div className="absolute -top-10 -right-10 w-36 h-36 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />

              <div className="relative space-y-4 py-2">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 border border-amber-300/35 flex items-center justify-center backdrop-blur-xs">
                  <Sparkles className="w-7 h-7 text-amber-300" />
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300">
                    Congregation Seal
                  </p>
                  <p className="text-2xl font-extrabold tracking-widest text-white">
                    S.A.B.S.
                  </p>
                </div>

                <div className="h-px w-14 mx-auto bg-white/20" />

                <p className="text-xs text-school-100/80 leading-relaxed max-w-[14rem] mx-auto">
                  Congregation emblem or official photograph will be placed here.
                </p>
              </div>
            </div>
          </div>

          {/* Congregation Introduction Layout */}
          <div className="md:col-span-7 space-y-5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-school-50 text-school-800 border border-school-200">
              <BookOpenCheck className="w-3.5 h-3.5 text-school-600" />
              <span>Our Managing Congregation</span>
            </div>

            <h2
              id="sabs-congregation-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug"
            >
              Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)
            </h2>

            <div className="w-16 h-0.5 bg-amber-500 mx-auto md:mx-0 rounded-full" />

            {/* Structured Reserved Area for Official Details */}
            <div className="rounded-2xl bg-slate-50/90 border border-dashed border-school-200 p-5 sm:p-6 space-y-3 text-left">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Mary Matha English Medium School is guided and managed by the{" "}
                <strong className="text-slate-800">
                  Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)
                </strong>
                .
              </p>
              <p className="text-xs sm:text-sm text-slate-500 italic leading-relaxed">
                Official congregation introduction, history, charism, and mission details will be updated here once provided.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
