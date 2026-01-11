import doctorImage from "@/assets/doctor-image.jpg";
import { GraduationCap, Award, Building2, Languages, Heart, Calendar } from "lucide-react";

const AboutSection = () => {
  const affiliations = [
    "Karnataka Pulmonology Association (KPA)",
    "Indian Chest Society (ICS)",
    "Indian Association for Bronchology (IAB)",
    "World Association for Bronchology and Interventional Pulmonology (WABIP)",
    "Society for Advanced Bronchoscopy (SAB)",
    "American College of Chest Physicians (ACCP)",
  ];

  const clinicalInterests = [
    "Interventional Pulmonology",
    "Sleep Medicine",
    "Critical Care Medicine",
    "Airway Diseases",
  ];

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          {/* Image */}
          <div className="lg:w-5/12">
            <div className="relative sticky top-24">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary" />
              
              <div className="relative overflow-hidden rounded-lg shadow-xl">
                <img 
                  src={doctorImage} 
                  alt="Dr. M. D. Majeed Pasha - Pulmonologist in Bangalore" 
                  className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Quick Info Card */}
              <div className="mt-6 bg-card rounded-xl p-6 shadow-lg border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <Languages className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Languages</p>
                    <p className="text-sm text-muted-foreground">English, Hindi, Kannada, Urdu</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Approach</p>
                    <p className="text-sm text-muted-foreground">Patient-centric, Evidence-based care</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-7/12">
            <h2 className="section-title text-gradient mb-4">About Dr. Majeed Pasha</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Senior Consultant Pulmonologist | MD - Pulmonary Medicine
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Dr. M. D. Majeed Pasha is a distinguished Senior Consultant Pulmonologist at Fortis Hospital Nagarbhavi, 
              Bangalore. With over 12 years of experience in pulmonary medicine, he has established himself as one of 
              the leading respiratory specialists in Karnataka.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              He earned his MBBS and MD (Pulmonary Medicine) from Rajiv Gandhi Medical 
              College and Hospital. He further honed his expertise through a Fellowship in 
              Interventional Pulmonology from AAS5 Friuli Occidentale – S. C. di Pneumologia, 
              Pordenone, Italy.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Dr. Majeed Pasha's approach to medicine is evidence-based and he actively seeks to stay abreast 
              of the latest advancements in his field. He is especially skilled at Interventional Pulmonology 
              and has trained in advanced airway and pleural procedures such as: Thoracoscopy, EBUS 
              (Endobronchial ultrasound), Rigid bronchoscopy and advanced central airway procedures.
            </p>

            {/* Credentials */}
            <div className="space-y-4 mb-8">
              <div className="credential-badge group cursor-pointer">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-semibold text-foreground">MBBS and MD (Pulmonary Medicine)</p>
                    <p className="text-sm text-muted-foreground">Rajiv Gandhi Medical College and Hospital</p>
                  </div>
                </div>
              </div>

              <div className="credential-badge group cursor-pointer">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-semibold text-foreground">Fellowship in Interventional Pulmonology</p>
                    <p className="text-sm text-muted-foreground">AAS5 Friuli Occidentale, Pordenone, Italy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Interests */}
            <div className="mb-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Clinical Interests</h3>
              <div className="flex flex-wrap gap-2">
                {clinicalInterests.map((interest, index) => (
                  <span 
                    key={index}
                    className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Affiliations */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-primary" />
                <h3 className="font-display text-xl font-semibold text-foreground">Professional Affiliations</h3>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {affiliations.map((affiliation, index) => (
                  <li 
                    key={index} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-default"
                  >
                    • {affiliation}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <button
              onClick={scrollToContact}
              className="btn-primary-glow flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;