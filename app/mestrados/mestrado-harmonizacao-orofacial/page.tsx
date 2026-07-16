import Navbar from "@/app/_shared/components/ui/Navbar";
import WhatsAppButton from "@/app/_shared/components/ui/WhatsAppButton";
import Footer from "@/app/_shared/components/ui/Footer";
import HeroSection from "./_components/HeroSection";
import AboutSection from "./_components/AboutSection";
import PillarsSection from "./_components/PillarsSection";
import WhoForSection from "./_components/WhoForSection";
import MethodologySection from "./_components/MethodologySection";
import CurriculumSection from "./_components/CurriculumSection";
import FacultySection from "./_components/FacultySection";
import CoordinationSection from "./_components/CoordinationSection";
import FAQSection from "./_components/FAQSection";
import CTASection from "./_components/CTASection";

export default function MestradoHOFPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <PillarsSection />
        <WhoForSection />
        <MethodologySection />
        <CurriculumSection />
        <FacultySection />
        <CoordinationSection />
        <FAQSection />
        <CTASection />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
