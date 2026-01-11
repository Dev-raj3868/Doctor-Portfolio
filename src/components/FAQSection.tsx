import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What conditions does Dr. Majeed Pasha treat?",
    answer: "Dr. Majeed Pasha specializes in treating a wide range of respiratory conditions including Asthma, COPD, Sleep Apnea, Pneumonia, Tuberculosis, Chronic Cough, Allergic Bronchitis, Pulmonary Fibrosis, Pleural Effusions, and other lung diseases.",
  },
  {
    question: "What are the OPD timings at Fortis Hospital Nagarbhavi?",
    answer: "Dr. Majeed Pasha is available for consultations at Fortis Hospital Nagarbhavi from Monday to Saturday, 10:00 AM to 2:00 PM. Evening consultations are also available at Kanva Diagnostic Centre.",
  },
  {
    question: "How can I book an appointment?",
    answer: "You can book an appointment by calling +91 95911 70784, sending a WhatsApp message, or filling out the appointment form on this website. Our team will confirm your appointment within 24 hours.",
  },
  {
    question: "What is the consultation fee?",
    answer: "Consultation fees vary depending on the type of visit (new patient or follow-up). Please contact our clinic for current fee information. We accept cash, cards, and UPI payments.",
  },
  {
    question: "Does Dr. Pasha perform bronchoscopy and other procedures?",
    answer: "Yes, Dr. Majeed Pasha is trained in Interventional Pulmonology and performs procedures including Bronchoscopy, EBUS (Endobronchial Ultrasound), Thoracoscopy, Pleural tapping, and other advanced respiratory procedures at Fortis Hospital.",
  },
  {
    question: "What should I bring for my first consultation?",
    answer: "Please bring all previous medical records, X-rays, CT scans, lab reports, current medications list, and insurance documents if applicable. This helps in providing a comprehensive evaluation.",
  },
  {
    question: "Does the clinic have sleep study facilities?",
    answer: "Yes, we offer complete sleep disorder diagnosis with polysomnography (sleep study) and provide CPAP titration and therapy for sleep apnea patients.",
  },
  {
    question: "Are emergency consultations available?",
    answer: "For respiratory emergencies, please visit Fortis Hospital Nagarbhavi emergency department directly. For urgent consultations, you can call +91 95911 70784 and we will try to accommodate you as soon as possible.",
  },
  {
    question: "Which areas does Dr. Pasha serve?",
    answer: "Dr. Majeed Pasha serves patients from all over Bangalore including Nagarbhavi, Vijayanagar, Rajajinagar, Magadi Road, Kengeri, Basaveshwaranagar, Yeshwanthpur, and surrounding areas.",
  },
  {
    question: "What languages does Dr. Pasha speak?",
    answer: "Dr. Majeed Pasha is fluent in English, Hindi, Kannada, and Urdu, ensuring comfortable communication with patients from diverse backgrounds.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Find answers to common questions about our services and consultations
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-lg border border-border/50 px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;