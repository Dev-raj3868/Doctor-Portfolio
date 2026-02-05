import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ConditionsSection from "@/components/ConditionsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import LocationSection from "@/components/LocationSection";
import TestimonialsSection from "@/components/TestimonialsSection";
 import MediaSection from "@/components/MediaSection";
import FAQSection from "@/components/FAQSection";
import ContactFormSection from "@/components/ContactFormSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ConditionsSection />
      <WhyChooseSection />
       <MediaSection />
      <LocationSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactFormSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;