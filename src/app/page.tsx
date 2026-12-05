import React from "react";
import { AradhanaSocietyHero } from "@/components/home/AradhanaSocietyHero";
import { SabsCongregationSection } from "@/components/home/SabsCongregationSection";
import { SisterSuperiorSection } from "@/components/home/SisterSuperiorSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Primary Institutional Identity: ARADHANA SOCIETY */}
      <AradhanaSocietyHero />

      {/* 2. Sisters of Adoration of the Blessed Sacrament (S.A.B.S.) */}
      <SabsCongregationSection />

      {/* 3. Message from the Sister Superior */}
      <SisterSuperiorSection />
    </>
  );
}
