import React from "react";
import {
  HeartHandshake,
  Brain,
  ShieldCheck,
  Palette,
  Users2,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const reasons = [
  {
    icon: Brain,
    title: "Quality English-Medium Education",
    description:
      "Following the Karnataka State Government curriculum with dedicated Communicative English instruction, encouraging curiosity, creativity, and critical thinking.",
    tag: "Academics",
  },
  {
    icon: HeartHandshake,
    title: "Strong Moral, Ethical & Spiritual Values",
    description:
      "Guided by the Sisters of Adoration of the Blessed Sacrament (S.A.B.S.), we nurture discipline, respect for others, compassion, and responsibility.",
    tag: "Ethos",
  },
  {
    icon: Users2,
    title: "Individual Attention & Caring Teachers",
    description:
      "Our caring and dedicated team of teachers nurtures every child's unique talents across Pre-KG to Grade 3, ensuring confident foundational growth.",
    tag: "Mentorship",
  },
  {
    icon: Palette,
    title: "Activity-Based & Joyful Learning",
    description:
      "Smart room classes, Science, Maths & Computer labs, Yoga, Celebrations, Picnics, and Cultural Programmes promote all-round personality development.",
    tag: "Holistic",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Child-Friendly Environment",
    description:
      "A happy, safe, caring, and welcoming campus in Ripponpet where young learners thrive physically, intellectually, emotionally, and spiritually.",
    tag: "Safety",
  },
  {
    icon: Sparkles,
    title: "Strong Parent-Teacher Partnership",
    description:
      "Building meaningful collaboration between parents, teachers, and school leadership to support every child's lifelong love for learning.",
    tag: "Community",
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Distinction in Education"
          title="Why Choose Mary Matha English Medium School?"
          subtitle="Established on 2nd June 2023 • Motto: Light of Knowledge • Managed by S.A.B.S. Sisters • Ripponpet, Hosanagara Taluk, Shimoga."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-soft border border-slate-200/70 hover:border-school-300 hover:shadow-card transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-school-50 text-school-800 flex items-center justify-center group-hover:bg-school-700 group-hover:text-white transition-colors duration-200">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-school-600 bg-school-50/80 px-2.5 py-1 rounded-full border border-school-100">
                      {reason.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-school-900 transition-colors mb-2.5">
                    {reason.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs text-school-600 font-medium">
                  <span>Student Centered • Disciplined</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
