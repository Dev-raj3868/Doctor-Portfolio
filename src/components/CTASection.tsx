import { Phone, MessageCircle, Calendar } from "lucide-react";

const CTASection = () => {
  const scrollToContact = () => {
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
    <section className="hero-gradient py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
          Ready to Breathe Better?
        </h2>
        <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
          Don't let respiratory issues hold you back. Schedule your consultation with Dr. Majeed Pasha today 
          and take the first step towards better lung health.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={scrollToContact}
            className="bg-card text-primary font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 hover:shadow-xl hover:-translate-y-1"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </button>
          
          <button
            onClick={handleCall}
            className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
          >
            <Phone className="w-5 h-5" />
            Call: +91 95911 70784
          </button>
          
          <button
            onClick={handleWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;