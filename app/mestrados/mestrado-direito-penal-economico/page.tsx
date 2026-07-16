import Navbar from "@/app/_shared/components/ui/Navbar";
import WhatsAppButton from "@/app/_shared/components/ui/WhatsAppButton";
import Footer from "@/app/_shared/components/ui/Footer";
import HeroSection from "./_components/HeroSection";
import AboutSection from "./_components/AboutSection";
import PillarsSection from "./_components/PillarsSection";
import WhoForSection from "./_components/WhoForSection";
import SkillsSection from "./_components/SkillsSection";
import TimelineSection from "./_components/TimelineSection";
import MethodologySection from "./_components/MethodologySection";
import CurriculumSection from "./_components/CurriculumSection";
import FacultySection from "./_components/FacultySection";
import CoordinationSection from "./_components/CoordinationSection";
import ResearchSection from "./_components/ResearchSection";
import JournalsSection from "./_components/JournalsSection";
import ForumSection from "./_components/ForumSection";
import InternationalizationSection from "./_components/InternationalizationSection";
import TitulationSection from "./_components/TitulationSection";
import CalendarSection from "./_components/CalendarSection";
import AdmissionSection from "./_components/AdmissionSection";
import InvestmentSection from "./_components/InvestmentSection";
import ScholarshipsSection from "./_components/ScholarshipsSection";
import FAQSection from "./_components/FAQSection";
import TestimonialsSection from "./_components/TestimonialsSection";
import NextEventsSection from "./_components/NextEventsSection";
import CTASection from "./_components/CTASection";

export default function MestradoDireitoPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <PillarsSection />
        <WhoForSection />
        <SkillsSection />
        <TimelineSection />
        <MethodologySection />
        <CurriculumSection />
        <FacultySection />
        <CoordinationSection />
        <ResearchSection />
        <JournalsSection />
        <ForumSection />
        <InternationalizationSection />
        <TitulationSection />
        <CalendarSection />
        <AdmissionSection />
        <InvestmentSection />
        <ScholarshipsSection />
        <FAQSection />
        <TestimonialsSection />
        <NextEventsSection />
        <CTASection />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
