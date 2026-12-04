import React from "react";
import { HomeHero } from "@/components/home/HomeHero";
import { SchoolIntro } from "@/components/home/SchoolIntro";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { AdmissionCtaBanner } from "@/components/home/AdmissionCtaBanner";
import { HomeContactOverview } from "@/components/home/HomeContactOverview";

export default function HomePage() {
  return (
    <>
      {/* Hero Section with school imagery & admissions CTAs */}
      <HomeHero />

      {/* School Introduction & Link to About */}
      <SchoolIntro />

      {/* Why Choose Mary Matha English Medium School? */}
      <WhyChooseUs />

      {/* Admission Enquiry CTA Banner */}
      <AdmissionCtaBanner />

      {/* Contact Information Overview */}
      <HomeContactOverview />
    </>
  );
}
