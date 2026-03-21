"use client";

import { HeroSection } from "@/components/home/HeroSection";
import { CareerSection } from "@/components/home/CareerSection";
import { TrendingCoursesSection } from "@/components/home/TrendingCoursesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CertificationsSection } from "@/components/home/CertificationsSection";
import { PlansSection } from "@/components/home/PlansSection";
import { PopularSkillsSection } from "@/components/home/PopularSkillsSection";
import { EnterpriseStorySection } from "@/components/home/EnterpriseStorySection";
import { FieldSection } from "@/components/home/FieldSection";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Career Accelerators */}
      <CareerSection />

      {/* Trending */}
      <TrendingCoursesSection />

      {/* Field Section */}
      <FieldSection/>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Certifications */}
      <CertificationsSection />

      {/* Business Plans */}
      <PlansSection />

      {/* Popular Skills */}
      <PopularSkillsSection />

      {/* Enterprise Story */}
      <EnterpriseStorySection />
    </>
  );
}