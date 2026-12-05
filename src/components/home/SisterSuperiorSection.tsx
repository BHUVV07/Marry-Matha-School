"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Quote, User } from "lucide-react";

export const SisterSuperiorSection: React.FC = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="sister-superior-heading"
      className="py-16 sm:py-20 bg-slate-50/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="bg-white rounded-3xl border border-slate-200/90 border-t-4 border-t-school-800 shadow-card p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Portrait & Identity Column */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-48 h-56 sm:w-52 sm:h-60 rounded-2xl bg-gradient-to-b from-school-50 to-slate-100 border-2 border-dashed border-school-200 flex flex-col items-center justify-center p-4 shadow-soft">
                <div className="w-16 h-16 rounded-full bg-white border border-school-100 text-school-400 flex items-center justify-center mb-3 shadow-xs">
                  <User className="w-8 h-8" />
                </div>
                <span className="text-xs font-semibold text-school-800">
                  Sister Superior&apos;s Photograph
                </span>
                <span className="text-[11px] text-slate-400 mt-1">
                  Portrait space reserved
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-base font-bold text-slate-900">
                  Sister Superior&apos;s Name
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  Sister Superior
                </p>
                <p className="text-[11px] text-slate-500">
                  Aradhana Society • S.A.B.S.
                </p>
              </div>
            </div>

            {/* Message Column */}
            <div className="md:col-span-8 space-y-5">
              <div className="flex items-center gap-2.5 text-amber-600">
                <Quote className="w-6 h-6 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-widest text-school-700">
                  Institutional Leadership
                </span>
              </div>

              <h2
                id="sister-superior-heading"
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
              >
                Message from the Sister Superior
              </h2>

              <div className="border-l-2 border-amber-400 pl-5 sm:pl-6 py-2 space-y-3">
                <p className="text-sm sm:text-base text-slate-600 italic leading-relaxed">
                  &ldquo;The official message, blessings, and vision from the Sister Superior will be placed here once the final text and photograph are provided.&rdquo;
                </p>
                <div className="space-y-2 pt-2 opacity-60" aria-hidden="true">
                  <div className="h-2.5 w-full rounded-full bg-slate-100" />
                  <div className="h-2.5 w-5/6 rounded-full bg-slate-100" />
                  <div className="h-2.5 w-2/3 rounded-full bg-slate-100" />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">
                  Sister Superior — Designation &amp; Name to be updated
                </span>
                <span>Mary Matha English Medium School</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
