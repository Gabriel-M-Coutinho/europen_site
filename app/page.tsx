import Navbar from "./_shared/components/ui/Navbar";
import HeroSection from "./instituto/_components/HeroSection";
import InstituteSection from "./instituto/_components/InstituteSection";
import PillarsSection from "./instituto/_components/PillarsSection";
import StatsSection from "./instituto/_components/StatsSection";
import WhySection from "./instituto/_components/WhySection";
import FacultyPreview from "./instituto/_components/FacultyPreview";
import ForumPreview from "./instituto/_components/ForumPreview";
import ResearchPreview from "./instituto/_components/ResearchPreview";
import MasterSection from "./instituto/_components/MasterSection";
import PartnersSection from "./instituto/_components/PartnersSection";
import TestimonialsSection from "./instituto/_components/TestimonialsSection";
import CTASection from "./instituto/_components/CTASection";
import WhatsAppButton from "./_shared/components/ui/WhatsAppButton";
import Footer from "./_shared/components/ui/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <InstituteSection />
        <PillarsSection />
        <StatsSection />
        <WhySection />
        <FacultyPreview />
        <MasterSection />
        <ForumPreview />
        <ResearchPreview />
        <PartnersSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
