import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Target,
  Sparkles,
  BookOpen,
  Heart,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Quote,
  Lightbulb,
  Award,
  Building2,
  MapPin,
} from "lucide-react";
import { HeroSection } from "@/components/common/HeroSection";
import { SectionHeading } from "@/components/common/SectionHeading";
import { schoolConfig } from "@/config/schoolInfo";

export const metadata: Metadata = {
  title: "About Our School | History, Management, Vision & Mission",
  description:
    "Learn about Mary Matha English Medium School, Ripponpet, Hosanagara Taluk, Shimoga — established 2nd June 2023 and managed by the Sisters of Adoration of the Blessed Sacrament (S.A.B.S.).",
};

const coreValues = [
  {
    title: "Moral Integrity & Character",
    desc: "Instilling strong moral values, discipline, honesty, and respect for others in thought, speech, and action.",
    icon: ShieldCheck,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Curiosity & Critical Thinking",
    desc: "Encouraging curiosity, creativity, and critical thinking so children develop a lifelong passion for discovery.",
    icon: Lightbulb,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Compassion & Service",
    desc: "Guided by S.A.B.S. ethos of faith, love, and service to cultivate empathetic and socially responsible young citizens.",
    icon: Heart,
    color: "bg-rose-50 text-rose-700",
  },
  {
    title: "Holistic Growth",
    desc: "Promoting balanced physical, intellectual, emotional, and spiritual development alongside unique individual talents.",
    icon: Target,
    color: "bg-emerald-50 text-emerald-700",
  },
];

