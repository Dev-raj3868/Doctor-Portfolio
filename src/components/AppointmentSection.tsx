import { MapPin, Phone, Clock } from "lucide-react";

const AppointmentSection = () => {
  return (
    <section id="appointments" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Book Appointments</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Schedule your consultation at our conveniently located clinic
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="clinic-card group">
            {/* Clinic Header */}
            <div className="p-6 bg-primary">
              <h3 className="text-2xl font-display font-bold text-primary-foreground">
                Fortis Hospital
              </h3>
              <p className="text-primary-foreground/80 font-medium">
                Bangalore
              </p>
            </div>

            {/* Clinic Details */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                <Clock className="w-5 h-5 text-primary" />
                <span>Mon - Sat: 10:00 AM - 2:00 PM</span>
              </div>
              
              <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                <Phone className="w-5 h-5 text-primary" />
                <span>+91 95911 70784</span>
              </div>
              
              <div className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Bangalore, Karnataka</span>
              </div>

              <button className="w-full mt-4 py-3 rounded-lg font-semibold transition-all duration-300 bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transform hover:-translate-y-0.5">
                Book an Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
