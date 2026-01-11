import { CheckCircle } from "lucide-react";

const conditions = [
  "Asthma",
  "COPD (Chronic Obstructive Pulmonary Disease)",
  "Chronic Cough",
  "Sleep Apnea",
  "Snoring",
  "Pneumonia",
  "Tuberculosis (TB)",
  "Post-TB Lung Disease",
  "Bronchitis",
  "Allergic Rhinitis",
  "Bronchiectasis",
  "Interstitial Lung Disease",
  "Pulmonary Fibrosis",
  "Pleural Effusion",
  "Lung Cancer Screening",
  "Respiratory Infections",
  "Occupational Lung Disease",
  "Smoking-related Disorders",
  "Breathlessness",
  "Wheezing",
  "Chest Pain",
  "Hemoptysis (Coughing Blood)",
  "ARDS (Acute Respiratory Distress)",
  "Pulmonary Hypertension",
];

const ConditionsSection = () => {
  return (
    <section id="conditions" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Conditions Treated</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Expert diagnosis and treatment for a wide range of respiratory and pulmonary conditions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {conditions.map((condition, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300 group cursor-default"
            >
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                {condition}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConditionsSection;