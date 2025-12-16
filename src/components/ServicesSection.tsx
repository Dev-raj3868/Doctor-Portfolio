import { Stethoscope, Wind, Heart, Moon, Thermometer, Bug } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Interventional Pulmonology",
    description: "Experience top-tier respiratory care with our Interventional Pulmonology services. We offer minimally invasive procedures to diagnose and treat complex lung conditions.",
  },
  {
    icon: Wind,
    title: "Airway Diseases",
    description: "We are committed to providing comprehensive care for patients suffering from airway diseases such as asthma, chronic obstructive pulmonary disease (COPD), and bronchitis.",
  },
  {
    icon: Heart,
    title: "Pulmonary Fibrosis",
    description: "We offer specialized care for patients with pulmonary fibrosis, a chronic and progressive lung disease that causes scarring of lung tissue.",
  },
  {
    icon: Moon,
    title: "Sleep Medicine",
    description: "We are dedicated to diagnosing and treating sleep disorders to help you achieve restful and restorative sleep using cutting-edge diagnostic tools.",
  },
  {
    icon: Thermometer,
    title: "Pneumonia",
    description: "We provide thorough and effective treatment for pneumonia, a serious lung infection that can cause significant health complications if not promptly addressed.",
  },
  {
    icon: Bug,
    title: "Tuberculosis",
    description: "We are dedicated to providing comprehensive and effective treatment for tuberculosis (TB), a serious bacterial infection that primarily affects the lungs.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Providing Best Treatment For
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Comprehensive pulmonology care with advanced diagnostic and treatment options
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon mb-6">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
