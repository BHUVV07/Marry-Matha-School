import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  ArrowRight,
  ClipboardList,
  Award,
  FileCheck,
  BrainCircuit,
  Compass,
} from "lucide-react";
import { HeroSection } from "@/components/common/HeroSection";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BirdJourneyProgression } from "@/components/academics/BirdJourneyProgression";

export const metadata: Metadata = {
  title: "Academics & Learning | Mary Matha English Medium School",
  description:
    "Learn about our English-medium classes following the Karnataka State Government syllabus from Pre-KG to Grade 3 (expanding toward Grade 5 and Grade 10) at Mary Matha English Medium School, Ripponpet.",
};

const learningAreas = [
  {
    title: "Early Reading & Number Skills",
    desc: "Fun phonics, storytelling, basic counting, creative play, and good habits in a caring classroom.",
    focus: "Pre-KG, LKG & UKG",
  },
  {
    title: "Spoken English & Core Subjects",
    desc: "Special focus on Communicative English, reading, writing, maths, and understanding the world around us.",
    focus: "Grades 1 – 3",
  },
  {
    title: "Hands-On Science, Maths & Computers",
    desc: "Learning by doing in our Science Lab, Maths Lab, Smart Room, and Computer Lab.",
    focus: "Grades 4 – 5 (Expanding)",
  },
  {
    title: "Step-by-Step High School Path",
    desc: "Growing steadily up to 10th Standard following the Karnataka State Government syllabus.",
    focus: "Up to Grade 10 (Future Plan)",
  },
];

const studentSupportItems = [
  {
    title: "Extra Help When Needed",
    desc: "Friendly one-on-one help from teachers for students who need a little extra practice in maths, reading, or other subjects.",
    icon: BrainCircuit,
  },
  {
    title: "Activities & Skill Building",
    desc: "Fun puzzles, quizzes, science activities, and creative tasks for students who enjoy exploring new challenges.",
    icon: Award,
  },
  {
    title: "Reading & Language Practice",
    desc: "Storybooks, picture charts, and regular speaking practice with our Communicative English Teacher.",
    icon: BookOpen,
  },
  {
    title: "Regular Parent Meetings",
    desc: "Friendly meetings with parents to talk about how their child is learning, behaving, and growing happily at school.",
    icon: Compass,
  },
];

const assessmentCards = [
  {
    title: "Regular Classroom Assessments",
    tag: "Everyday Learning",
    description:
      "Simple classwork checks, short quizzes, oral reading, projects, and lab activities that help teachers see how each child is doing every day.",
    listLabel: "What We Look At:",
    tags: ["Classwork", "Oral Reading", "Small Projects"],
  },
  {
    title: "Mid-Term and Final Exams",
    tag: "Twice a Year",
    description:
      "Scheduled term exams that help students revise what they have learned and build good writing and study habits.",
    listLabel: "Includes:",
    tags: ["Mid-Term Exam", "Final Annual Exam", "Practical Checks"],
  },
  {
    title: "Sports and Other Activities",
    tag: "All-Round Growth",
    description:
      "Observing each child's participation in games, yoga, art, cultural programmes, regular attendance, and kindness toward others.",
    listLabel: "Activities Covered:",
    tags: ["Sports & Yoga", "Art & Culture", "Good Conduct"],
  },
];

export default function AcademicsPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroSection
        badge="Our Academics"
        title="Learning and Growing Together"
        subtitle="We follow the Karnataka State Government syllabus in English medium, helping young children learn with joy, curiosity, and strong moral values from Pre-KG onward."
        breadcrumbs={[{ label: "Academics" }]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              href="#classes"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-amber-400 text-school-950 hover:bg-amber-300 transition-colors shadow-soft"
            >
              <span>View Classes</span>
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

      {/* Syllabus Overview Box */}
      <section className="py-8 sm:py-10 bg-school-50/70 border-b border-school-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-school-200 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-school-100 text-school-800 flex items-center justify-center shrink-0">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                  Karnataka State Government Syllabus
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  English Medium Education • Managed by S.A.B.S. Sisters
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  Managed by the Sisters of Adoration of the Blessed Sacrament (S.A.B.S.), Pala, Kottayam District, Kerala. Currently, <strong>110 students</strong> study from <strong>Pre-KG to Grade 3</strong>, with steady growth planned toward <strong>Grade 5</strong> and up to <strong>10th Standard</strong>.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-school-700 bg-school-50 hover:bg-school-100 border border-school-200 shrink-0"
            >
              <span>Ask About Academics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Classes Offered — A Little Bird's Journey to Great Heights */}
      <BirdJourneyProgression />

      {/* How Our Students Learn */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Teaching Style"
            title="How Our Students Learn"
            subtitle="Helping children learn through hands-on activities, stories, games, and friendly classroom discussions rather than just memorizing."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningAreas.map((area, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-school-50 text-school-700 border border-school-100 inline-block mb-3">
                    {area.focus}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mb-2">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Help & Care for Every Child */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Student Care"
            title="Extra Help & Care for Every Child"
            subtitle="Making sure every student gets the personal attention and encouragement they need to feel confident."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studentSupportItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-school-100 text-school-800 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-school-700" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Assess Students */}
      <section className="py-12 sm:py-16 bg-school-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern-subtle opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="How We Assess Students"
            subtitle="We check how well children understand their lessons through everyday classwork, regular exams, and school activities."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {assessmentCards.map((item, idx) => (
              <div
                key={idx}
                className="bg-school-950/70 border border-school-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-amber-300">
                      {item.tag}
                    </span>
                    <ClipboardList className="w-4 h-4 text-school-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-school-100/85 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-school-800 space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {item.listLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-school-800 text-school-200 border border-school-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
