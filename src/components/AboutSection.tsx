import doctorImage from "@/assets/doctor-image.jpg";
import { GraduationCap, Award, Building2 } from "lucide-react";

const AboutSection = () => {
  const affiliations = [
    "Karnataka Pulmonology Association (KPA)",
    "Indian Chest Society (ICS)",
    "Indian Association for Bronchology (IAB)",
    "World Association for Bronchology and Interventional Pulmonology (WABIP)",
    "Society for Advanced Bronchoscopy (SAB)",
    "American College of Chest Physicians (ACCP)",
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image */}
          <div className="lg:w-5/12">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary" />
              
              <div className="relative overflow-hidden rounded-lg shadow-xl">
                <img 
                  src={doctorImage} 
                  alt="Dr. Rajesh Kumar" 
                  className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-7/12">
            <h2 className="section-title text-gradient mb-8">About Me</h2>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              He earned his MBBS and MD (Pulmonary Medicine) from Rajiv Gandhi Medical 
              College and Hospital. He further honed his expertise through a Fellowship in 
              Interventional Pulmonology from AAS5 Friuli Occidentale – S. C. di Pneumologia, 
              Pordenone, Italy.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Dr. Rajesh Kumar's special expertise lies in interventional pulmonology, airway 
              disease, pulmonary fibrosis and sleep medicine. Dr. Rajesh's approach to medicine is 
              evidence based and he actively seeks to stay abreast of the latest advancements in 
              his field. He is especially skilled at Interventional Pulmonology and has trained 
              in advanced airway and pleural procedures such as: Thoracoscopy, EBUS 
              (Endobronchial ultrasound), Rigid bronchoscopy and advanced central airway 
              procedures.
            </p>

            {/* Credentials */}
            <div className="space-y-4 mb-8">
              <div className="credential-badge group cursor-pointer">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-semibold text-foreground">MBBS and MD</p>
                    <p className="text-sm text-muted-foreground">From Rajiv Gandhi Medical College</p>
                  </div>
                </div>
              </div>

              <div className="credential-badge group cursor-pointer">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-semibold text-foreground">Fellowship in Interventional Pulmonology</p>
                    <p className="text-sm text-muted-foreground">From AAS5 Friuli Occidentale, Italy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Affiliations */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-primary" />
                <h3 className="font-display text-xl font-semibold text-foreground">Affiliations</h3>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
