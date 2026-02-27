import { HeroSection } from "@/components/home/HeroSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CertificationsSection } from "@/components/home/CertificationsSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CoursesSection />
      <TestimonialsSection />
      <CertificationsSection />
    </div>
  );
}