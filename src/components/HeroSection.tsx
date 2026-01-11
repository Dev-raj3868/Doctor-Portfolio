import doctorImage from "@/assets/doctor-image.jpg";
import { Phone, MessageCircle, Calendar, Award, Building2, Stethoscope } from "lucide-react";

const HeroSection = () => {
  const scrollToAppointment = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCall = () => {
    window.location.href = "tel:+919591170784";
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello Dr. Majeed Pasha, I would like to book an appointment.");
    window.open(`https://wa.me/919591170784?text=${message}`, "_blank");
  };

  return (
    <section
      id="hero"
      className="hero-gradient min-h-screen relative overflow-hidden"
    >
      <div className="container mx-auto px-4 py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center min-h-screen pt-20">

          {/* Left Content */}
          <div className="lg:w-1/2 z-10 relative order-2 lg:order-1">
            <div className="mb-8">
              <p className="text-primary-foreground/80 text-sm font-medium uppercase tracking-wider mb-2 animate-fade-up">
                Senior Consultant Pulmonologist
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-primary-foreground mb-4 animate-fade-up">
                Dr. M. D. Majeed Pasha
              </h1>

              <p className="text-xl md:text-2xl font-display text-primary-foreground/90 mb-2 animate-fade-up-delayed">
                MD - Pulmonary Medicine
              </p>
              
              <p className="text-primary-foreground/80 mb-6 animate-fade-up-delayed">
                Dept. of Pulmonary Medicine, Fortis Hospital Nagarbhavi, Bangalore
              </p>

              <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-lg mb-8 animate-fade-up-delayed-2">
                Specialized in Interventional Pulmonology, Asthma, COPD, Sleep Apnea, 
                and Respiratory Critical Care with over 12 years of experience in providing 
                compassionate and evidence-based pulmonary care.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-8 animate-scale-in">
                <button
                  onClick={scrollToAppointment}
                  className="btn-hero flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </button>
                
                <button
                  onClick={handleCall}
                  className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-semibold px-6 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </button>
                
                <button
                  onClick={handleWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Quick Stats - Mobile */}
            <div className="flex flex-wrap gap-3 lg:hidden mb-8">
              <div className="floating-tag flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">12+ Years Experience</span>
              </div>
              <div className="floating-tag flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">Fortis Hospital</span>
              </div>
              <div className="floating-tag flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-primary" />
                <span className="font-medium text-xs">Asthma/COPD/Sleep</span>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2 relative mt-8 lg:mt-0 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative z-10">

              {/* Floating Tags - Desktop */}
              <div className="hidden lg:flex absolute -left-40 top-1/2 -translate-y-1/2 flex-col space-y-6">
                <div className="floating-tag flex items-center gap-2 animate-float">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-sm">12+ Years Experience</span>
                </div>

                <div className="floating-tag flex items-center gap-2 animate-float-delayed">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-sm">Fortis Hospital</span>
                </div>

                <div className="floating-tag flex items-center gap-2 animate-float-delayed-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Stethoscope className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-sm">Asthma/COPD/Sleep</span>
                </div>
              </div>

              {/* Doctor Image */}
              <div className="w-72 h-72 md:w-80 md:h-80 lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden border-4 border-primary-foreground/20 shadow-2xl animate-scale-in">
                <img
                  src={doctorImage}
                  alt="Dr. M. D. Majeed Pasha - Pulmonologist in Bangalore"
                  className="w-full h-full object-cover object-top"
                />
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Quick Stats Strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md py-6 border-t border-border/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground">12+ Years</p>
                <p className="text-sm text-muted-foreground">Experience</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground">Fortis Hospital</p>
                <p className="text-sm text-muted-foreground">Nagarbhavi, Bangalore</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground">Asthma | COPD | Sleep</p>
                <p className="text-sm text-muted-foreground">Specializations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;