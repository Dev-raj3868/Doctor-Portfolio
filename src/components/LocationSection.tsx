import { MapPin, Clock, Phone, MessageCircle, AlertTriangle, Building2 } from "lucide-react";

const locations = [
  {
    name: "Fortis Hospital Nagarbhavi",
    address: "23, 2nd Cross, 2nd Stage, Nagarbhavi, Bangalore - 560072",
    timings: "Mon - Sat: 10:00 AM - 2:00 PM",
    phone: "+91 95911 70784",
    isPrimary: true,
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0091012878396!2d77.50889931482186!3d12.971598990856168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d7f3b1d2f35%3A0x5f0e1e3c1c1c1c1c!2sFortis%20Hospital%20Nagarbhavi!5e0!3m2!1sen!2sin!4v1234567890",
  },
  {
    name: "Kanva Diagnostic Centre",
    address: "Nagarbhavi Main Road, Bangalore",
    timings: "Mon - Sat: 5:00 PM - 8:00 PM",
    phone: "+91 95911 70784",
    isPrimary: false,
    mapUrl: "",
  },
];

const servedAreas = [
  "Nagarbhavi",
  "Vijayanagar",
  "Rajajinagar",
  "Magadi Road",
  "Kengeri",
  "Basaveshwaranagar",
  "Yeshwanthpur",
];

const LocationSection = () => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello Dr. Majeed Pasha, I would like to book an appointment.");
    window.open(`https://wa.me/919591170784?text=${message}`, "_blank");
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="location" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">OPD Timings & Locations</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Visit us at our conveniently located clinics in Bangalore
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <div 
              key={index}
              className={`bg-card rounded-2xl overflow-hidden border ${location.isPrimary ? 'border-primary/30' : 'border-border/50'} shadow-lg`}
            >
              {location.isPrimary && (
                <div className="bg-primary px-4 py-2">
                  <span className="text-primary-foreground text-sm font-medium">Primary Location</span>
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Building2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {location.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">{location.address}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-foreground">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>{location.timings}</span>
                  </div>
                  <a 
                    href={`tel:${location.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    <span>{location.phone}</span>
                  </a>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={scrollToContact}
                    className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Book Appointment
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Map for primary location */}
              {location.isPrimary && (
                <div className="h-64 bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0091012878396!2d77.50889931482186!3d12.971598990856168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3fe5a5e16e21%3A0x5c4f2d5b7c3b9a1!2sFortis%20Hospital%2C%20Nagarbhavi!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Fortis Hospital Nagarbhavi Location"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Emergency Note */}
        <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-6 mb-12">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">For Medical Emergencies</h4>
              <p className="text-muted-foreground">
                In case of respiratory emergency, please visit Fortis Hospital Nagarbhavi Emergency Department directly or call 
                <a href="tel:+919591170784" className="text-primary font-semibold ml-1">+91 95911 70784</a>
              </p>
            </div>
          </div>
        </div>

        {/* Areas Served */}
        <div className="text-center">
          <h3 className="font-display text-xl font-semibold text-foreground mb-6">
            <MapPin className="inline w-5 h-5 text-primary mr-2" />
            Areas We Serve in Bangalore
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {servedAreas.map((area, index) => (
              <span 
                key={index}
                className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;