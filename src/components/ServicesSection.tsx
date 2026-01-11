import { 
  Stethoscope, 
  Wind, 
  Moon, 
  Thermometer, 
  Bug, 
  Cigarette, 
  HeartPulse, 
  Droplets,
  Activity,
  Waves
} from "lucide-react";

const services = [
  {
    icon: Wind,
    title: "Asthma Care",
    description: "Comprehensive diagnosis and management of asthma with personalized treatment plans, inhaler techniques, and trigger identification.",
  },
  {
    icon: Waves,
    title: "COPD Care",
    description: "Expert management of Chronic Obstructive Pulmonary Disease including bronchitis and emphysema with pulmonary rehabilitation.",
  },
  {
    icon: Stethoscope,
    title: "Chronic Cough Evaluation",
    description: "Thorough evaluation and treatment of persistent cough, identifying underlying causes and providing effective solutions.",
  },
  {
    icon: Moon,
    title: "Sleep Apnea & CPAP Clinic",
    description: "Complete sleep disorder diagnosis with polysomnography, CPAP titration, and ongoing therapy management.",
  },
  {
    icon: Thermometer,
    title: "Respiratory Infections & Pneumonia",
    description: "Prompt diagnosis and treatment of pneumonia, bronchitis, and other respiratory infections with evidence-based protocols.",
  },
  {
    icon: Bug,
    title: "TB & Post-TB Lung Disease",
    description: "Comprehensive tuberculosis management including MDR-TB and post-tuberculosis lung complications.",
  },
  {
    icon: HeartPulse,
    title: "Allergy / Wheeze / Bronchitis",
    description: "Expert treatment of allergic respiratory conditions, wheezing disorders, and acute/chronic bronchitis.",
  },
  {
    icon: Droplets,
    title: "Pleural Disease (Effusion)",
    description: "Diagnosis and management of pleural effusions with thoracentesis and medical thoracoscopy.",
  },
  {
    icon: Activity,
    title: "ICU / Critical Care Pulmonology",
    description: "Advanced critical care for respiratory failure, ARDS, and complex pulmonary emergencies.",
  },
  {
    icon: Cigarette,
    title: "Smoking-related Lung Disease",
    description: "Smoking cessation support and treatment of smoking-related conditions including lung cancer screening.",
  },
];

const ServicesSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Our Services</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Comprehensive respiratory care, critical care, and sleep medicine services 
            with advanced diagnostic and treatment options
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="service-icon mb-5">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={scrollToContact}
            className="btn-primary-glow"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;