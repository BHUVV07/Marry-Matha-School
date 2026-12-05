import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Hand,
  Layers,
  Smile,
  MessageCircle,
  Compass,
  Sun,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { HeroSection } from "@/components/common/HeroSection";
import { SectionHeading } from "@/components/common/SectionHeading";

export const metadata: Metadata = {
  title: "Activity-Based Learning | Mary Matha English Medium School",
  description:
    "Discover how children at Mary Matha English Medium School learn better by participating, exploring, playing, and doing activities themselves.",
};

const learningApproaches = [
  {
    number: "01",
    title: "Learning by Doing",
    description:
      "Instead of only reading from books, children take part in class tasks, models, and everyday activities to understand ideas clearly.",
    icon: Hand,
    accent: "bg-school-50 text-school-700 border-school-100",
  },
  {
    number: "02",
    title: "Hands-on Activities",
    description:
      "Students use flashcards, blocks, art supplies, and simple learning tools with their own hands to practice counting, reading, and creative skills.",
    icon: Layers,
    accent: "bg-amber-50 text-amber-700 border-amber-200/70",
  },
  {
    number: "03",
    title: "Play-way Learning",
    description:
      "Songs, storytelling, word games, and joyful group play turn early lessons into happy moments where children learn naturally.",
    icon: Smile,
    accent: "bg-sky-50 text-sky-700 border-sky-100",
  },
  {
    number: "04",
    title: "Interactive Learning",
    description:
      "Children talk, ask questions, share answers, and learn together with teachers and classmates through friendly classroom conversations.",
    icon: MessageCircle,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  {
    number: "05",
    title: "Discovery and Exploration",
    description:
      "Students look closely at nature, surroundings, and everyday questions, learning to observe and find answers with curiosity.",
    icon: Compass,
    accent: "bg-indigo-50 text-indigo-700 border-indigo-100",
  },
  {
    number: "06",
    title: "Experiential Learning",
    description:
      "Through school celebrations, yoga, outdoor games, cultural programmes, and picnics, children gain real-life confidence and values.",
    icon: Sun,
    accent: "bg-amber-50 text-amber-700 border-amber-200/70",
  },
];

const coreApproach = {
  number: "07",
  title: "Child-Centred Learning",
  description:
    "Every child is unique and learns at their own pace. Our teachers give personal care, gentle guidance, and encouragement so every student feels happy, safe, and confident to grow.",
  icon: Heart,
};

export default function FacilitiesPage() {
  const CoreIcon = coreApproach.icon;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroSection
        badge="Activity-Based Learning"
        title="Learning by Doing"
        subtitle="Children learn better when they participate, explore, play, and do activities themselves."
        breadcrumbs={[{ label: "Facilities" }]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-amber-400 text-school-950 hover:bg-amber-300 transition-colors shadow-soft"
            >
              <span>View Photo Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
            >
              <span>Contact School Office</span>
            </Link>
          </div>
        }
      />

      {/* Introduction Section */}
      <section className="py-12 sm:py-16 bg-school-50/50 border-b border-school-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white text-school-800 border border-school-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>How Young Minds Learn Best</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Active Participation Over Passive Listening
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                At <strong>Mary Matha English Medium School</strong>, we believe young learners understand concepts much better when they take part actively in the classroom. Rather than sitting still and memorizing words, children touch learning materials, play educational games, speak in class, and try activities with their own hands.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                This joyful, practical approach helps every child build curiosity, clear understanding, and lasting confidence from Pre-KG onward.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-card border border-school-100 aspect-[16/11]">
                <Image
                  src="/images/school/classroom-teaching.jpg"
                  alt="Students taking part in classroom learning activities at Mary Matha English Medium School"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Activity-Based Learning Approaches */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="7 Learning Approaches"
            title="How Children Learn Through Activities"
            subtitle="Seven simple, child-friendly ways our teachers help students explore, play, participate, and grow every day."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningApproaches.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-soft hover:shadow-card hover:border-school-300 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.accent}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-mono font-bold text-slate-300 group-hover:text-school-400 transition-colors">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-school-800 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* 7th Core Approach Card — Spans Full Width on Desktop for Visual Balance */}
            <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-school-50 via-white to-amber-50/40 rounded-3xl p-6 sm:p-8 border border-school-200 shadow-soft flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-school-900 text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
                <CoreIcon className="w-7 h-7" />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono font-bold text-school-700 bg-white px-2.5 py-0.5 rounded-full border border-school-200">
                    {coreApproach.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {coreApproach.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {coreApproach.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
