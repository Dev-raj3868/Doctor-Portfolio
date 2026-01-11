import { Award, Clock, Heart, Stethoscope, Users, Shield, ThumbsUp, MapPin } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "12+ Years Experience",
    description: "Over a decade of experience in treating complex respiratory conditions with proven track record.",
  },
  {
    icon: Stethoscope,
    title: "Advanced Procedures",
    description: "Trained in cutting-edge interventional pulmonology techniques from Italy including EBUS and thoracoscopy.",
  },
  {
    icon: Heart,
    title: "Patient-Centric Care",
    description: "Every patient receives personalized attention with treatment plans tailored to their specific needs.",
  },
  {
    icon: Shield,
    title: "Evidence-Based Medicine",
    description: "Treatments based on latest medical research and international guidelines for best outcomes.",
  },
  {
    icon: Clock,
    title: "Timely Appointments",
    description: "Minimal wait times with efficient scheduling to respect your valuable time.",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "Located at Fortis Hospital Nagarbhavi with easy access from all parts of Bangalore.",
  },
  {
    icon: Users,
    title: "Multilingual Support",
    description: "Communication in English, Hindi, Kannada, and Urdu for your comfort.",
  },
  {
    icon: ThumbsUp,
    title: "High Success Rate",
    description: "Thousands of satisfied patients with excellent treatment outcomes.",
  },
];

const WhyChooseSection = () => {
  return (
    <section id="why-choose" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Why Choose Dr. Majeed Pasha?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Trusted by thousands of patients for exceptional pulmonary care in Bangalore
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;