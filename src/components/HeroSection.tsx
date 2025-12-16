import doctorImage from "@/assets/doctor-image.jpg";
import { Stethoscope, Heart, Activity, Syringe } from "lucide-react";

const HeroSection = () => {
  const scrollToAppointment = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-gradient min-h-screen relative overflow-hidden">
      {/* Decorative dots pattern */}
      <div className="absolute top-20 right-1/4 opacity-20">
        <div className="grid grid-cols-8 gap-2">
          {[...Array(64)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-primary-foreground/50" />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center min-h-screen pt-20">
          {/* Left Content - Floating Tags */}
          <div className="lg:w-1/2 z-10 relative order-2 lg:order-1">
            {/* Text Content */}
            <div className="mb-12">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-primary-foreground mb-6 animate-fade-up">
                Dr. Majred
              </h1>
              <h2 className="text-2xl md:text-3xl font-display text-primary-foreground/90 mb-6 animate-fade-up-delayed">
                Consultant Pulmonologist
              </h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-lg mb-10 animate-fade-up-delayed-2">
                Dr. Majred is an accomplished Interventional Pulmonology 
                and Respiratory Emergency Specialist, specializing in Asthma and 
                Chronic Obstructive Pulmonary Disease with 12 years of experience 
                in the field.
              </p>
              <button 
                onClick={scrollToAppointment}
                className="btn-hero animate-scale-in"
              >
                Book Appointment
              </button>
            </div>

            {/* Floating Tags */}
            <div className="hidden lg:block absolute -right-8 top-0 space-y-6">
              <div className="floating-tag flex items-center gap-2 animate-float">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Activity className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-sm">Airway Disease</span>
              </div>

              <div className="floating-tag flex items-center gap-2 animate-float-delayed">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-sm">Sleep Medicine</span>
              </div>

              <div className="floating-tag flex items-center gap-2 animate-float-delayed-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Stethoscope className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-sm">Pulmonary Fibrosis</span>
              </div>

              <div className="floating-tag flex items-center gap-2 animate-float-delayed-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Syringe className="w-4 h-4 text-primary" />
                </div>
                <span className="font-medium text-sm whitespace-nowrap">Interventional Pulmonology</span>
              </div>
            </div>

            {/* Mobile Floating Tags */}
            <div className="flex flex-wrap gap-3 lg:hidden mb-8">
              <div className="floating-tag flex items-center gap-2 animate-float">
                <Activity className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">Airway Disease</span>
              </div>
              <div className="floating-tag flex items-center gap-2 animate-float-delayed">
                <Heart className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">Sleep Medicine</span>
              </div>
              <div className="floating-tag flex items-center gap-2 animate-float-delayed-2">
                <Stethoscope className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">Pulmonary Fibrosis</span>
              </div>
            </div>
          </div>

          {/* Right Content - Doctor Image */}
          <div className="lg:w-1/2 relative mt-8 lg:mt-0 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative z-10">
              <div className="w-72 h-72 md:w-80 md:h-80 lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden border-4 border-primary-foreground/20 shadow-2xl animate-scale-in">
                <img 
                  src={doctorImage} 
                  alt="Dr. Majred" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
