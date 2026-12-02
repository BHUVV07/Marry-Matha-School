import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Heart, BookOpen, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { schoolConfig } from "@/config/schoolInfo";

export const SchoolIntro: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Welcome to Our School"
          title="Light of Knowledge — Rooted in Values & Care"
          subtitle="Dedicated to creating a happy, safe, caring, and inspiring learning environment where every child develops academically, socially, morally, and spiritually."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-card aspect-[4/3] sm:aspect-[1/1]">
              <Image
                src="/images/school/classroom-teaching.jpg"
                alt="Teacher guiding students at Mary Matha English Medium School, Ripponpet"
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 p-4 rounded-xl bg-school-50 border border-school-100 text-xs text-school-800 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-school-600 shrink-0" />
              <span>
                Managed by Sisters of Adoration of the Blessed Sacrament (S.A.B.S.) • Karnataka State Government Curriculum.
              </span>
            </div>
          </div>

          {/* Right Column: Key Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-600 leading-relaxed text-base">
              <p>
                Established on <strong>2nd June 2023</strong> under the loving leadership of the <strong>Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)</strong>, <strong>{schoolConfig.name}</strong> began its journey with 14 students, 3 teaching staff members, and 1 non-teaching staff member.
              </p>
              <p>
                With God&apos;s blessings and the dedicated service of our management and faculty, our school has steadily grown to <strong>110 students</strong> from Pre-KG to Grade 3, supported by <strong>7 teaching staff, 1 Communicative English Teacher, 1 Office Assistant, and 1 non-teaching staff member</strong> — inspiring young minds under our motto: <em>&ldquo;Light of Knowledge.&rdquo;</em>
              </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-school-200 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-school-100 text-school-800 flex items-center justify-center mb-3">
                  <Compass className="w-5 h-5 text-school-700" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  Vision & Direction
                </h3>
                <p className="text-xs text-slate-600">
                  Guiding every child toward academic diligence and self-disciplined character.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-school-200 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                  <Heart className="w-5 h-5 text-amber-700" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  Compassionate Care
                </h3>
                <p className="text-xs text-slate-600">
                  Fostering mutual empathy, respect, and inclusivity across all grade levels.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-school-200 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-800 flex items-center justify-center mb-3">
                  <BookOpen className="w-5 h-5 text-sky-700" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">
                  Intellectual Depth
                </h3>
                <p className="text-xs text-slate-600">
                  Moving beyond memorization toward conceptual understanding and analytical thought.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-school-700 hover:text-school-900 group"
              >
                <span>Read more about our vision, leadership and ethos</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