const schoolHighlights = [
  { label: "Established", value: "2nd June 2023" },
  { label: "Students at Beginning", value: "14 Students" },
  { label: "Present Student Strength", value: "110 Students" },
  { label: "Teaching Staff at Beginning", value: "3 Teaching Staff" },
  { label: "Teaching Staff at Present", value: "9 (incl. Communicative English & Support)" },
  { label: "Non-Teaching Staff", value: "1 Non-Teaching Staff" },
  { label: "Classes Currently Running", value: "Pre-KG – Grade 3" },
  { label: "Next Admissions (2027–28)", value: "LKG to 5th Class" },
  { label: "Future Expansion Vision", value: "LKG to 10th Standard" },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <HeroSection
        badge="Motto: Light of Knowledge"
        title="About Mary Matha English Medium School"
        subtitle="A growing educational institution in Ripponpet, Hosanagara Taluk, Shimoga dedicated to quality education, moral values, discipline, and holistic development."
        breadcrumbs={[{ label: "About School" }]}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-amber-400 text-school-950 hover:bg-amber-300 transition-colors shadow-soft"
            >
              <span>Admissions 2027–28 (LKG–5th)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/academics"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
            >
              <span>Explore Academics</span>
            </Link>
          </div>
        }
      />

      {/* Welcome & Our History */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-school-50 text-school-800 border border-school-200">
                <Sparkles className="w-3.5 h-3.5 text-school-600" />
                <span>Welcome & Our History</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Light of Knowledge Since 2nd June 2023
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  <strong>Mary Matha English Medium School</strong> was established on <strong>2nd June 2023</strong> under the loving guidance and leadership of the <strong>Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)</strong>. Located in Ripponpet, Hosanagara Taluk, Shimoga, Karnataka, our school provides English-medium education following the Karnataka State Government curriculum.
                </p>
                <p>
                  Our journey began humbly with <strong>14 students</strong>, <strong>3 teaching staff members</strong>, and <strong>1 non-teaching staff member</strong>. With God&apos;s blessings and the dedicated service of our management, teachers, parents, and well-wishers, the school has grown steadily to <strong>110 students</strong> from <strong>Pre-KG to Grade 3</strong>, supported by <strong>7 teaching staff, 1 Communicative English Teacher, 1 Office Assistant, and 1 non-teaching staff member</strong>.
                </p>
                <p>
                  We believe that every child is unique and carries the potential to achieve great things. Our aim is to provide a happy, safe, caring, and inspiring learning environment where children grow academically, socially, morally, and spiritually.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-school-50 border border-school-100 text-xs text-school-900 space-y-1">
                <p className="font-bold text-school-800">
                  Motto: &ldquo;Light of Knowledge&rdquo;
                </p>
                <p className="text-slate-600">
                  {schoolConfig.affiliationNotice}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-card aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/images/school/morning-assembly.jpg"
                  alt="Morning Assembly and Student Gathering at Mary Matha English Medium School, Ripponpet"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-school-50/80 border border-school-100 text-center">
                  <span className="block text-lg font-bold text-school-900">
                    June 2023
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium">
                    Established 2nd June
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/60 text-center">
                  <span className="block text-lg font-bold text-amber-900">
                    110
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium">
                    Students (from 14)
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-100 text-center">
                  <span className="block text-lg font-bold text-sky-900">
                    9 + 1
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium">
                    Teaching & Support Staff
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-100 text-center">
                  <span className="block text-lg font-bold text-emerald-900">
                    Pre-KG – 3
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium">
                    Next: LKG to 5th
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Our Management & Leadership Team */}
      <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Management Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-school-50 text-school-800 border border-school-200">
                <Building2 className="w-3.5 h-3.5 text-school-600" />
                <span>About Our Management</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Mary Matha English Medium School is managed by the <strong>Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)</strong>, a religious congregation committed to education, service, faith, and the upliftment of society. Under the guidance of the congregation, our school strives to provide value-based education that nurtures intellectual growth, character formation, discipline, compassion, and responsibility.
              </p>
            </div>
            <div className="lg:col-span-4 bg-school-50 rounded-2xl p-6 border border-school-100 space-y-2">
              <div className="flex items-center gap-2 text-school-800 font-bold text-xs uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-school-600" />
                <span>Congregation Head Office</span>
              </div>
              <p className="text-base font-bold text-slate-900">
                Pala, Kottayam District
              </p>
              <p className="text-sm text-slate-600">
                Kerala, India
              </p>
              <p className="text-xs text-slate-500 pt-2 border-t border-school-200/70">
                Serving communities across India through education, faith, and social upliftment.
              </p>
            </div>
          </div>

          {/* Leadership Team */}
          <div>
            <SectionHeading
              badge="School Governance"
              title="Our Leadership Team"
              subtitle="Our school functions under the dedicated guidance and leadership of members of the S.A.B.S. congregation."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {schoolConfig.leadership.members.map((leader, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-slate-200 shadow-soft hover:shadow-card hover:border-school-300 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-school-50 text-school-700 flex items-center justify-center border border-school-100">
                      <Users className="w-6 h-6" />
                    </div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200/60">
                      {leader.designation}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {leader.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-100">
                    Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Institutional Ideals"
            title="Our Vision & Mission"
            subtitle="The compass guiding our English-medium education, character formation, and school-parent partnership."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Vision Card */}
            <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-soft hover:shadow-card transition-all duration-200 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-school-100 text-school-700 flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Our Vision
                </h3>
                <p className="text-slate-700 leading-relaxed text-sm sm:text-base font-medium">
                  {schoolConfig.vision}
                </p>
                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 space-y-1.5 mt-4">
                  <p className="font-bold text-school-800">Motto: Light of Knowledge</p>
                  <p>
                    Every child is unique and carries the potential to achieve great things when guided with love, wisdom, and discipline.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs font-semibold text-school-700">
                <Award className="w-4 h-4" />
                <span>Mary Matha English Medium School, Ripponpet</span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-soft hover:shadow-card transition-all duration-200 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Our Mission
                </h3>
                <ul className="space-y-3 pt-1 text-xs sm:text-sm text-slate-700">
                  {schoolConfig.mission.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs font-semibold text-amber-700">
                <Target className="w-4 h-4" />
                <span>Student-Centered • Moral & Holistic Formation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Growth & Highlights Table */}
      <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="At a Glance"
            title="School Highlights & Growth Milestones"
            subtitle="From 14 students in June 2023 to 110 students today — growing steadily with community trust and dedication."
          />

          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              {schoolHighlights.map((item, idx) => (
                <div key={idx} className="p-6 border-b border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {item.label}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-slate-900">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Headmistress's Message */}
      <section className="py-16 sm:py-24 bg-school-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern-subtle opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Campus & Leadership photo */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
                <Image
                  src="/images/school/campus-building.jpg"
                  alt="Mary Matha English Medium School Campus, Ripponpet"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-5 space-y-1">
                <h3 className="text-lg font-bold text-white">
                  Sr. Jubit Kollakombil
                </h3>
                <p className="text-xs text-amber-300 font-semibold tracking-wider uppercase">
                  Headmistress • Mary Matha English Medium School
                </p>
                <p className="text-[11px] text-school-300">
                  Ripponpet, Hosanagara Taluk, Shimoga - 577426
                </p>
              </div>
            </div>

            {/* Leadership Message Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 text-amber-400">
                <Quote className="w-8 h-8 opacity-80" />
                <span className="text-xs uppercase font-bold tracking-widest text-amber-300">
                  Headmistress&apos;s Message
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug">
                &ldquo;Every child is unique and has the potential to achieve great things.&rdquo;
              </h2>

              <div className="space-y-4 text-school-100/90 text-sm sm:text-base leading-relaxed">
                <p>
                  Dear Parents, Guardians, and Well-Wishers,
                </p>
                <p>
                  Welcome to <strong>{schoolConfig.name}</strong>, Ripponpet. Guided by the <strong>Sisters of Adoration of the Blessed Sacrament (S.A.B.S.)</strong>, our mission is to kindle the <em>&ldquo;Light of Knowledge&rdquo;</em> in every young heart. Since opening our doors on 2nd June 2023 with 14 students, God&apos;s grace and your trust have helped us grow into a vibrant family of 110 students.
                </p>
                <p>
                  Together with our Mother Superior <strong>Sr. Mareena Njarakattil</strong>, School Manager <strong>Sr. Mercy Thadathikkunnel</strong>, and our dedicated faculty, we are committed to nurturing curiosity, discipline, communicative confidence, and moral character from Pre-KG onward — with admissions now opening up to Grade 5 for 2027–2028.
                </p>
              </div>

              <div className="pt-4 border-t border-school-800 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-white">Sr. Jubit Kollakombil</p>
                  <p className="text-xs text-school-300">
                    Headmistress • Mary Matha English Medium School, Ripponpet
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                >
                  <span>Visit School Office</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & CTA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Campus Life & Ethos"
            title="Values That Shape Every School Day"
            subtitle="Structured to ensure safety, moral grounding, joyful discovery, and holistic growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft hover:shadow-card transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${val.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900 mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-school-50 border border-school-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-bold text-lg text-school-900">
                Experience Mary Matha English Medium School in Person
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Call us at +91 81472 62014 or visit our campus in Ripponpet, Hosanagara Taluk, Shimoga.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/admissions"
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-school-700 text-white hover:bg-school-800 transition-colors shadow-soft"
              >
                Admissions 2027–28
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Contact Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
